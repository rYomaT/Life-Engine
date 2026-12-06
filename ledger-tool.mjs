// Phase 2A Minimal Operational Ledger tool (Addendum v1.8 baseline).
// USD $0, dependency-free Node. fsync power-loss durability UNTESTED.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const sha256hex = (buf) => createHash('sha256').update(buf).digest('hex');

// --- RFC 8785 JCS canonicalization with numeric validation (v0.6/v0.7) ---
export function validateNumberToken(tok) {
  // exact mathematical value via BigInt coefficient/exponent
  const m = /^(-?)(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(tok);
  if (!m) throw new Error('invalid number token');
  const [, sign, int, frac = '', expS] = m;
  const digits = (int + frac).replace(/^0+(?=\d)/, '');
  const sigDigits = digits.replace(/0+$/, '').length || 1;
  if (sigDigits > 17) throw new Error('too many significant digits');
  let coeff = BigInt(int + frac || '0');
  let exp = BigInt(expS || '0') - BigInt(frac.length);
  if (coeff === 0n) return 0;
  while (coeff % 10n === 0n) { coeff /= 10n; exp += 1n; }
  const isInteger = exp >= 0n;
  if (isInteger) {
    const val = coeff * (10n ** exp);
    if (val > 9007199254740991n) throw new Error('unsafe mathematical integer');
  }
  const num = Number(tok);
  if (!Number.isFinite(num)) throw new Error('non-finite');
  if (Number.isInteger(num) && Math.abs(num) > 9007199254740991)
    throw new Error('post-conversion integral overflow');
  return num;
}

export function canonicalize(value) {
  if (value === null) return 'null';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error('non-finite');
    if (Number.isInteger(value) && Math.abs(value) > 9007199254740991)
      throw new Error('unsafe integer');
    return Object.is(value, -0) ? '0' : String(value);
  }
  if (typeof value === 'string') {
    for (const ch of value) {
      const c = ch.codePointAt(0);
      if (c >= 0xd800 && c <= 0xdfff) throw new Error('lone surrogate');
    }
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) return '[' + value.map(canonicalize).join(',') + ']';
  if (typeof value === 'object') {
    const keys = Object.keys(value).sort((a, b) => {
      // UTF-16 code-unit order
      const n = Math.min(a.length, b.length);
      for (let i = 0; i < n; i++) if (a.charCodeAt(i) !== b.charCodeAt(i)) return a.charCodeAt(i) - b.charCodeAt(i);
      return a.length - b.length;
    });
    return '{' + keys.map(k => JSON.stringify(k) + ':' + canonicalize(value[k])).join(',') + '}';
  }
  throw new Error('unsupported type');
}

export const payloadSha256 = (payload) =>
  sha256hex(Buffer.from(canonicalize(payload), 'utf8'));

// --- Locking: manual recovery only, never automatic reclamation (v0.2/v0.3) ---
export function acquireLock(dir) {
  const lockDir = path.join(dir, 'ledger.lock');
  try { fs.mkdirSync(lockDir); }
  catch { throw new Error(`LOCKED: ${lockDir} exists; manual recovery required`); }
  fs.writeFileSync(path.join(lockDir, 'owner.json'),
    JSON.stringify({ host: process.env.HOSTNAME || 'unknown', pid: process.pid,
      acquired_at_utc: new Date().toISOString() }) + '\n');
  return () => { fs.rmSync(lockDir, { recursive: true, force: true }); };
}

// --- Append-only framed writes; uncertain outcome => stop, rescan ---
export function appendRecord(file, record) {
  if (fs.existsSync(file)) { const b=fs.readFileSync(file); if (b.length && b[b.length-1]!==0x0a) throw new Error('NON-OPERATIONAL: valid-unterminated tail; append rejected'); }
  const line = Buffer.from(JSON.stringify(record) + '\n', 'utf8');
  const fd = fs.openSync(file, 'a');
  try {
    const written = fs.writeSync(fd, line);
    if (written !== line.length) throw new Error('partial write; stop and rescan');
    fs.fsyncSync(fd);
  } finally { fs.closeSync(fd); }
  return line;
}

