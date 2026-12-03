# Life Engine

A personal AI operating system connecting life, work, learning, creativity, and knowledge.

This repository is the implementation workspace for the Life Engine project.

## Approval workflow core

The Revision 7 approval workflow's offline persistence core is implemented as a dependency-free Node.js ES module.

- Runtime requirement: Node.js 20 or newer.
- Tests: `npm test`.
- Store implementation: `src/approval-store.js`.
- The store is not deployed to Dora's Hooks + Worker host.
- The caller must hold the accepted §18 Issue-level lock around read/modify/write operations. §18 locking is intentionally not implemented here.
- This repository code does not enable hooks, dispatch Workers, or make GitHub Issue/comment writes.
- The approval record is a durable record of consent, not a runtime permission grant; the runtime's per-call approval card remains independently required.
