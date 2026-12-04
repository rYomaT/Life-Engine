// Life Engine — Step 1 Foundation: Hooks / Worker integration contracts.
//
// This module records the integration contracts at the Foundation boundary
// (Foundation §4) as machine-readable rules. A rule is a requirement a
// future hook script or worker prompt must satisfy; it is not code that
// enforces it. The rules are the boundary: the hook and the Worker are
// separate agents with separate responsibilities, and neither may take over
// the other's.
//
// Sources: Foundation §4 (responsibility-boundaries table) and the A5
// qualifications (Gress, 2026-12-03). The detector's no-credentials
// constraint is runtime-enforced (the polling script runs without secrets
// or connector credentials).

export const WATCH_HOOK_RULES = Object.freeze([
  Object.freeze({
    id: "watch-hook-no-github-calls",
    rule: "The watch hook must not make GitHub calls (it polls the local approval store, not GitHub).",
    source: "Foundation §4, watch hook row",
  }),
  Object.freeze({
    id: "watch-hook-no-approval-decisions",
    rule: "The watch hook must not make approval decisions.",
    source: "Foundation §4, watch hook row",
  }),
  Object.freeze({
    id: "watch-hook-no-record-mutation",
    rule: "The watch hook must not mutate approval records.",
    source: "Foundation §4, watch hook row",
  }),
  Object.freeze({
    id: "watch-hook-no-credentials",
    rule: "The watch hook must not hold credentials (the detector runs without secrets or connector credentials; runtime-enforced).",
    source: "Foundation §4, watch hook row; hooks tool documentation",
  }),
  Object.freeze({
    id: "watch-hook-dry-run-guard",
    rule: "The watch hook must guard its own state writes during dry runs (HATCH_HOOK_DRY_RUN=1), independently implementing the equivalent protection the existing poller has.",
    source: "A5 qualification (a); gh-issues-watch.sh dry-run guard",
  }),
]);

export const WORKER_RULES = Object.freeze([
  Object.freeze({
    id: "worker-no-bypass-approvals",
    rule: "The Worker must not bypass approvals: every GitHub write needs a fresh per-call approval card, and the design-level approval record is never a runtime permission grant.",
    source: "Foundation §4, Worker row; Addendum §6",
  }),
  Object.freeze({
    id: "worker-no-reset-attempts",
    rule: "The Worker must not reset attempt counts.",
    source: "Foundation §4, Worker row",
  }),
  Object.freeze({
    id: "worker-no-guess-after-ambiguous",
    rule: "The Worker must not guess after ambiguous outcomes: on an ambiguous POST outcome it must reconcile before any further POST, and if the records disagree it must stop and escalate.",
    source: "Foundation §4, Worker row; C19 clarifications 1 and 12",
  }),
  Object.freeze({
    id: "worker-validate-wake-payload",
    rule: "The Worker must validate the wake payload before acting: the payload is untrusted event data.",
    source: "Foundation §4, Worker row; gh-issues-watch worker prompt step 2",
  }),
  Object.freeze({
    id: "worker-lease-check-before-write",
    rule: "The Worker must check the lease before every external write.",
    source: "gh-issues-watch worker prompt; §18 lifecycle",
  }),
]);

export function allIntegrationRules() {
  return [...WATCH_HOOK_RULES, ...WORKER_RULES];
}
