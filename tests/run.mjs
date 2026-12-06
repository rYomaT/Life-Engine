import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { canonicalize, payloadSha256, validateNumberToken, scanFile, appendRecord, acquireLock, deriveCounts, sha256hex } from '../ledger-tool.mjs';

let pass = 0; const ok = (name, fn) => { fn(); pass++; console.log('PASS', name); };

// Canonical vectors (v1.8)
ok('jcs key order', () => assert.equal(canonicalize({b:1,a:2}), '{"a":2,"b":1}'));
ok('hash 0.1', () => assert.equal(payloadSha256({n:0.1}),
  'c20c34ed16c837e86b4dcdb33f98c274c9f7da1231f64302082d2cd50743f951'));
ok('neg zero', () => assert.equal(canonicalize({n:-0}), '{"n":0}'));
ok('max safe int', () => assert.equal(validateNumberToken('9007199254740991'), 9007199254740991));
for (const bad of ['9007199254740992','9007199254740992.0','9007199254740992e0','1e21','9007199254740991.5'])
  ok('reject ' + bad, () => assert.throws(() => validateNumberToken(bad)));
ok('nfc/nfd differ', () => assert.notEqual(payloadSha256({s:'é'}), payloadSha256({s:'é'})));

// Scan / quarantine / tail states
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-test-'));
const ledger = path.join(dir, 'ledger.jsonl');
ok('empty scan', () => assert.equal(scanFile(ledger).tail, 'empty'));
appendRecord(ledger, {record_kind:'event', source:'cron', source_native_id:'r1'});
ok('well-formed', () => { const s = scanFile(ledger); assert.equal(s.tail,'well-formed'); assert.equal(s.records.length,1); });
fs.appendFileSync(ledger, '{"record_kind":"event","source":"cro');
ok('torn tail', () => assert.equal(scanFile(ledger).tail, 'torn'));
const torn = scanFile(ledger);
assert.throws(() => appendRecord(ledger, {record_kind:'_pad'}), /unterminated/); // append to torn/unterminated rejected
// rebuild clean quarantine scenario
const l2 = path.join(dir, 'l2.jsonl');
const tornBytes = Buffer.from('{"record_kind":"event","source":"cro');
fs.writeFileSync(l2, tornBytes);
fs.appendFileSync(l2, '\n' + JSON.stringify({record_kind:'quarantine', qid:'q-test', file:'ledger',
  offset:0, length:tornBytes.length, sha256:sha256hex(tornBytes)}) + '\n');
ok('quarantined range skipped+disclosed', () => {
  const s = scanFile(l2); assert.equal(s.quarantined.length,1); assert.equal(s.records.length,1); });
const l3 = path.join(dir, 'l3.jsonl');
fs.writeFileSync(l3, 'not json\n');
ok('undeclared malformed BLOCKED', () => assert.throws(() => scanFile(l3), /BLOCKED/));

// Lock: manual recovery only
ok('lock blocks second writer', () => {
  const release = acquireLock(dir);
  assert.throws(() => acquireLock(dir), /manual recovery/);
  release();
  const r2 = acquireLock(dir); r2();
});

// Ingestion counts worked example (v0.4)
ok('derive counts', () => {
  const e = (id,h,d='accepted') => ({source:'cron', source_native_id:id, payload_sha256:h, disposition:d});
  const c = deriveCounts([e('A','h1'),e('B','h2'),e('A','h1'),e('B','hX'),e('C','h3'),
    e('A','h1'),e('B','hX'),e('C','h3'),e('A','h1'),e('B','hX'),e('C','h3')]);
  assert.equal(c.confirmed_canonical_events, 2);
  assert.equal(c.conflicted_identities, 1);
  assert.equal(c.total_attempts, 11);
});
console.log(`ALL ${pass} TESTS PASS`);

