// Life Engine — Step 1 Foundation: port interface definitions.
//
// Foundation §5 lists the interfaces to define (ownership only, no
// signatures finalized). This module fixes the method surface of each port
// and the contract each method must satisfy. A port is an interface, not an
// implementation: the domain and application depend on ports; the adapters
// implement them. Nothing in this module performs I/O.
//
// Port ownership (Foundation §4):
// - ApprovalStore / AttemptsLog / AuditLog: implemented by the filesystem
//   adapter. The filesystem adapter owns durable persistence; it must not
//   decide POST safety.
// - GitHubIssuePort: implemented by the GitHub adapter. It owns reads,
//   marker search, and the POST via the approved path; it must not own
//   approval policy.
// - LockPort: the §18 Issue-level lock (Step 3). Defined here; NOT
//   implemented in Step 1. Its exact semantics come from the accepted §18
//   specification (plan rev.7, Gress PASS 2026-12-02).
// - ClockPort / DigestPort: deterministic time and hashing, so the domain
//   can be tested without the host clock or crypto. The domain provides the
//   default DigestPort (sha256Hex); the default ClockPort is
//   () => new Date().toISOString().
//
// Application use cases (createPendingRequest, transitionRequest) are
// orchestration, not ports: they are implemented by the application service
// using these ports (Step 2). Their responsibilities are documented in
// src/application/index.js.
//
// Method lists are the contract: an implementation must provide every
// listed method as a function. assertPortConforms checks that.

export const PORTS = Object.freeze({
  ApprovalStore: Object.freeze({
    description:
      "Durable approval-record persistence (filesystem adapter). Owns the record-write protocol (tmp + fsync + rename + parent-directory fsync, Revision 7 §5.6/C19) and the file modes. Must not decide POST safety.",
    methods: Object.freeze(["initialize", "readRequest", "listRequests", "writeRequest"]),
  }),
  AttemptsLog: Object.freeze({
    description:
      "Attempt accounting (filesystem adapter). Owns the global two-attempt limit (C19) and the released-reservation invariant (post_attempts equals the count of attempts whose status is not 'not-sent').",
    methods: Object.freeze([
      "reservePostAttempt",
      "recordPostOutcome",
      "releaseNotSentAttempt",
      "recoverReservedAttempts",
    ]),
  }),
  AuditLog: Object.freeze({
    description:
      "Append-only audit chain (filesystem adapter). Every state change appends an event; the chain must start at PENDING, follow ALLOWED_TRANSITIONS, and end at the stored status. Orphan events fail closed.",
    methods: Object.freeze(["appendAuditEvent", "readAuditEvents", "validateAuditConsistency"]),
  }),
  GitHubIssuePort: Object.freeze({
    description:
      "GitHub Issue operations (GitHub adapter). Reads and the POST go through the connector with a per-call approval card. Must not own approval policy. Mapping: readIssue -> issue_read(get); readComments -> issue_read(get_comments); searchCommentsByMarker -> issue_read(get_comments) + marker filter; postComment -> add_issue_comment; applyLabels -> issue_write(update, labels).",
    methods: Object.freeze([
      "readIssue",
      "readComments",
      "searchCommentsByMarker",
      "postComment",
      "applyLabels",
    ]),
  }),
  LockPort: Object.freeze({
    description:
      "§18 Issue-level lock (Step 3). Defined here; NOT implemented in Step 1. Serializes cooperating Workers per Issue; its exact semantics come from the accepted §18 specification (plan rev.7).",
    methods: Object.freeze(["acquire", "release", "renew", "check"]),
  }),
  ClockPort: Object.freeze({
    description:
      "Deterministic time. Default implementation: () => new Date().toISOString(). The domain uses the clock only through this port so tests can fix time.",
    methods: Object.freeze(["now"]),
  }),
  DigestPort: Object.freeze({
    description:
      "Deterministic hashing. Default implementation: the domain's sha256Hex. Binds a request to its exact payload (payload_sha256) and to a contract fingerprint.",
    methods: Object.freeze(["sha256Hex"]),
  }),
});

export function assertPortConforms(portName, impl) {
  const port = PORTS[portName];
  if (!port) throw new Error(`Unknown port: ${portName}`);
  if (!impl || typeof impl !== "object") {
    throw new Error(`${portName}: implementation must be an object`);
  }
  for (const method of port.methods) {
    if (typeof impl[method] !== "function") {
      throw new Error(`${portName}: missing or non-function method: ${method}`);
    }
  }
  return true;
}