// --- Quarantine-aware two-pass scan (v0.5) ---
export function scanFile(file) {
  if (!fs.existsSync(file)) return { records: [], quarantined: [], tail: 'empty' };
  const buf = fs.readFileSync(file);
  if (buf.length === 0) return { records: [], quarantined: [], tail: 'empty' };
  const lines = []; let start = 0;
  for (let i = 0; i < buf.length; i++) if (buf[i] === 0x0a) {
    lines.push({ offset: start, bytes: buf.subarray(start, i) }); start = i + 1;
  }
  const tailBytes = buf.subarray(start);
  const declarations = new Map();
  const parsed = lines.map(l => {
    try { const r = JSON.parse(l.bytes.toString('utf8')); return { ...l, record: r }; }
    catch { return { ...l, record: null }; }
  });
  for (const p of parsed) if (p.record?.record_kind === 'quarantine') {
    const d = p.record;
    const range = buf.subarray(d.offset, d.offset + d.length);
    if (range.length === d.length && sha256hex(range) === d.sha256)
      declarations.set(`${d.offset}:${d.length}`, d);
  }
  const records = [], quarantined = [];
  for (const p of parsed) {
    if (p.record) { records.push(p.record); continue; }
    const key = `${p.offset}:${p.bytes.length}`;
    if (declarations.has(key) && sha256hex(p.bytes) === declarations.get(key).sha256)
      quarantined.push({ offset: p.offset, length: p.bytes.length });
    else throw new Error(`BLOCKED: undeclared malformed line at offset ${p.offset}`);
  }
  let tail = 'well-formed';
  if (tailBytes.length > 0) {
    try { JSON.parse(tailBytes.toString('utf8')); tail = 'valid-unterminated'; }
    catch { tail = 'torn'; }
  }
  return { records, quarantined, tail, tailOffset: start, tailLength: tailBytes.length,
           tailSha256: tailBytes.length ? sha256hex(tailBytes) : null };
}

// --- Ingestion derivation (v0.3/v0.4): separate dimensions ---
export function deriveCounts(entries) {
  const seen = new Map(); let duplicates = 0, conflicts = 0, rejected = 0, candidates = 0;
  const conflicted = new Set();
  for (const e of entries) {
    if (e.disposition === 'rejected') { rejected++; continue; }
    if (!e.source_native_id) { candidates++; continue; }
    const key = `${e.source}:${e.source_native_id}`;
    if (!seen.has(key)) seen.set(key, e.payload_sha256);
    else if (seen.get(key) === e.payload_sha256) duplicates++;
    else { conflicts++; conflicted.add(key); }
  }
  return {
    confirmed_canonical_events: [...seen.keys()].filter(k => !conflicted.has(k)).length,
    conflicted_identities: conflicted.size,
    unresolved_candidates: candidates,
    rejected_observations: rejected,
    duplicate_observations: duplicates,
    total_attempts: entries.length,
  };
}

// --- Append-intent runtime: one intent = one append (v1.5/v1.6) ---
export function makeAppendIntent(targetFile, offset, payload, scope = 'recovery-append') {
  const idObj = { domain: 'append_intent/v1', expected_length: payload.length,
    expected_record_sha256: sha256hex(payload), offset, scope, target_file: targetFile };
  return { record_kind: 'append_intent',
    append_intent_id: 'ai-' + sha256hex(Buffer.from(canonicalize(idObj), 'utf8')),
    expected_length: payload.length,
    expected_record_sha256: sha256hex(payload),
    offset, scope, target_file: targetFile };
}

// Persist intent in the OTHER file, fsync, rescan; then append exact bytes.
export function appendWithIntent({ anchorFile, targetFile, targetName, payload, scope }) {
  for (const f of [anchorFile, targetFile]) if (fs.existsSync(f)) { const b=fs.readFileSync(f); if (b.length && b[b.length-1]!==0x0a) throw new Error('NON-OPERATIONAL: valid-unterminated tail; append rejected'); }
  const targetSize = fs.existsSync(targetFile) ? fs.statSync(targetFile).size : 0;
  const intent = makeAppendIntent(targetName, targetSize, payload, scope);
  appendRecord(anchorFile, intent);
  const anchorScan = scanFile(anchorFile);
  if (!anchorScan.records.some(r => r.append_intent_id === intent.append_intent_id))
    throw new Error('NON-OPERATIONAL: append-intent not confirmed in anchor file');
  const fd = fs.openSync(targetFile, 'a');
  try {
    const written = fs.writeSync(fd, payload);
    if (written !== payload.length) throw new Error('partial write; stop and rescan');
    fs.fsyncSync(fd);
  } finally { fs.closeSync(fd); }
  const after = fs.readFileSync(targetFile);
  const slice = after.subarray(targetSize, targetSize + payload.length);
  if (sha256hex(slice) !== intent.expected_record_sha256)
    throw new Error('NON-OPERATIONAL: appended bytes do not match intent');
  return intent;
}

