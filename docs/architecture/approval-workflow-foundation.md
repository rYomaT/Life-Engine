# Approval Workflow Implementation Foundation

**Status:** PROPOSED architecture baseline — Step 1  
**Date:** 2026-12-03  
**Normative design:** Approval Workflow Addendum Revision 7 + Clarification Report Revision 7  
**Implementation repository:** `rYomaT/Life-Engine`  
**Operational target:** `rYomaT/Looper-Player` (GitHub Issues/comments only; do not conflate with this repository)

## 1. Purpose and boundary

This document establishes the repository-level architecture and responsibility boundaries for implementing the Revision 7 approval workflow. It is a foundation decision, not an operational activation.

The first increments are offline repository scaffolding, deterministic core logic, and tests. The following remain outside this step:

- Creating or enabling `dora-approval-watch`.
- Enabling or modifying `gh-issues-watch` (it must remain disabled).
- Dispatching a Worker or performing live GitHub Issue/comment/label writes.
- Installing or changing the GitHub Issue Form.
- Implementing the §18 lock before the exact separately accepted §18 specification is located and reconciled.
- Running the GitHub preapproval runtime test (U1 remains deferred).

## 2. Architecture principles

1. **Revision 7 is normative.** Schemas, state transitions, validation, attempt accounting, recovery, failure handling, and safety gates must be derived from the approved Revision 7 package. Do not invent behavior to fill gaps.
2. **Pure core, replaceable edges.** Domain rules and workflow decisions must be testable without the live runtime, GitHub, hooks, or network.
3. **Hooks detect; Workers decide and execute.** The watcher is a thin wake-up mechanism. It must not post comments, mutate approval records, or hold GitHub credentials.
4. **Durable state is authoritative.** Request records, attempt accounting, and audit transitions must be reconciled on every resume. A failed durable write is an unconfirmed outcome; recovery reads the actual durable state. Disagreement fails closed and escalates.
5. **Two independent approval gates.** Payload approval is recorded in the local approval record; the runtime's per-call approval card is still required at the consequential GitHub write. One does not replace the other.
6. **No silent activation.** Building and testing offline components is separate from installing/enabling hooks, dispatching Workers, or operating against live Issues.

## 3. Proposed repository layout

The layout is intentionally modular. Exact filenames may be adjusted during implementation without changing the responsibility boundaries.

```text
.
├── README.md
├── docs/
│   └── architecture/
│       └── approval-workflow-foundation.md
├── src/
│   ├── domain/
│   │   ├── models/             # Request, attempt, audit event, contract types
│   │   ├── state-machine/      # Allowed transitions and invariants
│   │   ├── validation/          # Deterministic payload/record validation
│   │   └── fingerprints/        # Canonicalization and digest inputs
│   ├── application/
│   │   ├── prepare-approval/    # Build and bind the exact approval payload
│   │   ├── resume-request/      # Ordered recovery and resumption use case
│   │   ├── reconcile-post/      # Request-ID marker reconciliation
│   │   └── ports/               # Store, lock, GitHub, clock, digest interfaces
│   └── adapters/
│       ├── filesystem/          # Durable local record and audit persistence
│       ├── github/               # Read/reconcile and comment-post adapter
│       └── runtime/              # Host-specific approval-card/tool integration
├── hooks/
│   └── dora-approval-watch/      # Future thin poll-and-wake adapter; not installed
├── workers/
│   └── approval-worker/          # Future Worker instructions/entry point
└── tests/
    ├── unit/
    ├── integration/
    ├── fault-injection/
    └── fixtures/
```

The tree above is a proposed logical layout, not a claim that these files or runtime components already exist.

## 4. Responsibility boundaries

