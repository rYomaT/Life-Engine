# Phase 2A Minimal Operational Ledger

Design baseline: Plan v0.3 + Technical Clarification Addendum v1.8 (Gress ACCEPTED 2026-12-05).
Implementation authorized by Ryoma 2026-12-05 (local only).

- `ledger-tool.mjs` — dependency-free Node: RFC 8785 JCS canonicalization with
  exact-decimal + post-conversion numeric validation, payload SHA-256,
  manual-recovery-only locking (never automatic stale-lock reclamation),
  append-only framed writes with fsync, quarantine-aware two-pass scan,
  ingestion count derivation with separate dimensions.
- `tests/run.mjs` — deterministic tests: `node tests/run.mjs`.
- Runtime files (created on use): `ledger.jsonl`, `recovery-journal.jsonl`,
  `ledger.lock/`.

Principles: one append-intent = one append operation; fail-closed
NON-OPERATIONAL on unprovable state; USD $0 additional cost.
fsync power-loss durability is UNTESTED.

Not authorized: GitHub push/PR/merge, Hooks/Workers production changes,
deployment, production/external writes, spending.