// Recovery: pending intents from journal; torn tail handling fail-closed.
export function recoverLedger(dir) {
  const ledger = path.join(dir, 'ledger.jsonl');
  const journal = path.join(dir, 'recovery-journal.jsonl');
  const j = scanFile(journal); // journal first
  const l = scanFile(ledger);
  if (j.tail === 'torn' && l.tail === 'torn')
    throw new Error('NON-OPERATIONAL: simultaneous journal+ledger damage');
  const pending = j.records.filter(r => r.record_kind === 'recovery_intent' &&
    !j.records.some(c => c.record_kind === 'recovery_complete' && c.recovery_id === r.recovery_id));
  return { journalTail: j.tail, ledgerTail: l.tail, pendingIntents: pending.map(p => p.recovery_id),
           quarantined: { journal: j.quarantined.length, ledger: l.quarantined.length } };
}

// --- Correction/resolution derivation: field-chain forest (v0.3/v0.4) ---
export function deriveFieldState(original, corrections, resolutions) {
  // corrections: [{correction_id, value, supersedes:{kind:'correction',id}|null}]
  // resolutions: [{resolution_id, selected:{kind:'correction',id}|{value},
  //                supersedes_resolution:{kind:'resolution',id}|null}]
  const byId = new Map();
  for (const c of corrections) {
    if (byId.has(c.correction_id)) return { status: 'blocked', reason: 'duplicate correction_id' };
    byId.set(c.correction_id, c);
  }
  // cycle detection
  for (const c of corrections) {
    const seen = new Set(); let cur = c;
    while (cur?.supersedes) {
      if (seen.has(cur.correction_id)) return { status: 'blocked', reason: 'supersedes cycle' };
      seen.add(cur.correction_id); cur = byId.get(cur.supersedes.id);
    }
  }
  for (const c of corrections) {
    if (c.supersedes && !byId.has(c.supersedes.id))
      return { status: 'blocked', reason: 'unknown supersedes reference' };
  }
  const superseded = new Set(corrections.filter(c => c.supersedes).map(c => c.supersedes.id));
  const heads = corrections.filter(c => !superseded.has(c.correction_id));
  const activeRes = resolutions.filter(r =>
    !resolutions.some(o => o.supersedes_resolution?.id === r.resolution_id));
  if (activeRes.length > 1) {
    const sels = new Set(activeRes.map(r => JSON.stringify(r.selected)));
    if (sels.size > 1) return { status: 'conflicted', value: original, reason: 'competing resolutions' };
  }
  if (activeRes.length >= 1) {
    const sel = activeRes[0].selected;
    if (sel.kind === 'correction') {
      const head = heads.find(hh => hh.correction_id === sel.id) || byId.get(sel.id);
      if (!head) return { status: 'blocked', reason: 'resolution selects unknown correction' };
      const others = heads.filter(hh => hh.correction_id !== sel.id);
      return { status: 'confirmed', value: head.value, losingBranches: others.length };
    }
    if (heads.length) return { status: 'confirmed', value: sel.value, pendingBranches: heads.length };
    return { status: 'confirmed', value: sel.value };
  }
  if (heads.length === 0) return { status: 'confirmed', value: original };
  const values = new Set(heads.map(hh => JSON.stringify(hh.value)));
  if (heads.length > 1 && values.size > 1)
    return { status: 'conflicted', value: original, reason: 'branching corrections' };
  return { status: 'confirmed', value: heads[0].value };
}

