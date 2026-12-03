# Approval Store — Step 2 Implementation

**Status:** Implemented in the Step 2 branch; local runtime execution and host deployment are not yet verified.  
**Normative source:** Approval Workflow Addendum Revision 7 and Clarification Report Revision 7.  
**Implementation date:** 2026-12-03.

## Scope

This increment implements the durable approval-record persistence core in the Life Engine repository. It does not implement the §18 lock, Hook, Worker deployment, GitHub adapter, Issue Form, or live Issue/comment operations.

## Repository implementation

- `src/approval-store.js` — dependency-free Node.js ES module.
- `tests/approval-store.test.js` — Node built-in test suite (11 tests authored).
- `package.json` — Node.js 20+ and `npm test`.
- `.github/workflows/approval-store-tests.yml` — branch/PR CI workflow definition.
- `README.md` — core runtime and safety boundary.

Node.js was selected as a repository-level implementation language because the repository had no existing runtime or package stack. This does **not** establish that Dora's Hooks + Worker host runs Node.js. The module remains an offline core until the actual host runtime and adapter API are confirmed.

## Implemented behavior

1. **Request schema validation**
   - Exact repository/action restrictions for v1.0.
   - Request ID and creation timestamp consistency.
   - Exact UTF-8 payload SHA-256 and request-ID marker.
   - Approval binding, Ryoma approver, timestamp order, and 24-hour TTL.
   - Allowed status values and attempt accounting invariant.

2. **Durable request writes**
   - Write `<request_id>.json.tmp`.
   - fsync the temporary file.
   - Rename to `<request_id>.json`.
   - fsync the containing directory.
   - A failure at any stage raises an unconfirmed-write error. Callers must stop and recover by reading the actual durable state.

3. **Audit log**
   - Initializes `events.jsonl` durably before appending.
   - Appends one JSON event per line and fsyncs the file.
   - Validates event shape, transition chain, final state agreement, and orphan events.
   - Does not rewrite or truncate the log.

4. **Crash-safe attempt accounting**
   - Persists a `reserved` entry and increments the global count before any caller may send a POST.
   - Enforces a maximum of two counted attempts.
   - Preserves all attempt entries.
   - Only permits a `reserved` → `not-sent` release with positive authoritative evidence from a runtime tool result or pre-send validation failure.
   - Converts unresolved reservations found on resumption to consumed `ambiguous` outcomes.

5. **Lifecycle**
   - Enforces the Revision 7 state transition graph.
   - Writes the request record before appending the matching audit event.
   - If the audit append fails after a state write, recovery detects the mismatch and fails closed.

## Important implementation mapping

Revision 7 defines attempt entries semantically (attempt time, status/outcome, and evidence) but does not prescribe the JSON property names for those nested entries. This implementation uses `at`, `status`, and `evidence`. This is an explicit implementation mapping, not a claim that those nested key names are normative in Revision 7.

## Safety boundaries and limitations

- The caller must hold the accepted §18 Issue-level lock around read/modify/write sequences. This module deliberately does not provide a lock or lease.
- Read/modify/write methods are not safe for concurrent callers without that external lock.
- The store is not installed at `~/hooks/state/dora-approval/` on Dora's host and has not been deployed.
- Node.js availability and directory-fsync behavior on the target host remain unverified.
- The design-level approval record does not replace the runtime's per-call approval card.
- No GitHub Issue/comment writes, hook activation, Worker dispatch, or Issue Form changes are performed by this module.
- Secret detection/redaction remains a required upstream Worker responsibility; the store must never be given credential-bearing payloads.
- The two-POST cap, reconciliation and audit rules do not provide at-most-once or exactly-once physical comment delivery. R8/R12 duplicate-post residual risk and R13 TOCTOU risk remain.

## Verification status

- Source, package, tests, README, and CI workflow have been committed to the Step 2 branch.
- GitHub readback of the implementation files succeeded.
- The Node.js test suite has **not yet been executed** in this environment. The repository CI workflow was added, but GitHub reported no workflow run/status at the time of this report. Do not claim test pass until a run is observed.
- Before deployment, run `npm test` under Node.js 20+ and verify the target host's filesystem semantics. Then integrate through a host-specific adapter only after runtime confirmation and §18 lock implementation.

## Next

Review the Step 2 code and schema mapping, run the 11 offline tests, and confirm the target host runtime. Do not implement or activate §18, Hooks, Workers, or operational GitHub writes as part of this increment.