| Component | Owns | Must not own |
| --- | --- | --- |
| Domain core | Schemas, canonicalization rules, state machine, transition invariants, deterministic validation | Filesystem, network, runtime APIs, live GitHub calls |
| Application use cases | Orchestration order, preconditions, fail-closed decisions, reconciliation policy | Low-level filesystem durability or host-specific APIs |
| Filesystem adapter | Durable request/attempt/audit persistence and recovery reads | Deciding whether a POST is safe |
| GitHub adapter | Issue/comment reads, request-ID marker search, comment POST through the approved tool path | Approval policy or local state transitions |
| Runtime adapter | Runtime tool invocation and per-call approval-card boundary | Treating the design-level record as a runtime permission grant |
| Approval Worker | Re-read, validate, reconcile, and execute one approved request under the specified rules | Bypassing approvals, resetting attempt counts, guessing after ambiguous outcomes |
| Approval Watch hook (future) | Poll the selected local store and wake a Worker for eligible work | GitHub calls, approval decisions, record mutation, credentials |
| Tests | Prove pure rules and failure/recovery behavior offline | Mutating live Issues or enabling runtime components |

## 5. Key interfaces to define in later steps

Step 1 defines ownership only. These interfaces are placeholders for subsequent increments:

- `ApprovalStore`: read/write request records and enumerate eligible pending requests.
- `AttemptsLog`: reserve, release only with authoritative evidence, and read durable attempt history.
- `AuditLog`: append and validate transition sequence.
- `GitHubIssuePort`: fetch Issue state, fetch comments, locate the request-ID marker, and post the approved comment.
- `LockPort`: serialize cooperating Workers. **Do not implement until the exact accepted §18 specification is available.**
- `ClockPort` and `DigestPort`: deterministic time and SHA-256 behavior for tests and production adapters.

No interface signature or lock algorithm is finalized here; those belong to the corresponding detailed implementation steps and source specifications.

## 6. Confirmed project choices and deferred items

- Implementation source repository: `rYomaT/Life-Engine`.
- Operational Issue/comment target: `rYomaT/Looper-Player`.
- Approval watcher interval selected and owner-confirmed: 300 seconds.
- Pending approval store selected and owner-confirmed: `~/hooks/state/dora-approval/`.
- U1 (GitHub preapproval runtime test): deferred; do not run without a separate decision.
- U4 (terminal-label ownership/readiness-label removal): deferred.
- U5 (exact `dora:ready` application path): deferred.
- U6 (stuck-approval reporting channel): deferred.
- U7 (endpoint-specific evidence for rejection-before-application): deferred. Until established, 5xx and 429 remain ambiguous by default.

## 7. Mandatory invariants carried forward

- Maximum of two POST attempts total per approval request, across all Worker resumptions.
- A POST attempt is durably reserved before the POST is sent.
- A timeout or missing UI response alone is not proof that a POST did not proceed.
- A failed state-change write is unconfirmed; on recovery, inspect the actual durable state and reconcile the request record, attempts log, audit sequence, and GitHub comments.
- If recovered records disagree, stop and escalate; never guess or create another POST opportunity.
- R8 and R12 duplicate-post residual risks remain; the design is not at-most-once or exactly-once.
- R13 TOCTOU risk remains: post-lock revalidation and a final material-change check immediately before POST reduce risk but cannot eliminate external concurrent edits.

## 8. Step 1 completion criteria

- [x] Implementation and operational repositories are explicitly distinguished.
- [x] Repository-level module boundaries are defined.
- [x] Hook, Worker, domain, persistence, GitHub, and runtime responsibilities are separated.
- [x] Deferred decisions and missing §18 source are visible rather than inferred.
- [ ] Gress/Dora review this foundation and resolve any architecture-level correction before Step 2.
- [ ] Confirm the actual Hooks + Worker host runtime/helper API before implementing deployment adapters.

## 9. Next step

**Step 2 — Approval Store:** translate the Revision 7 request, attempts, and audit schemas plus the durable write/recovery protocol into pure interfaces, storage format, and offline tests. The §18 lock remains excluded until its exact accepted specification is located.
