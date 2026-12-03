import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import {
  ApprovalStore, CorruptRecordError, DurableWriteError, StoreError, validateRequest,
} from "../src/approval-store.js";

const now = "2026-12-03T12:00:00Z";
const requestId = "req-6-1796299200-a1b2c3d4";
const payload = `<!-- dora-report ${requestId} -->\n\nApproved test comment.`;
const digest = createHash("sha256").update(payload, "utf8").digest("hex");
const approval = {
  approval_id: `appr-${requestId}`, request_id: requestId, approver: "Ryoma",
  approved_at: "2026-12-03T12:01:00Z", expires_at: "2026-12-04T12:01:00Z",
  payload_sha256: digest,
};
function pending(overrides = {}) {
  return {
    request_id: requestId, repository: "rYomaT/Looper-Player", issue_number: 6,
    action: "post-comment", payload, payload_sha256: digest,
    contract_fingerprint: "a".repeat(64), lock_generation: 1,
    created_at: now, status: "PENDING", approval: null,
    post_attempts: 0, attempts: [], ...overrides,
  };
}
async function fixture(options = {}) {
  const root = await mkdtemp(path.join(os.tmpdir(), "approval-store-"));
  const parent = path.join(root, "state");
  await mkdir(parent);
  const directory = path.join(parent, "dora-approval");
  const store = new ApprovalStore({ directory, ...options });
  await store.initialize();
  return { root, directory, store, cleanup: () => rm(root, { recursive: true, force: true }) };
}
async function approvedStore(options = {}) {
  const f = await fixture(options);
  await f.store.createPendingRequest(pending());
  await f.store.transitionRequest(requestId, "APPROVED", {
    actor: "Dora", reason: "Ryoma approved exact payload in chat.",
    at: approval.approved_at, approval,
  });
  return f;
}

test("validates the exact payload digest and request binding", () => {
  assert.equal(validateRequest(pending()).status, "PENDING");
  assert.throws(() => validateRequest(pending({ payload_sha256: "0".repeat(64) })), /payload_sha256/);
  assert.throws(() => validateRequest(pending({ repository: "someone/else" })), /repository/);
});

test("creates a durable request and matching append-only audit chain", async (t) => {
  const f = await fixture(); t.after(f.cleanup);
  await f.store.createPendingRequest(pending());
  const result = await f.store.validateAuditConsistency();
  assert.deepEqual(result, { requestCount: 1, eventCount: 1, consistent: true });
  assert.deepEqual(await f.store.readRequest(requestId), pending());
});

test("ignores orphan .tmp files and fails closed on corrupt .json", async (t) => {
  const f = await fixture(); t.after(f.cleanup);
  await writeFile(path.join(f.directory, "req-9-1796299200-deadbeef.json.tmp"), "{");
  assert.deepEqual(await f.store.listRequests(), []);
  await writeFile(path.join(f.directory, requestId + ".json"), "{");
  await assert.rejects(() => f.store.readRequest(requestId), CorruptRecordError);
});

test("reserves at most two attempts and persists the global count", async (t) => {
  const f = await approvedStore(); t.after(f.cleanup);
  const first = await f.store.reservePostAttempt(requestId, now);
  const second = await f.store.reservePostAttempt(requestId, "2026-12-03T12:02:00Z");
  assert.equal(first.record.post_attempts, 1);
  assert.equal(second.record.post_attempts, 2);
  await assert.rejects(() => f.store.reservePostAttempt(requestId, "2026-12-03T12:03:00Z"), /limit/);
});

test("a timeout-like ambiguous outcome remains consumed; it cannot be released", async (t) => {
  const f = await approvedStore(); t.after(f.cleanup);
  await f.store.reservePostAttempt(requestId, now);
  await assert.rejects(
    () => f.store.releaseNotSentAttempt(requestId, 0, { authoritative: false, source: "timeout", detail: "no response" }),
    /authoritative evidence/,
  );
  const updated = await f.store.recordPostOutcome(requestId, 0, "ambiguous", {
    source: "runtime-tool-result", detail: "Execution result did not establish whether POST was applied.",
  });
  assert.equal(updated.post_attempts, 1);
});

test("only authoritative positive evidence releases an attempt", async (t) => {
  const f = await approvedStore(); t.after(f.cleanup);
  await f.store.reservePostAttempt(requestId, now);
  const updated = await f.store.releaseNotSentAttempt(requestId, 0, {
    authoritative: true, source: "pre-send-validation", detail: "Validation failed before the POST call was invoked.",
  });
  assert.equal(updated.post_attempts, 0);
  assert.equal(updated.attempts[0].status, "not-sent");
});

test("recovery converts an unresolved reservation to consumed ambiguous", async (t) => {
  const f = await approvedStore(); t.after(f.cleanup);
  await f.store.reservePostAttempt(requestId, now);
  const recovered = await f.store.recoverReservedAttempts(requestId, "2026-12-03T12:04:00Z");
  assert.equal(recovered.post_attempts, 1);
  assert.equal(recovered.attempts[0].status, "ambiguous");
});

test("rejects forbidden state transitions and detects audit mismatch", async (t) => {
  const f = await fixture(); t.after(f.cleanup);
  await f.store.createPendingRequest(pending());
  await assert.rejects(
    () => f.store.transitionRequest(requestId, "CONSUMED", { actor: "Dora", reason: "bad", at: now }),
    StoreError,
  );
  await f.store.transitionRequest(requestId, "CANCELLED", { actor: "Ryoma", reason: "Cancelled.", at: "2026-12-03T12:05:00Z" });
  assert.equal((await f.store.validateAuditConsistency()).consistent, true);
});

test("directory fsync failure after rename is reported as unconfirmed; recovery reads actual state", async (t) => {
  let fail = false;
  const f = await fixture({ syncDirectory: async (directory) => {
    if (fail && directory.endsWith("dora-approval")) throw new Error("simulated directory fsync failure");
    const { open } = await import("node:fs/promises");
    const handle = await open(directory, "r");
    try { await handle.sync(); } finally { await handle.close(); }
  }});
  t.after(f.cleanup);
  fail = true;
  await assert.rejects(() => f.store.writeRequest(pending()), (error) =>
    error instanceof DurableWriteError && error.stage === "fsync-parent-directory");
  fail = false;
  assert.equal((await f.store.readRequest(requestId)).status, "PENDING");
});

test("audit log append is durable and append-only", async (t) => {
  const f = await fixture(); t.after(f.cleanup);
  await f.store.createPendingRequest(pending());
  await f.store.transitionRequest(requestId, "CANCELLED", {
    actor: "Ryoma", reason: "Cancelled.", at: "2026-12-03T12:06:00Z",
  });
  const raw = await readFile(path.join(f.directory, "events.jsonl"), "utf8");
  assert.equal(raw.trimEnd().split("\n").length, 2);
  assert.equal((await readdir(f.directory)).includes("events.jsonl"), true);
  assert.equal((await f.store.validateAuditConsistency()).consistent, true);
});

test("audit consistency fails closed on orphan events", async (t) => {
  const f = await fixture(); t.after(f.cleanup);
  await f.store.createPendingRequest(pending());
  await f.store.appendAuditEvent({
    request_id: "req-8-1796299200-deadbeef", from_state: null, to_state: "PENDING",
    at: now, actor: "Worker", reason: "Injected orphan event for recovery test.",
  });
  await assert.rejects(() => f.store.validateAuditConsistency(), /missing request/);
});
