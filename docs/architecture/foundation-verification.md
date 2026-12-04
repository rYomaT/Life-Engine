# Step 1 Foundation — Verification

This document records the verification of the Step 1 Foundation
implementation (branch `implementation/step-1-foundation`). It is the
Commit 3 (Foundation Verification) record: what was implemented, what was
tested, what the runtime evidence is, and what remains limited or
unresolved.

## Implementation (three commits)

- **Commit 1 — Foundation Boundary** (`27651c9c`): Domain / Application /
  Adapter separation; filesystem isolation; dependency boundaries; the
  seven Foundation §5 port interfaces + conformance checker; focused
  boundary and unit tests.
- **Commit 2 — Runtime Contract** (`3ea0c9c6`): Verified Runtime Helper API
  interfaces; Hooks / Worker integration contracts at the Foundation
  boundary; focused contract tests. Only behavior supported by actual
  host-runtime evidence.
- **Commit 3 — Foundation Verification** (this commit): Remaining
  Foundation verification tests; architecture verification;
  dependency-boundary verification; runtime compatibility evidence; this
  documentation. No new implementation.

The baseline is `9114566db` ("docs: define approval workflow implementation
foundation"). No existing commit was amended, rewritten, reset, or deleted.
No merge into `main` was performed.

## What Step 1 does NOT contain

- The Step 2 Approval Store (the store implementation lives on
  `implementation/step-2-approval-store`, read-only for this task).
- The §18 Issue-level lock (Step 3, separate authorization).
- Any hook creation, enablement, or Worker dispatch.
- Any GitHub Issue, comment, label, form, or repository-setting change.
- Any deployment or installation into the live environment.

The Step 2 branch is untouched (HEAD `c1f2fa569b3ce6df9bb43507e423eeed3ac2feac`).
`gh-issues-watch` remains disabled.

## Tests

Command (Node.js 20+, no dependencies):

```text
npm test
```

The suite runs with `node --test` and discovers `tests/unit/*.test.js`.

### Results (recorded from the actual run)

Command: `npm test` (Node.js v24.22.1), run in the working clone after
Commit 3 was written, before the push.

- tests 15, pass 15, fail 0, cancelled 0, skipped 0, duration_ms ~480.
- All 15 test names (each ✔):
  1. module layout matches Foundation §3 (Step 1 scope)
  2. dependency direction: a module imports only from its own layer or a lower layer
  3. domain modules import nothing from the filesystem, network, or adapters
  4. state machine matches Revision 7
  5. error taxonomy
  6. digest is the known SHA-256
  7. all seven Foundation §5 ports are defined
  8. port method surfaces
  9. conformance checker accepts conforming and rejects non-conforming implementations
  10. hook result validation accepts verified shapes and rejects bad ones
  11. dry-run check matches the poller's check
  12. hook definition validation accepts the verified definition and rejects bad ones
  13. wake event and payload validation
  14. approval-card fail-closed rule: only an explicit approval allows a POST
  15. integration contracts cover the Foundation §4 rules and the A5 qualifications

No test was reported as passing unless it was actually executed. A
successful Node.js test does not prove compatibility with the live Hooks +
Worker runtime; the runtime compatibility evidence is in the table below.

### Coverage

- **Domain boundary** (`tests/unit/domain-boundary.test.js`): the domain
  imports nothing from the filesystem, network, or adapters (verified by
  inspecting the actual import specifiers); the state machine matches
  Revision 7; the error taxonomy; the digest is the known SHA-256.
- **Ports** (`tests/unit/ports.test.js`): all seven Foundation §5 ports are
  defined with their method surfaces; the conformance checker accepts
  conforming implementations and rejects non-conforming ones.
- **Runtime contract** (`tests/unit/runtime-contract.test.js`): hook result
  and hook definition validation; the dry-run check; wake event and payload
  validation; the approval-card fail-closed rule; the integration contracts.
- **Architecture** (`tests/unit/architecture.test.js`): the module layout
  matches Foundation §3 (Step 1 scope); the dependency direction is
  enforced (a module imports only from its own layer or a lower layer).

## Runtime compatibility evidence

The runtime contracts in Commit 2 are grounded in actual host-runtime
evidence (read-only inspection, 2026-12-03). A successful Node.js test
does **not** prove compatibility with the live Hooks + Worker runtime; the
evidence below is what the contracts rest on.

| Fact | Evidence (source) |
|---|---|
| Hook script contract: exactly one terminal decision, `silent()` or `wake()`, emitting `HATCH_HOOK_RESULT` on stdout, then `exit 0` | `~/hooks/runtime/hatch_hook_runtime.sh` (read in full) |
| Payload must be compact JSON, validated by `jq -ce '.'`; an invalid payload aborts the emit | `hatch_hook_runtime.sh` |
| `hook_state_set` is skipped on dry runs; otherwise temp file + `mv -f` (atomic rename, no fsync) | `hatch_hook_runtime.sh` |
| Required env: `HATCH_HOOK_STATE_DIR`, `HATCH_HOOK_ID`; `HATCH_HOOK_DRY_RUN` 1/0; `HATCH_HOOK_INVOCATION_ID` optional | `hatch_hook_runtime.sh` |
| In dry-run mode the runtime intercepts `wake()` so no agent is launched; the existing poller skips its own state writes (`GH_WATCH_DRY_RUN=1`) | `gh-issues-watch.sh` header + `GH_WATCH_DRY_RUN` guard |
| Hook definition fields and limits (id pattern, poll 5–604800, timeout 1–600; new hook starts disabled) | `~/hooks/definitions/gh-issues-watch.json` + hooks tool schemas |
| Wake payload shape `{"events": [{event_key, type, issue_number, title, url, comment_ids, worker_id, generation}]}` | `gh-issues-watch.sh` (`add_wake_event` + final `PAYLOAD` construction) |
| Worker dispatch verified end-to-end (Issue #6 -> wake ~16 s -> comment 7347918750 via an approval card) | Step 1 execution, 2026-12-02 |
| No standing GitHub write grant; every GitHub write needs a fresh per-call approval card | `permissions.list_active` (3 entries, no GitHub grant) |
| Approval outcomes inspectable inline (tool result) and via `permissions.history` (durable audit trail, not a reusable grant) | `permissions.history` (includes "Allowed once", "Allowed for this task", "Timed out") |
| Card expiry varies by approval type (exec "Allowed once" 10 min; "Allowed for this task" 24 h; GitHub connector writes show no expiry) — no universal 30-minute timeout | `permissions.history`; A5 qualification (c) |
| GitHub connector operations (46 tools; `issue_read` methods; `add_issue_comment`; `issue_write` labels path) | Live `list-tools` catalog, 2026-12-03 |
| Detector runs without secrets or connector credentials (runtime-enforced) | Hooks tool documentation |
| Filesystem APIs work on btrfs (`open`, `mkdir`, `readFile`, `readdir`, `rename`, `stat`, `handle.sync()`) | btrfs exercise (real ApprovalStore run, 2026-12-03) |
| Node.js v24.22.1 available in the agent/hook execution environment | `node --version`, 2026-12-03 |

## Limitations and unresolved issues

- **Hook recovery after VM replacement has not been observed.** The
  runtime manages recovery for saved jobs, subagents, crons, artifacts,
  and resumable agent work, and hook definitions + state are persistent
  files, but the actual recovery of a hook after a VM replacement was not
  witnessed. (U-C, carried forward.)
- **Missing `HATCH_HOOK_RESULT` handling is unverified.** What the runtime
  does when a hook script exits without emitting a result is not
  documented in the sources read and was not observed. The poller's
  `main()`-failure path is caught and converted to silent, but a failure
  in the final `wake`/`silent` call itself is outside that guard. (U-A,
  carried forward.)
- **Whether a hook's Worker has the `permissions.*` tools is unknown.**
  Minor: the Worker does not need it (the inline tool result is the
  outcome signal; the history is the main agent's audit trail). (U-B.)
- **Actual crash survival through a real power loss / OS crash was not
  tested.** The fsync/rename/dir-fsync calls returned successfully on
  btrfs and the files were verified on disk; survival through a real crash
  is a property of the evidence, not a scope exclusion.
- **The CLI runtime adapter is not finalized.** Per A2 qualification (b),
  the CLI invocation approach is compared with direct library invocation
  in Step 4 before selecting the implementation. Step 1 defines the
  runtime contracts; it does not select the adapter.
- **The CI workflow is not configured on this branch.** The workflow file
  (`.github/workflows/foundation-tests.yml`, Node 22 on ubuntu-latest) was
  prepared but could **not** be pushed: the push failed with HTTP 403
  "Resource not accessible by integration" when creating the git tree,
  because the Muse GitHub App does not have the Workflows permission
  required to create files under `.github/workflows/` via the API. The file
  is preserved locally as a pending artifact (outside the repository) for
  a later step. Adding it needs either the Workflows permission granted to
  the app (a GitHub App settings change) or adding the file via the GitHub
  web UI. The local `npm test` run (15/15) is the evidence; no CI run
  exists for this branch.
- **The package.json name differs from the Step 2 branch.** Step 1 uses
  `life-engine-foundation`; the Step 2 branch uses
  `life-engine-approval-store`. Reconciliation is a Step 2 integration
  item, not done here.
- **Import-graph cycle detection is not implemented.** The layer rule
  (a module imports only from its own layer or a lower layer) precludes
  cross-layer cycles; within-layer cycles are not checked by a test.
- **The step-2 document's "test suite not yet executed" statement is
  outdated.** It is a Step 2 documentation item (to be corrected when the
  Step 2 branch is updated), not a Step 1 item.

## Dependency direction (enforced by test)

Layer 0 (domain) <- Layer 1 (application) <- Layer 2 (adapters). A module
may import only from its own layer or a lower layer, never from a higher
layer. `node:` imports are the host runtime, not a layer. Enforced by
`tests/unit/architecture.test.js` (dependency-direction test) and by
`tests/unit/domain-boundary.test.js` (domain import check).
