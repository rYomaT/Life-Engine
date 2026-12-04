// Life Engine — Step 1 Foundation: domain public surface.
//
// The domain is the pure core. It owns schemas, the state machine,
// validation rules, digests, and error types. It must not own filesystem
// access, network access, or host-specific APIs. It imports nothing from
// the application or adapter layers (enforced by
// tests/unit/domain-boundary.test.js).

export {
  REQUEST_STATUSES,
  TERMINAL_STATUSES,
  ATTEMPT_STATUSES,
  ALLOWED_TRANSITIONS,
  MAX_POST_ATTEMPTS,
  isTransitionAllowed,
} from "./state-machine.js";
export { StoreError, DurableWriteError, CorruptRecordError } from "./errors.js";
export { sha256Hex } from "./digests.js";
