import { createHash } from "node:crypto";
import { open, mkdir, readFile, readdir, rename, stat } from "node:fs/promises";
import path from "node:path";

export const REQUEST_STATUSES = Object.freeze([
  "PENDING", "APPROVED", "CONSUMED", "INVALIDATED", "EXPIRED", "CANCELLED",
]);
export const ATTEMPT_STATUSES = Object.freeze([
  "reserved", "success-confirmed", "success-unconfirmed",
  "failed-transient", "failed-permanent", "ambiguous", "not-sent",
]);
export const MAX_POST_ATTEMPTS = 2;
export const DEFAULT_DIRECTORY = path.join(
  process.env.HOME ?? "", "hooks", "state", "dora-approval",
);
const REQUEST_ID = /^req-(\d+)-(\d+)-([a-f0-9]{8})$/;
const SHA256 = /^[a-f0-9]{64}$/;
const UTC_TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const ALLOWED_TRANSITIONS = Object.freeze({
  PENDING: new Set(["APPROVED", "CANCELLED", "INVALIDATED", "EXPIRED"]),
  APPROVED: new Set(["CONSUMED", "INVALIDATED", "EXPIRED"]),
  CONSUMED: new Set(),
  INVALIDATED: new Set(),
  EXPIRED: new Set(),
  CANCELLED: new Set(),
});