// --- Intent validation: recompute id, schema check (evidence item 5) ---
export function validateAppendIntent(record) {
  const required = ['record_kind','append_intent_id','expected_length',
    'expected_record_sha256','offset','scope','target_file'];
  for (const f of required) if (!(f in record)) throw new Error(`BLOCKED: intent missing ${f}`);
  if (record.record_kind !== 'append_intent') throw new Error('BLOCKED: wrong record_kind');
  const idObj = { domain: 'append_intent/v1', expected_length: record.expected_length,
    expected_record_sha256: record.expected_record_sha256, offset: record.offset,
    scope: record.scope, target_file: record.target_file };
  const expect = 'ai-' + sha256hex(Buffer.from(canonicalize(idObj), 'utf8'));
  if (expect !== record.append_intent_id)
    throw new Error('BLOCKED: append_intent_id mismatch (same-ID/different-content or malformed)');
  return true;
}
export function scanIntents(file) {
  const { records } = scanFile(file);
  const intents = records.filter(r => r.record_kind === 'append_intent');
  const byId = new Map();
  for (const r of intents) {
    validateAppendIntent(r);
    if (byId.has(r.append_intent_id) &&
        canonicalize(byId.get(r.append_intent_id)) !== canonicalize(r))
      throw new Error('BLOCKED: same append_intent_id, different content');
    byId.set(r.append_intent_id, r);
  }
  return [...byId.values()];
}

// --- Durable consumption record (evidence item 2) ---
// After target append confirmed by hash, append closure record to anchor file.
// Crash between confirmation and closure: restart sees intent without closure,
// re-verifies target bytes by offset/length/hash, appends closure only —
// zero additional target appends.
export function consumeIntent(anchorFile, intent, targetFilePath) {
  validateAppendIntent(intent);
  const persisted = scanIntents(anchorFile).find(r => r.append_intent_id === intent.append_intent_id);
  if (!persisted) throw new Error('NON-OPERATIONAL: intent not persisted in anchor');
  if (canonicalize(persisted) !== canonicalize(intent)) throw new Error('NON-OPERATIONAL: persisted intent identity mismatch');
  if (!targetFilePath) throw new Error('NON-OPERATIONAL: target path required for consumption proof');
  const expectedBase = intent.target_file === 'ledger' ? 'ledger.jsonl'
    : intent.target_file === 'journal' ? 'recovery-journal.jsonl' : null;
  const expectedPath = expectedBase ? path.join(path.dirname(path.resolve(anchorFile)), expectedBase) : null;
  // Symlink policy: resolve realpath when file exists; must equal expected sibling.
  const actualPath = fs.existsSync(targetFilePath) ? fs.realpathSync(targetFilePath) : path.resolve(targetFilePath);
  const expectedReal = expectedPath && fs.existsSync(expectedPath) ? fs.realpathSync(expectedPath) : expectedPath;
  if (!expectedPath || actualPath !== expectedReal)
    throw new Error('NON-OPERATIONAL: targetFilePath does not match intent.target_file');
  const buf = fs.existsSync(targetFilePath) ? fs.readFileSync(targetFilePath) : Buffer.alloc(0);
  const slice = buf.subarray(intent.offset, intent.offset + intent.expected_length);
  if (slice.length !== intent.expected_length || sha256hex(slice) !== intent.expected_record_sha256)
    throw new Error('NON-OPERATIONAL: target bytes absent or mismatched; intent not closed');
  const closure = { record_kind: 'append_intent_consumed',
    append_intent_id: intent.append_intent_id, target_file: intent.target_file,
    offset: intent.offset, expected_length: intent.expected_length,
    expected_record_sha256: intent.expected_record_sha256 };
  const { records } = scanFile(anchorFile);
  if (records.some(r => r.record_kind === 'append_intent_consumed' &&
      r.append_intent_id === intent.append_intent_id)) return { alreadyConsumed: true };
  appendRecord(anchorFile, closure);
  return { alreadyConsumed: false };
}

// --- Quarantine repair + BLOCKED/clearance persistence (evidence item 1) ---
export function repairTornTail({ dir, fileName }) {
  throw new Error('NON-OPERATIONAL: torn-tail repair association unresolved (qid/intent binding)');
  const ledger = path.join(dir, 'ledger.jsonl');
  const journal = path.join(dir, 'recovery-journal.jsonl');
  const target = fileName === 'ledger' ? ledger : journal;
  const anchor = fileName === 'ledger' ? journal : ledger;
  const anchorName = fileName === 'ledger' ? 'journal' : 'ledger';
  const t = scanFile(target), a = scanFile(anchor);
  if (t.tail !== 'torn') return { repaired: false, tail: t.tail };
  if (a.tail === 'torn') throw new Error('NON-OPERATIONAL: anchor file also torn');
  const decl = { record_kind: 'quarantine', file: fileName, offset: t.tailOffset,
    length: t.tailLength, sha256: t.tailSha256,
    qid: 'q-' + sha256hex(Buffer.from(canonicalize({ domain: 'quarantine/v1',
      file_id: fileName, length: t.tailLength, offset: t.tailOffset,
      sha256: t.tailSha256 }), 'utf8')) };
  const payload = Buffer.from('\n' + JSON.stringify(decl) + '\n', 'utf8');
  appendWithIntent({ anchorFile: anchor, targetFile: target, targetName: fileName,
    payload, scope: 'quarantine-declaration' });
  const after = scanFile(target);
  return { repaired: true, quarantined: after.quarantined.length, tail: after.tail };
}

