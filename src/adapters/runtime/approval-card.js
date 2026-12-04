// Life Engine — Step 1 Foundation: approval-card interface contract.
//
// This module defines the contract of the per-call approval card a Worker
// encounters when it invokes a consequential tool. It is a contract, not an
// implementation: it encodes the fail-closed rule the Worker must follow.
// It performs no I/O.
//
// Verified behavior (sources in brackets):
// - Every GitHub write requires a fresh per-call approval card. There is no
//   standing GitHub write grant: permissions.list_active shows exactly
//   three entries (Google Drive Delete: ask; Notion allows; network
//   google.com allow) and no GitHub grant. [permissions.list_active]
// - The outcome is visible inline: the agent sees the tool result.
//   Approved -> the call proceeds. Denied or timed out -> the call fails.
//   [Step 1 worker execution; permissions.history]
// - permissions.history is a durable, queryable audit trail (requested_at,
//   decided_at, card expiry, decision, original parameters, requesting
//   chat). It is a record, NOT a reusable grant. [permissions.history]
// - Card expiry varies by approval type: exec approvals marked "Allowed
//   once" expire after 10 minutes; one "Allowed for this task" entry
//   expires after 24 hours; the two GitHub connector write approvals
//   observed show no expiry value. Do NOT claim a universal 30-minute
//   timeout. [permissions.history; A5 qualification (c)]
// - Fail-closed rule: any denial or timeout must be treated as "no POST".
//   The Worker must reconcile (re-read the Issue, the request record, the
//   attempts log, and the audit sequence) before any further POST, and must
//   never retry on its own or treat a timeout as a success.
//   [Addendum §6; C19; A5 qualification (c)]
// - The design-level approval record is a durable record of human consent.
//   It is never a runtime permission grant. [Addendum §5, §6]

export const APPROVAL_OUTCOMES = Object.freeze(["approved", "denied", "timed-out", "unknown"]);

export const APPROVAL_CARD_RULES = Object.freeze([
  "Every GitHub write requires a fresh per-call approval card; there is no standing GitHub write grant.",
  "The inline tool result is the outcome signal: approved proceeds, denied or timed out fails.",
  "permissions.history is a durable audit trail, not a reusable grant.",
  "Card expiry varies by approval type; do not claim a universal 30-minute timeout.",
  "Any denial or timeout must be treated as no POST (fail closed); reconcile before any further POST.",
  "The design-level approval record is a durable record of human consent, never a runtime permission grant.",
]);

// Fail-closed: only an explicit approval allows a POST. Every other
// outcome (denied, timed out, unknown, or anything else) is "no POST".
export function isPostAllowed(outcome) {
  return outcome === "approved";
}