export class StoreError extends Error {
  constructor(message, code = "STORE_ERROR", cause) {
    super(message, { cause });
    this.name = "StoreError";
    this.code = code;
  }
}
export class DurableWriteError extends StoreError {
  constructor(stage, cause) {
    super(`Durable write failed at ${stage}; outcome must be treated as unconfirmed.`, "DURABLE_WRITE_UNCONFIRMED", cause);
    this.name = "DurableWriteError";
    this.stage = stage;
  }
}
export class CorruptRecordError extends StoreError {
  constructor(message, cause) {
    super(message, "CORRUPT_RECORD", cause);
    this.name = "CorruptRecordError";
  }
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function requireString(value, field) {
  if (typeof value !== "string" || value.length === 0) {
    throw new StoreError(`Invalid ${field}: expected a non-empty string.`, "VALIDATION_ERROR");
  }
}
function requireUtc(value, field) {
  if (typeof value !== "string" || !UTC_TIMESTAMP.test(value) || Number.isNaN(Date.parse(value))) {
    throw new StoreError(`Invalid ${field}: expected an RFC 3339 UTC timestamp.`, "VALIDATION_ERROR");
  }
}
function sha256(text) {
  return createHash("sha256").update(Buffer.from(text, "utf8")).digest("hex");
}
function assertRequestId(requestId) {
  if (typeof requestId !== "string" || !REQUEST_ID.test(requestId)) {
    throw new StoreError("Invalid request_id format.", "VALIDATION_ERROR");
  }
}
function requestPath(directory, requestId) {
  assertRequestId(requestId);
  return path.join(directory, `${requestId}.json`);
}
function countReservedAttempts(attempts) {
  return attempts.filter((entry) => entry.status !== "not-sent").length;
}

/**
 * Validate the Revision 7 request record. Attempt entry property names
 * (at/status/evidence) are this implementation's explicit mapping because
 * Revision 7 specifies their meaning but does not prescribe JSON key names.
 */
export function validateRequest(record) {
  if (!isObject(record)) throw new StoreError("Request record must be an object.", "VALIDATION_ERROR");
  const required = [
    "request_id", "repository", "issue_number", "action", "payload",
    "payload_sha256", "contract_fingerprint", "lock_generation", "created_at",
    "status", "approval", "post_attempts", "attempts",
  ];
  for (const key of required) {
    if (!Object.hasOwn(record, key)) throw new StoreError(`Missing required field: ${key}`, "VALIDATION_ERROR");
  }

  assertRequestId(record.request_id);
  const idMatch = REQUEST_ID.exec(record.request_id);
  if (record.repository !== "rYomaT/Looper-Player") throw new StoreError("repository must be rYomaT/Looper-Player.", "VALIDATION_ERROR");
  if (!Number.isSafeInteger(record.issue_number) || record.issue_number <= 0 || Number(record.issue_number) !== Number(idMatch[1])) {
    throw new StoreError("issue_number must be a positive integer matching request_id.", "VALIDATION_ERROR");
  }
  if (record.action !== "post-comment") throw new StoreError("Only post-comment is supported in v1.0.", "VALIDATION_ERROR");
  requireString(record.payload, "payload");
  const firstLine = record.payload.split("\n", 1)[0];
  if (firstLine !== `<!-- dora-report ${record.request_id} -->`) {
    throw new StoreError("Payload must begin with the exact request-ID marker.", "VALIDATION_ERROR");
  }
  if (!SHA256.test(record.payload_sha256) || sha256(record.payload) !== record.payload_sha256) {
    throw new StoreError("payload_sha256 does not match the exact UTF-8 payload bytes.", "VALIDATION_ERROR");
  }
  if (!SHA256.test(record.contract_fingerprint)) throw new StoreError("contract_fingerprint must be 64 lowercase hex characters.", "VALIDATION_ERROR");
  if (!Number.isSafeInteger(record.lock_generation) || record.lock_generation < 1) throw new StoreError("lock_generation must be a positive integer.", "VALIDATION_ERROR");
  requireUtc(record.created_at, "created_at");
  const idSeconds = Number(idMatch[2]);
  if (!Number.isSafeInteger(idSeconds) || Math.floor(Date.parse(record.created_at) / 1000) !== idSeconds) {
    throw new StoreError("request_id timestamp must match created_at.", "VALIDATION_ERROR");
  }
  if (!REQUEST_STATUSES.includes(record.status)) throw new StoreError("Unknown request status.", "VALIDATION_ERROR");
  if (!Number.isSafeInteger(record.post_attempts) || record.post_attempts < 0 || record.post_attempts > MAX_POST_ATTEMPTS) {
    throw new StoreError("post_attempts must be an integer between 0 and 2.", "VALIDATION_ERROR");
  }
  if (!Array.isArray(record.attempts)) throw new StoreError("attempts must be an array.", "VALIDATION_ERROR");

  for (const [index, attempt] of record.attempts.entries()) {
    if (!isObject(attempt)) throw new StoreError(`attempts[${index}] must be an object.`, "VALIDATION_ERROR");
    requireUtc(attempt.at, `attempts[${index}].at`);
    if (!ATTEMPT_STATUSES.includes(attempt.status)) throw new StoreError(`attempts[${index}] has an unknown status.`, "VALIDATION_ERROR");
    if (attempt.status === "reserved") {
      if (attempt.evidence !== null) throw new StoreError("A reserved attempt must have evidence=null.", "VALIDATION_ERROR");
    } else if (!isObject(attempt.evidence)) {
      throw new StoreError(`attempts[${index}] requires evidence after reservation.`, "VALIDATION_ERROR");
    }
    if (attempt.status === "not-sent" &&
        (attempt.evidence.authoritative !== true ||
         !["runtime-tool-result", "pre-send-validation"].includes(attempt.evidence.source))) {
      throw new StoreError("not-sent requires authoritative runtime-tool-result or pre-send-validation evidence.", "VALIDATION_ERROR");
    }
  }
  if (record.post_attempts !== countReservedAttempts(record.attempts)) {
    throw new StoreError("post_attempts must equal the number of attempts whose status is not not-sent.", "ATTEMPT_ACCOUNTING_MISMATCH");
  }

  if (record.approval !== null) {
    const approval = record.approval;
    if (!isObject(approval)) throw new StoreError("approval must be an object or null.", "VALIDATION_ERROR");
    for (const key of ["approval_id", "request_id", "approver", "approved_at", "expires_at", "payload_sha256"]) {
      if (!Object.hasOwn(approval, key)) throw new StoreError(`Missing approval field: ${key}`, "VALIDATION_ERROR");
    }
    if (approval.approval_id !== `appr-${record.request_id}` || approval.request_id !== record.request_id ||
        approval.approver !== "Ryoma" || approval.payload_sha256 !== record.payload_sha256) {
      throw new StoreError("Approval binding does not match the request.", "VALIDATION_ERROR");
    }
    requireUtc(approval.approved_at, "approval.approved_at");
    requireUtc(approval.expires_at, "approval.expires_at");
    if (Date.parse(approval.approved_at) <= Date.parse(record.created_at) ||
        Date.parse(approval.expires_at) !== Date.parse(approval.approved_at) + 24 * 60 * 60 * 1000) {
      throw new StoreError("Approval timestamps violate the Revision 7 ordering or 24-hour TTL.", "VALIDATION_ERROR");
    }
  }
  if (record.status === "PENDING" && record.approval !== null) {
    throw new StoreError("PENDING records must not contain an approval.", "VALIDATION_ERROR");
  }
  if (record.status === "APPROVED" || record.status === "CONSUMED") {
    if (record.approval === null) throw new StoreError(`${record.status} records require an approval.`, "VALIDATION_ERROR");
  }
  return record;
}

export function validateAuditEvent(event) {
  if (!isObject(event)) throw new StoreError("Audit event must be an object.", "AUDIT_VALIDATION_ERROR");
  assertRequestId(event.request_id);
  if (event.from_state !== null && !REQUEST_STATUSES.includes(event.from_state)) throw new StoreError("Invalid audit from_state.", "AUDIT_VALIDATION_ERROR");
  if (!REQUEST_STATUSES.includes(event.to_state)) throw new StoreError("Invalid audit to_state.", "AUDIT_VALIDATION_ERROR");
  requireUtc(event.at, "audit.at");
  requireString(event.actor, "audit.actor");
  requireString(event.reason, "audit.reason");
  return event;
}

async function syncDirectoryDefault(directory) {
  const handle = await open(directory, "r");
  try { await handle.sync(); } finally { await handle.close(); }
}
async function syncHandle(handle) {
  await handle.sync();
}

/**
 * Durable JSON file store. Callers MUST hold the accepted §18 Issue-level
 * lock around read/modify/write sequences. This class deliberately does not
 * implement §18 locking.
 */
export class ApprovalStore {
  constructor({ directory = DEFAULT_DIRECTORY, syncDirectory = syncDirectoryDefault } = {}) {
    if (!directory) throw new StoreError("A durable store directory is required.", "CONFIGURATION_ERROR");
    this.directory = path.resolve(directory);
    this.syncDirectory = syncDirectory;
  }