export function persistBlocked(dir, blocked) {
  const journal = path.join(dir, 'recovery-journal.jsonl');
  const { records } = scanFile(journal);
  if (records.some(r => r.record_kind === 'recovery_blocked' && r.blocked_id === blocked.blocked_id))
    return { reused: true };
  appendRecord(journal, { record_kind: 'recovery_blocked', ...blocked });
  return { reused: false };
}
export function persistClearance(dir, clearance) {
  const journal = path.join(dir, 'recovery-journal.jsonl');
  const { records } = scanFile(journal);
  const blocked = records.find(r => r.record_kind === 'recovery_blocked' &&
    r.blocked_id === clearance.blocked_id);
  if (!blocked) throw new Error('BLOCKED: clearance references unknown blocked_id');
  if (records.some(r => r.record_kind === 'recovery_clearance' &&
      r.clearance_id === clearance.clearance_id)) return { reused: true };
  appendRecord(journal, { record_kind: 'recovery_clearance', ...clearance });
  return { reused: false };
}

// --- Target+field scoping wrapper (evidence item 3) ---
export function deriveScopedFieldState(records, targetRecordId, field, original) {
  const corrections = records.filter(r => r.record_kind === 'correction' &&
    r.target_record_id === targetRecordId && r.field === field);
  const resolutions = records.filter(r => r.record_kind === 'resolution' &&
    r.target_record_id === targetRecordId && r.field === field);
  return deriveFieldState(original, corrections, resolutions);
}

