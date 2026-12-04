// Life Engine — Step 1 Foundation: domain state machine contract.
//
// This module defines the approval-request state machine exactly as
// specified by Approval Workflow Revision 7 (Addendum §5.3, §6, §8;
// Clarification Report §1). It is a pure contract: it contains no I/O, no
// filesystem access, and no host-specific API. The state machine is the
// domain's invariant; the application layer enforces it and the filesystem
// adapter persists it.
//
// Source: Revision 7 (Addendum Rev 7, Clarification Rev 7, Consolidated
// Rev 7), Gress FINAL DESIGN REVIEW: PASS, 2026-12-03.

export const REQUEST_STATUSES = Object.freeze([
  "PENDING",
  "APPROVED",
  "CONSUMED",
  "INVALIDATED",
  "EXPIRED",
  "CANCELLED",
]);

export const TERMINAL_STATUSES = Object.freeze([
  "CONSUMED",
  "INVALIDATED",
  "EXPIRED",
  "CANCELLED",
]);

export const ATTEMPT_STATUSES = Object.freeze([
  "reserved",
  "success-confirmed",
  "success-unconfirmed",
  "failed-transient",
  "failed-permanent",
  "ambiguous",
  "not-sent",
]);

// Allowed state transitions (Revision 7). Terminal states have no outgoing
// transitions. MAX_POST_ATTEMPTS is the global retry limit (C19): at most
// two POST attempts total per approval request, across all Worker resumptions.
export const ALLOWED_TRANSITIONS = Object.freeze({
  PENDING: Object.freeze(["APPROVED", "CANCELLED", "INVALIDATED", "EXPIRED"]),
  APPROVED: Object.freeze(["CONSUMED", "INVALIDATED", "EXPIRED"]),
  CONSUMED: Object.freeze([]),
  INVALIDATED: Object.freeze([]),
  EXPIRED: Object.freeze([]),
  CANCELLED: Object.freeze([]),
});

export const MAX_POST_ATTEMPTS = 2;

export function isTransitionAllowed(from, to) {
  const allowed = ALLOWED_TRANSITIONS[from];
  if (!allowed) return false;
  return allowed.includes(to);
}
