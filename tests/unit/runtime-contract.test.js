import test from "node:test";
import assert from "node:assert/strict";
import {
  isDryRun,
  validateHookResult,
  validateHookDefinition,
} from "../../src/adapters/runtime/hook-runtime.js";
import {
  validateWakeEvent,
  validateWakePayload,
} from "../../src/adapters/runtime/worker-dispatch.js";
import { isPostAllowed, APPROVAL_CARD_RULES } from "../../src/adapters/runtime/approval-card.js";
import {
  WATCH_HOOK_RULES,
  WORKER_RULES,
  allIntegrationRules,
} from "../../src/adapters/runtime/integration-contracts.js";
import {
  validWakeEvent,
  validWakePayload,
  validWakeHookResult,
  validSilentHookResult,
  validHookDefinition,
} from "../fixtures/runtime.js";

test("hook result validation accepts verified shapes and rejects bad ones", () => {
  assert.equal(validateHookResult(validWakeHookResult), true);
  assert.equal(validateHookResult(validSilentHookResult), true);
  assert.equal(validateHookResult({ decision: "silent", reason: "no-change" }), true);
  assert.equal(
    validateHookResult({ decision: "wake", reason: "x", payload: { a: 1 }, disable_after_run: true }),
    true,
  );
  assert.throws(() => validateHookResult({ reason: "x" }), /decision must be/);
  assert.throws(
    () => validateHookResult({ decision: "launch", reason: "x" }),
    /decision must be/,
  );
  assert.throws(() => validateHookResult({ decision: "silent", reason: "" }), /reason must be/);
  assert.throws(
    () => validateHookResult({ decision: "silent", reason: "x", payload: () => {} }),
    /payload must be JSON-serializable/,
  );
  assert.throws(
    () => validateHookResult({ decision: "silent", reason: "x", disable_after_run: "yes" }),
    /disable_after_run must be a boolean/,
  );
});

test("dry-run check matches the poller's check", () => {
  assert.equal(isDryRun({ HATCH_HOOK_DRY_RUN: "1" }), true);
  assert.equal(isDryRun({ HATCH_HOOK_DRY_RUN: "0" }), false);
  assert.equal(isDryRun({}), false);
  assert.equal(isDryRun(null), false);
});

test("hook definition validation accepts the verified definition and rejects bad ones", () => {
  assert.equal(validateHookDefinition(validHookDefinition), true);
  assert.equal(validateHookDefinition({ ...validHookDefinition, poll_interval_secs: 300 }), true);
  assert.throws(
    () => validateHookDefinition({ ...validHookDefinition, id: "Bad_ID" }),
    /id must match/,
  );
  assert.throws(
    () => validateHookDefinition({ ...validHookDefinition, id: "a".repeat(65) }),
    /id must match/,
  );
  assert.throws(
    () => validateHookDefinition({ ...validHookDefinition, script_path: "" }),
    /script_path must be/,
  );
  assert.throws(
    () => validateHookDefinition({ ...validHookDefinition, poll_interval_secs: 4 }),
    /poll_interval_secs must be/,
  );
  assert.throws(
    () => validateHookDefinition({ ...validHookDefinition, poll_interval_secs: 604801 }),
    /poll_interval_secs must be/,
  );
  assert.throws(
    () => validateHookDefinition({ ...validHookDefinition, script_timeout_secs: 0 }),
    /script_timeout_secs must be/,
  );
  assert.throws(
    () => validateHookDefinition({ ...validHookDefinition, script_timeout_secs: 601 }),
    /script_timeout_secs must be/,
  );
});

test("wake event and payload validation", () => {
  assert.equal(validateWakeEvent(validWakeEvent), true);
  assert.equal(validateWakePayload(validWakePayload), true);
  assert.throws(() => validateWakeEvent({ ...validWakeEvent, event_key: "" }), /event_key must be/);
  assert.throws(
    () => validateWakeEvent({ ...validWakeEvent, type: "updated" }),
    /type must be/,
  );
  assert.throws(
    () => validateWakeEvent({ ...validWakeEvent, issue_number: 0 }),
    /issue_number must be/,
  );
  assert.throws(
    () => validateWakeEvent({ ...validWakeEvent, url: "http://example.com/x" }),
    /url must be/,
  );
  assert.throws(
    () => validateWakeEvent({ ...validWakeEvent, comment_ids: ["1"] }),
    /comment_ids must be/,
  );
  assert.throws(
    () => validateWakeEvent({ ...validWakeEvent, generation: -1 }),
    /generation must be/,
  );
  assert.throws(() => validateWakePayload({ events: [] }), /non-empty array/);
  assert.throws(
    () => validateWakePayload({ events: [{ ...validWakeEvent, type: "bad" }] }),
    /type must be/,
  );
});

test("approval-card fail-closed rule: only an explicit approval allows a POST", () => {
  assert.equal(isPostAllowed("approved"), true);
  assert.equal(isPostAllowed("denied"), false);
  assert.equal(isPostAllowed("timed-out"), false);
  assert.equal(isPostAllowed("unknown"), false);
  assert.equal(isPostAllowed(""), false);
  assert.equal(isPostAllowed(null), false);
  assert.ok(
    APPROVAL_CARD_RULES.some((r) => r.includes("universal 30-minute timeout")),
    "the no-universal-timeout rule is recorded",
  );
  assert.ok(
    APPROVAL_CARD_RULES.some((r) => r.includes("no POST")),
    "the denial-or-timeout-is-no-POST rule is recorded",
  );
});

test("integration contracts cover the Foundation §4 rules and the A5 qualifications", () => {
  const watchIds = WATCH_HOOK_RULES.map((r) => r.id);
  assert.ok(watchIds.includes("watch-hook-no-github-calls"));
  assert.ok(watchIds.includes("watch-hook-no-approval-decisions"));
  assert.ok(watchIds.includes("watch-hook-no-record-mutation"));
  assert.ok(watchIds.includes("watch-hook-no-credentials"));
  assert.ok(watchIds.includes("watch-hook-dry-run-guard"));
  const workerIds = WORKER_RULES.map((r) => r.id);
  assert.ok(workerIds.includes("worker-no-bypass-approvals"));
  assert.ok(workerIds.includes("worker-no-reset-attempts"));
  assert.ok(workerIds.includes("worker-no-guess-after-ambiguous"));
  assert.ok(workerIds.includes("worker-validate-wake-payload"));
  assert.ok(workerIds.includes("worker-lease-check-before-write"));
  for (const rule of allIntegrationRules()) {
    assert.ok(typeof rule.id === "string" && rule.id.length > 0);
    assert.ok(typeof rule.rule === "string" && rule.rule.length > 0);
    assert.ok(typeof rule.source === "string" && rule.source.length > 0);
  }
  assert.equal(allIntegrationRules().length, WATCH_HOOK_RULES.length + WORKER_RULES.length);
});