  async initialize() {
    const parent = path.dirname(this.directory);
    try {
      await mkdir(this.directory);
      await this.syncDirectory(parent);
    } catch (error) {
      if (error.code !== "EEXIST") throw new DurableWriteError("create-store-directory", error);
      const info = await stat(this.directory);
      if (!info.isDirectory()) throw new StoreError("Store path exists but is not a directory.", "STORE_PATH_INVALID");
    }
    const auditPath = path.join(this.directory, "events.jsonl");
    let handle;
    try {
      handle = await open(auditPath, "wx");
      await syncHandle(handle);
      await handle.close();
      handle = null;
      await this.syncDirectory(this.directory);
    } catch (error) {
      if (handle) await handle.close().catch(() => {});
      if (error.code === "EEXIST") return;
      throw new DurableWriteError("initialize-audit-log", error);
    }
  }

  async readRequest(requestId) {
    const file = requestPath(this.directory, requestId);
    let raw;
    try { raw = await readFile(file, "utf8"); }
    catch (error) {
      if (error.code === "ENOENT") return null;
      throw error;
    }
    let record;
    try { record = JSON.parse(raw); }
    catch (error) { throw new CorruptRecordError(`Request ${requestId} is not valid JSON.`, error); }
    try { return validateRequest(record); }
    catch (error) { throw new CorruptRecordError(`Request ${requestId} failed validation: ${error.message}`, error); }
  }

  async listRequests() {
    let names;
    try { names = await readdir(this.directory); }
    catch (error) {
      if (error.code === "ENOENT") return [];
      throw error;
    }
    const ids = names.filter((name) => name.endsWith(".json") && !name.endsWith(".json.tmp"))
      .map((name) => name.slice(0, -5)).sort();
    const records = [];
    for (const id of ids) records.push(await this.readRequest(id));
    return records;
  }

