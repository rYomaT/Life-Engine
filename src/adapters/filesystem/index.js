// Life Engine — Step 1 Foundation: filesystem adapter contract.
//
// The filesystem adapter implements the ApprovalStore, AttemptsLog, and
// AuditLog ports (see src/application/ports.js). It owns durable
// persistence and nothing else.
//
// Contract it must satisfy (Revision 7 §5.6, C19 clarifications 10-12):
// - Record writes are atomic: write <request_id>.json.tmp, fsync the file,
//   rename to <request_id>.json, fsync the parent directory. A write is
//   successful only after the parent-directory fsync returns successfully;
//   any failure is an unconfirmed outcome (DurableWriteError with the
//   failing stage).
// - The audit log is pre-created during initialization with a parent-
//   directory fsync (C19 clarification 10).
// - Request files are created with mode 0o600; the audit log is created
//   with mode 0o600 (A3: open(auditPath, "wx", 0o600)).
// - The audit chain is append-only; the chain must start at PENDING,
//   follow ALLOWED_TRANSITIONS, and end at the stored status.
// - The adapter must not decide POST safety, must not own approval policy,
//   and must not call the network or the GitHub connector.
//
// The implementation is Step 2 (the ApprovalStore). Step 1 defines the
// boundary it must satisfy.

export const FILESYSTEM_PORTS = Object.freeze(["ApprovalStore", "AttemptsLog", "AuditLog"]);
