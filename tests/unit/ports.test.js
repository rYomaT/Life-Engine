import test from "node:test";
import assert from "node:assert/strict";
import { PORTS, assertPortConforms } from "../../src/application/ports.js";
import { conformingPorts } from "../fixtures/conforming-ports.js";

test("all seven Foundation §5 ports are defined", () => {
  const names = Object.keys(PORTS);
  assert.deepEqual(
    [...names].sort(),
    [
      "ApprovalStore",
      "AttemptsLog",
      "AuditLog",
      "ClockPort",
      "DigestPort",
      "GitHubIssuePort",
      "LockPort",
    ].sort(),
  );
  for (const name of names) {
    assert.ok(PORTS[name].methods.length > 0, `${name} has methods`);
    assert.ok(
      typeof PORTS[name].description === "string" && PORTS[name].description.length > 0,
      `${name} has a description`,
    );
  }
});

test("port method surfaces", () => {
  assert.deepEqual([...PORTS.ApprovalStore.methods], [
    "initialize",
    "readRequest",
    "listRequests",
    "writeRequest",
  ]);
  assert.deepEqual([...PORTS.AttemptsLog.methods], [
    "reservePostAttempt",
    "recordPostOutcome",
    "releaseNotSentAttempt",
    "recoverReservedAttempts",
  ]);
  assert.deepEqual([...PORTS.AuditLog.methods], [
    "appendAuditEvent",
    "readAuditEvents",
    "validateAuditConsistency",
  ]);
  assert.deepEqual([...PORTS.GitHubIssuePort.methods], [
    "readIssue",
    "readComments",
    "searchCommentsByMarker",
    "postComment",
    "applyLabels",
  ]);
  assert.deepEqual([...PORTS.LockPort.methods], ["acquire", "release", "renew", "check"]);
  assert.deepEqual([...PORTS.ClockPort.methods], ["now"]);
  assert.deepEqual([...PORTS.DigestPort.methods], ["sha256Hex"]);
});

test("conformance checker accepts conforming and rejects non-conforming implementations", () => {
  for (const name of Object.keys(PORTS)) {
    assert.equal(assertPortConforms(name, conformingPorts[name]), true);
  }
  assert.throws(
    () => assertPortConforms("ApprovalStore", { initialize() {}, readRequest() {} }),
    /missing or non-function method/,
  );
  assert.throws(
    () => assertPortConforms("DigestPort", { sha256Hex: "not-a-function" }),
    /missing or non-function method/,
  );
  assert.throws(() => assertPortConforms("NoSuchPort", {}), /Unknown port/);
  assert.throws(() => assertPortConforms("ApprovalStore", null), /must be an object/);
});
