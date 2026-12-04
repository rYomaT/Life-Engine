// Life Engine — Step 1 Foundation: application public surface.
//
// The application layer owns orchestration: the order of operations, the
// preconditions, and the fail-closed decisions. It depends on the domain and
// on the ports (src/application/ports.js). It must not own low-level
// filesystem durability or host-specific APIs.
//
// Use cases (orchestration; implemented in Step 2 by the application
// service using the ports):
// - createPendingRequest: create a PENDING request; rejects a second active
//   PENDING/APPROVED request for the same Issue.
// - transitionRequest: move a request along ALLOWED_TRANSITIONS; appends an
//   audit event; a failed write is unconfirmed (C19 clarification 12).
// - reservePostAttempt / recordPostOutcome / releaseNotSentAttempt /
//   recoverReservedAttempts: attempt accounting via the AttemptsLog port;
//   at most two POST attempts total per approval request (C19).
//
// The application service is implemented in Step 2. Step 1 defines the
// ports it uses and the boundaries it must respect.

export { PORTS, assertPortConforms } from "./ports.js";