  async writeRequest(record) {
    validateRequest(record);
    await this.initialize();
    const destination = requestPath(this.directory, record.request_id);
    const temporary = `${destination}.tmp`;
    let handle;
    let stage = "open-temp";
    try {
      handle = await open(temporary, "w", 0o600);
      stage = "write-temp";
      await handle.writeFile(`${JSON.stringify(record, null, 2)}\n`, "utf8");
      stage = "fsync-temp";
      await syncHandle(handle);
      await handle.close();
      handle = null;
      stage = "rename";
      await rename(temporary, destination);
      stage = "fsync-parent-directory";
      await this.syncDirectory(this.directory);
    } catch (error) {
      if (handle) await handle.close().catch(() => {});
      throw new DurableWriteError(stage, error);
    }
    return record;
  }

  async createPendingRequest(record, { actor = "Worker", reason = "Prepared exact comment payload; awaiting Ryoma approval." } = {}) {
    validateRequest(record);
    if (record.status !== "PENDING" || record.approval !== null || record.post_attempts !== 0 || record.attempts.length !== 0) {
      throw new StoreError("New requests must start PENDING with no approval and zero attempts.", "INVALID_INITIAL_STATE");
    }
    const existing = await this.listRequests();
    if (existing.some((item) => item.issue_number === record.issue_number && ["PENDING", "APPROVED"].includes(item.status))) {
      throw new StoreError("An active PENDING/APPROVED request already exists for this Issue.", "ACTIVE_REQUEST_EXISTS");
    }
    if (await this.readRequest(record.request_id)) throw new StoreError("request_id already exists.", "REQUEST_EXISTS");
    await this.writeRequest(record);
    await this.appendAuditEvent({
      request_id: record.request_id, from_state: null, to_state: "PENDING",
      at: record.created_at, actor, reason,
    });
    return record;
  }

  async appendAuditEvent(event) {
    validateAuditEvent(event);
    await this.initialize();
    const file = path.join(this.directory, "events.jsonl");
    let handle;
    try {
      handle = await open(file, "a", 0o600);
      await handle.writeFile(`${JSON.stringify(event)}\n`, "utf8");
      await syncHandle(handle);
    } catch (error) {
      throw new DurableWriteError("append-and-fsync-audit-log", error);
    } finally {
      if (handle) await handle.close().catch(() => {});
    }
    return event;
  }

  async readAuditEvents() {
    await this.initialize();
    const raw = await readFile(path.join(this.directory, "events.jsonl"), "utf8");
    if (raw.length === 0) return [];
    const lines = raw.split("\n");
    if (lines.at(-1) === "") lines.pop();
    const events = [];
    for (const [index, line] of lines.entries()) {
      try {
        const event = JSON.parse(line);
        validateAuditEvent(event);
        events.push(event);
      } catch (error) {
        throw new CorruptRecordError(`Audit log line ${index + 1} is invalid.`, error);
      }
    }
    return events;
  }

  async validateAuditConsistency() {
    const [records, events] = await Promise.all([this.listRequests(), this.readAuditEvents()]);
    const recordIds = new Set(records.map((record) => record.request_id));
    for (const event of events) {
      if (!recordIds.has(event.request_id)) {
        throw new StoreError(`Audit event references missing request ${event.request_id}.`, "AUDIT_STATE_MISMATCH");
      }
    }
    for (const record of records) {
      const history = events.filter((event) => event.request_id === record.request_id);
      if (history.length === 0) throw new StoreError(`Missing audit history for ${record.request_id}.`, "AUDIT_STATE_MISMATCH");
      let expected = null;
      for (const event of history) {
        if (event.from_state !== expected) throw new StoreError(`Broken audit transition chain for ${record.request_id}.`, "AUDIT_STATE_MISMATCH");
        if (expected === null && event.to_state !== "PENDING") throw new StoreError("First audit event must create PENDING.", "AUDIT_STATE_MISMATCH");
        if (expected !== null && !ALLOWED_TRANSITIONS[expected].has(event.to_state)) throw new StoreError("Audit contains a forbidden state transition.", "AUDIT_STATE_MISMATCH");
        expected = event.to_state;
      }
      if (expected !== record.status) throw new StoreError(`Audit history does not match stored status for ${record.request_id}.`, "AUDIT_STATE_MISMATCH");
    }
    return { requestCount: records.length, eventCount: events.length, consistent: true };
  }