// --- Correction round (Gress source review, baseline 78f11338) ---
// 1. Verified consumption: never close without proof target bytes match.
export function consumeIntentVerified(anchorFile, targetFilePath, intent) {
  validateAppendIntent(intent);
  const buf = fs.existsSync(targetFilePath) ? fs.readFileSync(targetFilePath) : Buffer.alloc(0);
  const slice = buf.subarray(intent.offset, intent.offset + intent.expected_length);
  if (slice.length !== intent.expected_length ||
      sha256hex(slice) !== intent.expected_record_sha256)
    throw new Error('NON-OPERATIONAL: target bytes absent or mismatched; intent not closed');
  return consumeIntent(anchorFile, intent, targetFilePath);
}
// 2. Intent reconciliation on recovery: closure only with verified bytes;
//    append only when provably absent+unambiguous (payload supplied by caller
//    matching intent hash); otherwise fail closed.
export function reconcileIntents(dir, payloadsByIntentId = {}) {
  const ledger = path.join(dir, 'ledger.jsonl');
  const journal = path.join(dir, 'recovery-journal.jsonl');
  const results = [];
  for (const [anchor, target, name] of [[journal, ledger, 'ledger'], [ledger, journal, 'journal']]) {
    const intents = scanIntents(anchor);
    const { records } = scanFile(anchor);
    for (const intent of intents) {
      if (records.some(r => r.record_kind === 'append_intent_consumed' &&
          r.append_intent_id === intent.append_intent_id)) {
        results.push({ id: intent.append_intent_id, action: 'already-consumed' }); continue;
      }
      const buf = fs.existsSync(target) ? fs.readFileSync(target) : Buffer.alloc(0);
      const slice = buf.subarray(intent.offset, intent.offset + intent.expected_length);
      if (slice.length === intent.expected_length &&
          sha256hex(slice) === intent.expected_record_sha256) {
        consumeIntent(anchor, intent, target);
        results.push({ id: intent.append_intent_id, action: 'closed-verified' });
      } else if (buf.length === intent.offset && payloadsByIntentId[intent.append_intent_id]) {
        const payload = payloadsByIntentId[intent.append_intent_id];
        if (sha256hex(payload) !== intent.expected_record_sha256 ||
            payload.length !== intent.expected_length)
          throw new Error('NON-OPERATIONAL: supplied payload does not match intent');
        assertTerminated(target);
        const fd = fs.openSync(target, 'a');
        try { fs.writeSync(fd, payload); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
        consumeIntentVerified(anchor, target, intent);
        results.push({ id: intent.append_intent_id, action: 'appended-then-closed' });
      } else {
        throw new Error('NON-OPERATIONAL: intent target state ambiguous or mismatched');
      }
    }
  }
  return results;
}
// 4. Locking contract: runtime paths acquire ledger.lock; concurrent holder fails closed.
export function withLedgerLock(dir, fn) {
  const release = acquireLock(dir);
  try { return fn(); } finally { release(); }
}
// 5. Payload ingestion: exact-decimal token validation on incoming payload text.
export function ingestPayloadText(text) {
  const tokens = text.match(/-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g) || [];
  for (const t of tokens) validateNumberToken(t);
  return JSON.parse(text);
}

// --- Correction round 2 (Gress review c7c7405f) ---
// JSON-aware number token scanner: skips strings/keys, validates real numbers.
export function ingestPayloadText2(text) {
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === '"') { // skip string incl escapes
      i++;
      while (i < text.length && text[i] !== '"') { if (text[i] === '\\') i++; i++; }
      i++;
    } else if (c === '-' || (c >= '0' && c <= '9')) {
      const m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(text.slice(i));
      if (!m) throw new Error('invalid JSON number token');
      validateNumberToken(m[0]);
      i += m[0].length;
    } else i++;
  }
  return JSON.parse(text);
}
// Target binding + locked append/reconcile + recoverLedger integration
export function appendWithIntentLocked(dir, args) {
  return withLedgerLock(dir, () => appendWithIntent(args));
}
export function reconcileIntentsLocked(dir, payloads = {}) {
  return withLedgerLock(dir, () => {
    const ledger = path.join(dir, 'ledger.jsonl');
    const journal = path.join(dir, 'recovery-journal.jsonl');
    // target binding check before any mutation
    for (const [anchor, name] of [[journal, 'ledger'], [ledger, 'journal']]) {
      for (const intent of scanIntents(anchor)) {
        if (intent.target_file !== name)
          throw new Error(`NON-OPERATIONAL: intent target_file mismatch (${intent.target_file} != ${name})`);
      }
    }
    return reconcileIntents(dir, payloads);
  });
}
export function recoverLedgerFull(dir, payloads = {}) {
  return withLedgerLock(dir, () => {
    for (const f of [path.join(dir,'ledger.jsonl'), path.join(dir,'recovery-journal.jsonl')])
      assertTerminated(f);
    const ledger = path.join(dir, 'ledger.jsonl');
    const journal = path.join(dir, 'recovery-journal.jsonl');
    const j = scanFile(journal), l = scanFile(ledger);
    if (j.tail === 'torn' && l.tail === 'torn')
      throw new Error('NON-OPERATIONAL: simultaneous journal+ledger damage');
    for (const [anchor, name] of [[journal, 'ledger'], [ledger, 'journal']]) {
      for (const intent of scanIntents(anchor)) {
        if (intent.target_file !== name)
          throw new Error('NON-OPERATIONAL: intent target_file mismatch');
      }
    }
    const reconciled = reconcileIntents(dir, payloads);
    return { journalTail: j.tail, ledgerTail: l.tail, reconciled,
             quarantined: { journal: j.quarantined.length, ledger: l.quarantined.length } };
  });
}