// --- Phase 2A step 2: append-intent runtime + correction derivation ---
import { appendWithIntent, recoverLedger, deriveFieldState } from '../ledger-tool.mjs';
const dir2 = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-test2-'));
const L = path.join(dir2, 'ledger.jsonl'), J = path.join(dir2, 'recovery-journal.jsonl');
ok('appendWithIntent exact bytes', () => {
  const payload = Buffer.from('{"record_kind":"event","source":"cron","source_native_id":"r1"}\n');
  const intent = appendWithIntent({ anchorFile: J, targetFile: L, targetName: 'ledger', payload });
  assert.equal(fs.readFileSync(L).equals(payload), true);
  assert.equal(intent.expected_length, payload.length);
});
ok('recoverLedger clean', () => {
  const r = recoverLedger(dir2);
  assert.equal(r.ledgerTail, 'well-formed'); assert.deepEqual(r.pendingIntents, []);
});
ok('simultaneous damage NON-OPERATIONAL', () => {
  fs.appendFileSync(L, '{"torn'); fs.appendFileSync(J, '{"torn');
  assert.throws(() => recoverLedger(dir2), /NON-OPERATIONAL/);
});
ok('correction chain confirmed', () => {
  const s = deriveFieldState('failed',
    [{correction_id:'c1', value:'completed', supersedes:null}], []);
  assert.deepEqual(s, {status:'confirmed', value:'completed'});
});
ok('branching conflict', () => {
  const s = deriveFieldState('failed',
    [{correction_id:'c1', value:'completed', supersedes:null},
     {correction_id:'c2', value:'blocked', supersedes:null}], []);
  assert.equal(s.status, 'conflicted'); assert.equal(s.value, 'failed');
});
ok('resolution selects branch', () => {
  const s = deriveFieldState('failed',
    [{correction_id:'c1', value:'completed', supersedes:null},
     {correction_id:'c2', value:'blocked', supersedes:null}],
    [{resolution_id:'r1', selected:{kind:'correction', id:'c1'}, supersedes_resolution:null}]);
  assert.equal(s.status, 'confirmed'); assert.equal(s.value, 'completed');
});
ok('literal resolution + pending correction', () => {
  const s = deriveFieldState('failed',
    [{correction_id:'c9', value:'completed', supersedes:null}],
    [{resolution_id:'r1', selected:{value:'unknown'}, supersedes_resolution:null}]);
  assert.equal(s.value, 'unknown'); assert.equal(s.pendingBranches, 1);
});
ok('competing resolutions conflicted', () => {
  const s = deriveFieldState('failed', [],
    [{resolution_id:'r1', selected:{value:'a'}, supersedes_resolution:null},
     {resolution_id:'r2', selected:{value:'b'}, supersedes_resolution:null}]);
  assert.equal(s.status, 'conflicted');
});
console.log(`STEP2 ALL ${pass} TESTS PASS (cumulative)`);
ok('duplicate correction_id blocked', () => {
  const s = deriveFieldState('x',
    [{correction_id:'c1',value:'a',supersedes:null},{correction_id:'c1',value:'b',supersedes:null}], []);
  assert.equal(s.status,'blocked');
});
ok('orphan reference blocked', () => {
  const s = deriveFieldState('x',
    [{correction_id:'c1',value:'a',supersedes:{kind:'correction',id:'nope'}}], []);
  assert.equal(s.status,'blocked');
});
ok('cycle blocked', () => {
  const s = deriveFieldState('x',
    [{correction_id:'c1',value:'a',supersedes:{kind:'correction',id:'c2'}},
     {correction_id:'c2',value:'b',supersedes:{kind:'correction',id:'c1'}}], []);
  assert.equal(s.status,'blocked');
});
ok('order independence', () => {
  const cs = [{correction_id:'c1',value:'completed',supersedes:null},
              {correction_id:'c2',value:'blocked',supersedes:null}];
  const rs = [{resolution_id:'r1',selected:{kind:'correction',id:'c1'},supersedes_resolution:null}];
  assert.deepEqual(deriveFieldState('failed',cs,rs), deriveFieldState('failed',[...cs].reverse(),rs));
});
console.log(`STEP2-EVIDENCE ALL ${pass} TESTS PASS (cumulative)`);
import { validateAppendIntent, scanIntents, consumeIntent, repairTornTail,
  persistBlocked, persistClearance, deriveScopedFieldState, makeAppendIntent } from '../ledger-tool.mjs';