  async transitionRequest(requestId, toState, { actor, reason, at, approval } = {}) {
    const record = await this.readRequest(requestId);
    if (!record) throw new StoreError(`Request not found: ${requestId}`, "REQUEST_NOT_FOUND");
    if (!REQUEST_STATUSES.includes(toState) || !ALLOWED_TRANSITIONS[record.status].has(toState)) {
      throw new StoreError(`Forbidden transition: ${record.status} -> ${toState}`, "INVALID_TRANSITION");
    }
    requireString(actor, "actor");
    requireString(reason, "reason");
    requireUtc(at, "at");
    const updated = { ...record, status: toState };
    if (toState === "APPROVED") updated.approval = approval;
    validateRequest(updated);
    await this.writeRequest(updated);
    await this.appendAuditEvent({ request_id: requestId, from_state: record.status, to_state: toState, at, actor, reason });
    return updated;
  }

  async reservePostAttempt(requestId, at) {
    requireUtc(at, "attempt.at");
    const record = await this.readRequest(requestId);
    if (!record) throw new StoreError("Request not found.", "REQUEST_NOT_FOUND");
    if (record.status !== "APPROVED") throw new StoreError("Only APPROVED requests may reserve a POST attempt.", "INVALID_REQUEST_STATE");
    if (record.post_attempts >= MAX_POST_ATTEMPTS) throw new StoreError("Global POST attempt limit reached.", "ATTEMPT_LIMIT_REACHED");
    const updated = {
      ...record,
      post_attempts: record.post_attempts + 1,
      attempts: [...record.attempts, { at, status: "reserved", evidence: null }],
    };
    await this.writeRequest(updated);
    return { record: updated, attemptIndex: updated.attempts.length - 1 };
  }

  async recordPostOutcome(requestId, attemptIndex, status, evidence) {
    if (!["success-confirmed", "success-unconfirmed", "failed-transient", "failed-permanent", "ambiguous"].includes(status)) {
      throw new StoreError("Invalid POST outcome status.", "INVALID_ATTEMPT_OUTCOME");
    }
    if (!isObject(evidence)) throw new StoreError("Outcome evidence must be an object.", "EVIDENCE_REQUIRED");
    const record = await this.readRequest(requestId);
    if (!record) throw new StoreError("Request not found.", "REQUEST_NOT_FOUND");
    const attempt = record.attempts[attemptIndex];
    if (!attempt || attempt.status !== "reserved") throw new StoreError("Only a reserved attempt can receive an outcome.", "INVALID_ATTEMPT_STATE");
    const attempts = record.attempts.map((item, index) => index === attemptIndex ? { ...item, status, evidence } : item);
    const updated = { ...record, attempts };
    await this.writeRequest(updated);
    return updated;
  }

  async releaseNotSentAttempt(requestId, attemptIndex, evidence) {
    if (!isObject(evidence) || evidence.authoritative !== true ||
        !["runtime-tool-result", "pre-send-validation"].includes(evidence.source) ||
        typeof evidence.detail !== "string" || evidence.detail.length === 0) {
      throw new StoreError("Release requires positive authoritative evidence that the POST did not proceed.", "NON_AUTHORITATIVE_RELEASE");
    }
    const record = await this.readRequest(requestId);
    if (!record) throw new StoreError("Request not found.", "REQUEST_NOT_FOUND");
    const attempt = record.attempts[attemptIndex];
    if (!attempt || attempt.status !== "reserved") throw new StoreError("Only a reserved attempt can be released.", "INVALID_ATTEMPT_STATE");
    const attempts = record.attempts.map((item, index) => index === attemptIndex ? { ...item, status: "not-sent", evidence } : item);
    const updated = { ...record, attempts, post_attempts: record.post_attempts - 1 };
    await this.writeRequest(updated);
    return updated;
  }

  async recoverReservedAttempts(requestId, at) {
    requireUtc(at, "recovery.at");
    const record = await this.readRequest(requestId);
    if (!record) throw new StoreError("Request not found.", "REQUEST_NOT_FOUND");
    let changed = false;
    const attempts = record.attempts.map((attempt) => {
      if (attempt.status !== "reserved") return attempt;
      changed = true;
      return {
        ...attempt, status: "ambiguous",
        evidence: { source: "worker-resumption", detail: "A prior Worker ended before persisting an outcome; attempt remains consumed.", observed_at: at },
      };
    });
    if (!changed) return record;
    const updated = { ...record, attempts };
    await this.writeRequest(updated);
    return updated;
  }
}