// --- Correction round 3 (Gress BLOCKED review c7c7405f) ---
export function assertTerminated(file) {
  if (!fs.existsSync(file)) return;
  const buf = fs.readFileSync(file);
  if (buf.length && buf[buf.length - 1] !== 0x0a)
    throw new Error('NON-OPERATIONAL: valid-unterminated tail; append rejected');
}
export function appendRecordGuarded(file, record) {
  assertTerminated(file);
  return appendRecord(file, record);
}
export function consumeIntentStrict(anchorFile, targetFilePath, intent) {
  validateAppendIntent(intent);
  const persisted = scanIntents(anchorFile).find(r => r.append_intent_id === intent.append_intent_id);
  if (!persisted) throw new Error('NON-OPERATIONAL: intent not persisted in anchor');
  if (canonicalize(persisted) !== canonicalize(intent))
    throw new Error('NON-OPERATIONAL: persisted intent identity mismatch');
  return consumeIntentVerified(anchorFile, targetFilePath, intent);
}
export function repairTornTailGuarded() {
  throw new Error('NON-OPERATIONAL: torn-tail repair association unresolved (qid/intent binding)');
}
export function validateTypedRefs(corrections, resolutions) { return validateTypedRefs2(corrections, resolutions); }
function validateTypedRefsLegacy(corrections, resolutions) {
  const allow = new Set(['correction', 'resolution']);
  const resIds = new Set();
  for (const r of resolutions) {
    if (resIds.has(r.resolution_id)) throw new Error('BLOCKED: duplicate resolution_id');
    resIds.add(r.resolution_id);
    if (r.selected && typeof r.selected === 'object' && 'kind' in r.selected) {
      if (!allow.has(r.selected.kind)) throw new Error('BLOCKED: unknown typed-ref kind');
      if (!r.selected.id) throw new Error('BLOCKED: malformed selected ref');
    } else if (r.selected && !('literal_value' in r) && !('value' in r.selected ?? {})) {
      throw new Error('BLOCKED: malformed selected-ref shape');
    }
  }
  for (const c of corrections) {
    if (c.supersedes && !allow.has(c.supersedes.kind))
      throw new Error('BLOCKED: unknown typed-ref kind');
  }
  // resolution cycle
  const byId = new Map(resolutions.map(r => [r.resolution_id, r]));
  for (const r of resolutions) {
    const seen = new Set(); let cur = r;
    while (cur?.supersedes_resolution) {
      if (seen.has(cur.resolution_id)) throw new Error('BLOCKED: resolution cycle');
      seen.add(cur.resolution_id);
      cur = byId.get(cur.supersedes_resolution.id);
    }
  }
  return true;
}
// validateTypedRefs complete (correction 5)
export function validateTypedRefs2(corrections, resolutions) {
  if (!Array.isArray(corrections) || !Array.isArray(resolutions))
    throw new Error('BLOCKED: corrections/resolutions must be arrays');
  const seenCorr = new Set();
  for (const c of corrections) {
    if (!c || typeof c !== 'object' || typeof c.correction_id !== 'string' || !c.correction_id)
      throw new Error('BLOCKED: malformed correction entry');
    if (seenCorr.has(c.correction_id)) throw new Error('BLOCKED: duplicate correction_id');
    seenCorr.add(c.correction_id);
  }
  for (const r of resolutions)
    if (!r || typeof r !== 'object' || typeof r.resolution_id !== 'string' || !r.resolution_id)
      throw new Error('BLOCKED: malformed resolution entry');
  const allow = new Set(['correction', 'resolution']);
  const corrIds = new Set(corrections.map(c => c.correction_id));
  const resIds = new Set();
  for (const r of resolutions) {
    if (resIds.has(r.resolution_id)) throw new Error('BLOCKED: duplicate resolution_id');
    resIds.add(r.resolution_id);
  }
  const checkRef = (ref) => {
    if (!ref || typeof ref !== 'object' || Array.isArray(ref))
      throw new Error('BLOCKED: malformed typed ref');
    if (!allow.has(ref.kind)) throw new Error('BLOCKED: unknown typed-ref kind');
    if (!ref.id || typeof ref.id !== 'string') throw new Error('BLOCKED: malformed typed ref id');
    const declared = ref.kind === 'correction' ? corrIds : resIds;
    if (!declared.has(ref.id)) throw new Error('BLOCKED: dangling typed ref');
  };
  for (const c of corrections) if (c.supersedes) checkRef(c.supersedes);
  for (const r of resolutions) {
    if (r.selected !== undefined && r.selected !== null) {
      if (typeof r.selected === 'object' && 'kind' in r.selected) checkRef(r.selected);
      else if (!(typeof r.selected === 'object' && 'literal_value' in r.selected))
        throw new Error('BLOCKED: malformed selected value');
    }
    if (r.supersedes_resolution) checkRef(r.supersedes_resolution);
  }
  const byId = new Map(resolutions.map(r => [r.resolution_id, r]));
  for (const r of resolutions) {
    const seen = new Set(); let cur = r;
    while (cur?.supersedes_resolution) {
      if (seen.has(cur.resolution_id)) throw new Error('BLOCKED: resolution cycle');
      seen.add(cur.resolution_id); cur = byId.get(cur.supersedes_resolution.id);
    }
  }
  return true;
}
// null-entry guards are inside validateTypedRefs2 via wrapper below
