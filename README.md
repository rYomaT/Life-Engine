Life Engine

A personal AI operating system connecting life, work, learning, creativity, and knowledge.

This repository is the implementation workspace for the Life Engine project.

## Step 1 Foundation

The foundation defines the domain / application / adapter boundaries, the
interfaces, and the contracts for the approval workflow (see
docs/architecture/approval-workflow-foundation.md). It does not implement the
Approval Store (Step 2) or the §18 lock (Step 3).

Layout:

- `src/domain/` — pure core: state machine, errors, digests. No filesystem,
  network, or host APIs.
- `src/application/` — orchestration contracts: the seven Foundation §5 ports
  and the conformance checker.
- `src/adapters/filesystem/` — the filesystem adapter contract (durable
  persistence; implemented in Step 2).
- `src/adapters/github/` — the GitHub adapter contract (connector operations;
  implemented in Step 4+).
- `src/adapters/runtime/` — the verified runtime contracts: hook helper API,
  Worker dispatch, approval-card interface, integration contracts.
- `tests/` — focused foundation tests (unit + fixtures).

Verification record: `docs/architecture/foundation-verification.md`.

Run the tests: `npm test` (Node.js 20+, no dependencies).
