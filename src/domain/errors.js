// Life Engine — Step 1 Foundation: domain error taxonomy.
//
// The error types the domain, application, and adapters use. A failed
// durable write is an unconfirmed outcome (C19 clarification 12): it does
// not establish that the old state survived. Callers must re-read and
// validate the actual recovered durable state; they must never treat a
// failed write as a success or as proof that nothing changed.

export class StoreError extends Error {
  constructor(message) {
    super(message);
    this.name = "StoreError";
  }
}

export class DurableWriteError extends StoreError {
  constructor(stage, message) {
    super(message ?? `Durable write failed at stage: ${stage}`);
    this.name = "DurableWriteError";
    this.stage = stage;
  }
}

export class CorruptRecordError extends StoreError {
  constructor(message) {
    super(message ?? "Stored record is corrupt or fails validation.");
    this.name = "CorruptRecordError";
  }
}