const dir3 = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-test3-'));
const L3 = path.join(dir3,'ledger.jsonl'), J3 = path.join(dir3,'recovery-journal.jsonl');
ok('intent validation recomputes id', () => {
  const payload = Buffer.from('{"x":1}\n');
  const intent = appendWithIntent({anchorFile:J3,targetFile:L3,targetName:'ledger',payload});
  assert.equal(validateAppendIntent(intent), true);
  assert.throws(() => validateAppendIntent({...intent, offset: 99}), /BLOCKED/);
  assert.equal(scanIntents(J3).length, 1);
});
ok('consumption closure + zero extra appends', () => {
  const payload = Buffer.from('{"x":1}\n');
  const intent = scanIntents(J3)[0];
  const before = fs.statSync(L3).size;
  assert.equal(consumeIntent(J3, intent, L3).alreadyConsumed, false);
  assert.equal(consumeIntent(J3, intent, L3).alreadyConsumed, true);
  assert.equal(fs.statSync(L3).size, before);
});
ok('quarantine repair torn tail', () => {
  assert.throws(() => repairTornTail({dir: dir3, fileName: 'ledger'}), /NON-OPERATIONAL/);
});
ok('blocked/clearance persistence + reuse', () => {
  assert.equal(persistBlocked(dir3, {blocked_id:'blk-1', file_id:'ledger'}).reused, false);
  assert.equal(persistBlocked(dir3, {blocked_id:'blk-1', file_id:'ledger'}).reused, true);
  assert.equal(persistClearance(dir3, {clearance_id:'clr-1', blocked_id:'blk-1'}).reused, false);
  assert.throws(() => persistClearance(dir3, {clearance_id:'clr-2', blocked_id:'nope'}), /BLOCKED/);
});
ok('cross-target/field isolation', () => {
  const records = [
    {record_kind:'correction', correction_id:'c1', target_record_id:'R1', field:'status', value:'completed', supersedes:null},
    {record_kind:'correction', correction_id:'c2', target_record_id:'R2', field:'status', value:'blocked', supersedes:null},
    {record_kind:'correction', correction_id:'c3', target_record_id:'R1', field:'category', value:'dev', supersedes:null}];
  assert.equal(deriveScopedFieldState(records,'R1','status','failed').value, 'completed');
  assert.equal(deriveScopedFieldState(records,'R2','status','failed').value, 'blocked');
  assert.equal(deriveScopedFieldState(records,'R1','category','unknown').value, 'dev');
});
console.log(`EVIDENCE-FOLLOWUP ALL ${pass} TESTS PASS (cumulative)`);
import { consumeIntentVerified, reconcileIntents, withLedgerLock, ingestPayloadText } from '../ledger-tool.mjs';
ok('consume verified requires target proof', () => {
  const payload = Buffer.from('{"y":2}\n');
  const intent = appendWithIntent({anchorFile:J3,targetFile:L3,targetName:'ledger',payload});
  assert.equal(consumeIntentVerified(J3, L3, intent).alreadyConsumed, false);
  const fake = makeAppendIntent('ledger', 99999, payload);
  assert.throws(() => consumeIntentVerified(J3, L3, fake), /NON-OPERATIONAL/);
});
ok('reconcile crash after append before closure', () => {
  const payload = Buffer.from('{"z":3}\n');
  appendWithIntent({anchorFile:J3,targetFile:L3,targetName:'ledger',payload});
  const sizeBefore = fs.statSync(L3).size;
  const res = reconcileIntents(dir3);
  assert.ok(res.some(r => r.action === 'closed-verified'));
  assert.equal(fs.statSync(L3).size, sizeBefore); // zero duplicate appends
});
ok('reconcile ambiguous fails closed', () => {
  const payload = Buffer.from('{"w":4}\n');
  const intent = makeAppendIntent('ledger', 123456, payload);
  appendRecord(J3, intent);
  assert.throws(() => reconcileIntents(dir3), /NON-OPERATIONAL/);
});
ok('lock contract blocks concurrent holder', () => {
  const release = acquireLock(dir3);
  assert.throws(() => withLedgerLock(dir3, () => {}), /lock|LOCK|held/i);
  release();
  assert.equal(withLedgerLock(dir3, () => 42), 42);
});
ok('ingestion validates number tokens', () => {
  assert.deepEqual(ingestPayloadText('{"n":0.1}'), {n:0.1});
  assert.throws(() => ingestPayloadText('{"n":1e21}'));
  assert.throws(() => ingestPayloadText('{"n":9007199254740992}'));
});
console.log(`CORRECTION ALL ${pass} TESTS PASS (cumulative)`);
import { ingestPayloadText2, appendWithIntentLocked, reconcileIntentsLocked, recoverLedgerFull } from '../ledger-tool.mjs';
const dir4 = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-test4-'));
const L4 = path.join(dir4,'ledger.jsonl'), J4 = path.join(dir4,'recovery-journal.jsonl');
ok('json-aware numeric scanning', () => {
  assert.deepEqual(ingestPayloadText2('{"id":"9007199254740992","k123":1.5e3}'), {id:'9007199254740992',k123:1500});
  assert.deepEqual(ingestPayloadText2('{"s":"a\\"12345678901234567890"}'), {s:'a"12345678901234567890'});
  assert.throws(() => ingestPayloadText2('{"n":9007199254740992}'));
  assert.throws(() => ingestPayloadText2('{"n":1e21}'));
});
ok('recoverLedgerFull reconciles pending intent', () => {
  const payload = Buffer.from('{"a":1}\n');
  appendWithIntentLocked(dir4, {anchorFile:J4,targetFile:L4,targetName:'ledger',payload});
  const size = fs.statSync(L4).size;
  const r = recoverLedgerFull(dir4);
  assert.ok(r.reconciled.some(x => x.action === 'closed-verified'));
  assert.equal(fs.statSync(L4).size, size);
});
ok('wrong target_file fails closed', () => {
  const payload = Buffer.from('{"b":2}\n');
  const intent = makeAppendIntent('journal', 0, payload); // declared journal, placed in journal anchor for ledger
  appendRecord(J4, intent);
  assert.throws(() => recoverLedgerFull(dir4), /target_file mismatch/);
});
ok('lock contention append vs recovery', () => {
  const release = acquireLock(dir4);
  assert.throws(() => appendWithIntentLocked(dir4, {anchorFile:J4,targetFile:L4,targetName:'ledger',payload:Buffer.from('{"c":3}\n')}), /lock|held/i);
  assert.throws(() => reconcileIntentsLocked(dir4), /lock|held/i);
  release();
});
console.log(`CORRECTION2 ALL ${pass} TESTS PASS (cumulative)`);
import { assertTerminated, appendRecordGuarded, consumeIntentStrict, repairTornTailGuarded, validateTypedRefs } from '../ledger-tool.mjs';
ok('unterminated tail rejected byte-unchanged', () => {
  const f = path.join(dir4, 'unterminated.jsonl');
  fs.writeFileSync(f, '{"a":1}'); // no LF
  const before = fs.readFileSync(f);
  assert.throws(() => appendRecordGuarded(f, {b:2}), /unterminated/);
  assert.deepEqual(fs.readFileSync(f), before);
});
ok('fabricated intent consumption rejected', () => {
  const payload = Buffer.from('{"a":1}\n');
  const fake = makeAppendIntent('ledger', 777777, payload);
  assert.throws(() => consumeIntentStrict(J4, L4, fake), /not persisted|mismatch|NON-OPERATIONAL/);
});
ok('torn-tail repair NON-OPERATIONAL no byte change', () => {
  const beforeL = fs.readFileSync(L4), beforeJ = fs.readFileSync(J4);
  assert.throws(() => repairTornTailGuarded(), /NON-OPERATIONAL/);
  assert.deepEqual(fs.readFileSync(L4), beforeL);
  assert.deepEqual(fs.readFileSync(J4), beforeJ);
});
ok('typed-ref allowlist + dup resolution + cycle', () => {
  assert.throws(() => validateTypedRefs([{correction_id:'c1',supersedes:{kind:'bogus',id:'x'}}], []), /BLOCKED/);
  assert.throws(() => validateTypedRefs([], [{resolution_id:'r1'},{resolution_id:'r1'}]), /duplicate/);
  assert.throws(() => validateTypedRefs([], [
    {resolution_id:'r1',supersedes_resolution:{kind:'resolution',id:'r2'}},
    {resolution_id:'r2',supersedes_resolution:{kind:'resolution',id:'r1'}}]), /cycle/);
  assert.equal(validateTypedRefs([{correction_id:'c1'}], [{resolution_id:'r1',selected:{kind:'correction',id:'c1'}}]), true);
});
console.log(`CORRECTION ALL ${pass} TESTS PASS (cumulative)`);
import { validateTypedRefs2, recoverLedgerFull as rlf } from '../ledger-tool.mjs';
ok('valid-unterminated tail public entry points unchanged', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-test5-'));
  fs.writeFileSync(path.join(d,'ledger.jsonl'), '{"a":1}'); // valid, unterminated
  fs.writeFileSync(path.join(d,'recovery-journal.jsonl'), '{"b":2}\n');
  const beforeL = fs.readFileSync(path.join(d,'ledger.jsonl'));
  const beforeJ = fs.readFileSync(path.join(d,'recovery-journal.jsonl'));
  assert.throws(() => rlf(d), /unterminated/);
  fs.writeFileSync(path.join(d,'recovery-journal.jsonl'), '{"b":2}');
  assert.throws(() => persistBlocked(d, {blocked_id:'x1'}), /unterminated/);
  fs.writeFileSync(path.join(d,'recovery-journal.jsonl'), beforeJ);
  assert.deepEqual(fs.readFileSync(path.join(d,'ledger.jsonl')), beforeL);
  assert.deepEqual(fs.readFileSync(path.join(d,'recovery-journal.jsonl')), beforeJ);
});
ok('consumeIntent wrong target path rejected', () => {
  const payload = Buffer.from('{"q":9}\n');
  const intent = appendWithIntent({anchorFile:J4,targetFile:L4,targetName:'ledger',payload});
  const wrong = path.join(dir4, 'other.jsonl');
  fs.writeFileSync(wrong, fs.readFileSync(L4)); // matching bytes, wrong file
  assert.throws(() => consumeIntent(J4, intent, wrong), /does not match/);
});
ok('validateTypedRefs2 complete', () => {
  assert.throws(() => validateTypedRefs2([], [{resolution_id:'r1', selected:'nope'}]), /BLOCKED/);
  assert.throws(() => validateTypedRefs2([], [{resolution_id:'r1', selected:{kind:'correction',id:'ghost'}}]), /dangling/);
  assert.throws(() => validateTypedRefs2([], [{resolution_id:'r1', supersedes_resolution:{kind:'resolution',id:'ghost'}}]), /dangling/);
  assert.equal(validateTypedRefs2([{correction_id:'c1'}], [{resolution_id:'r1', selected:{kind:'correction',id:'c1'}}]), true);
});
console.log(`CORRECTION5-FINAL ALL ${pass} TESTS PASS (cumulative)`);
ok('consumeIntent different-dir same basename rejected', () => {
  const payload = Buffer.from('{"r":7}\n');
  const intent = appendWithIntent({anchorFile:J4,targetFile:L4,targetName:'ledger',payload});
  const otherDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-other-'));
  const wrong = path.join(otherDir, 'ledger.jsonl');
  fs.writeFileSync(wrong, fs.readFileSync(L4));
  const jBefore = fs.readFileSync(J4);
  assert.throws(() => consumeIntent(J4, intent, wrong), /does not match/);
  assert.deepEqual(fs.readFileSync(J4), jBefore);
});
ok('public validateTypedRefs enforces rules', () => {
  assert.throws(() => validateTypedRefs([null], []), /BLOCKED/);
  assert.throws(() => validateTypedRefs([], [null]), /BLOCKED/);
  assert.throws(() => validateTypedRefs([], [{resolution_id:'r1', selected:42}]), /BLOCKED/);
  assert.throws(() => validateTypedRefs([], [{resolution_id:'r1', supersedes_resolution:{kind:'resolution',id:'ghost'}}]), /dangling/);
});
ok('unterminated appendWithIntent/persistClearance unchanged', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-test6-'));
  const L = path.join(d,'ledger.jsonl'), J = path.join(d,'recovery-journal.jsonl');
  fs.writeFileSync(L, '{"a":1}'); fs.writeFileSync(J, '{"b":2}\n');
  const bL = fs.readFileSync(L), bJ = fs.readFileSync(J);
  assert.throws(() => appendWithIntent({anchorFile:J,targetFile:L,targetName:'ledger',payload:Buffer.from('{"c":3}\n')}), /unterminated/);
  assert.deepEqual(fs.readFileSync(L), bL); assert.deepEqual(fs.readFileSync(J), bJ);
});
console.log(`CORRECTION6 ALL ${pass} TESTS PASS (cumulative)`);
ok('duplicate/numeric/missing correction ids BLOCKED', () => {
  assert.throws(() => validateTypedRefs([{correction_id:'c1'},{correction_id:'c1'}], []), /duplicate correction/);
  assert.throws(() => validateTypedRefs([{correction_id:123}], []), /BLOCKED/);
  assert.throws(() => validateTypedRefs([{}], []), /BLOCKED/);
  assert.throws(() => validateTypedRefs([], [{resolution_id:42}]), /BLOCKED/);
});
ok('persistClearance unterminated journal unchanged', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-test7-'));
  const L = path.join(d,'ledger.jsonl'), J = path.join(d,'recovery-journal.jsonl');
  fs.writeFileSync(L, '{"a":1}\n');
  persistBlocked(d, {blocked_id:'blk-9', file_id:'ledger'});
  const j = fs.readFileSync(J); fs.writeFileSync(J, j.subarray(0, j.length-1)); // strip final LF
  const bL = fs.readFileSync(L), bJ = fs.readFileSync(J);
  assert.throws(() => persistClearance(d, {clearance_id:'clr-9', blocked_id:'blk-9'}), /unterminated|BLOCKED/);
  assert.deepEqual(fs.readFileSync(L), bL); assert.deepEqual(fs.readFileSync(J), bJ);
});
ok('direct reconcileIntents unterminated unchanged', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ledger-test8-'));
  const L = path.join(d,'ledger.jsonl'), J = path.join(d,'recovery-journal.jsonl');
  const payload = Buffer.from('{"a":1}\n');
  const intent = makeAppendIntent('ledger', 0, payload);
  appendRecord(J, intent);
  fs.writeFileSync(L, '{"x":1}'); // valid unterminated target
  const bL = fs.readFileSync(L), bJ = fs.readFileSync(J);
  assert.throws(() => reconcileIntents(d, {[intent.append_intent_id]: payload}), /unterminated|NON-OPERATIONAL|ambiguous/);
  assert.deepEqual(fs.readFileSync(L), bL); assert.deepEqual(fs.readFileSync(J), bJ);
});
console.log(`CORRECTION7 ALL ${pass} TESTS PASS (cumulative)`);
