// Life Engine — Step 1 Foundation: hook runtime helper API contract.
//
// This module defines the contract of the actual Hooks host runtime helper
// (~/hooks/runtime/hatch_hook_runtime.sh, read in full, 3,247 bytes) and of
// a hook definition (~/hooks/definitions/gh-issues-watch.json). It is a
// contract, not an implementation: it validates the shapes the runtime
// produces and consumes. It performs no I/O and calls no runtime.
//
// Verified behavior (sources in brackets):
// - A hook script must end with exactly one terminal decision, silent() or
//   wake(), which emits HATCH_HOOK_RESULT:{decision, reason, [payload],
//   [disable_after_run]} on stdout, then exits 0. [hatch_hook_runtime.sh]
// - The payload must be compact JSON, validated by `jq -ce '.'`; an
//   invalid payload aborts the emit. [hatch_hook_runtime.sh]
// - disable_after_run() sets a flag included as disable_after_run: true.
//   [hatch_hook_runtime.sh]
// - log(message, [fields]) emits HATCH_HOOK_LOG:<json> to stderr; fields
//   must be a JSON object. [hatch_hook_runtime.sh]
// - hook_state_get() reads ${HATCH_HOOK_STATE_DIR}/${HATCH_HOOK_ID}.json
//   and prints {} if missing, unreadable, or corrupt. [hatch_hook_runtime.sh]
// - hook_state_set(value) validates the value is a JSON object, is SKIPPED
//   on dry runs (HATCH_HOOK_DRY_RUN=1 -> return 0, no write), and otherwise
//   writes to a temp file then `mv -f` (atomic rename, NO fsync).
//   [hatch_hook_runtime.sh]
// - Required environment: HATCH_HOOK_STATE_DIR, HATCH_HOOK_ID;
//   HATCH_HOOK_DRY_RUN is 1 or 0; HATCH_HOOK_INVOCATION_ID is optional and
//   defaults to the PID. [hatch_hook_runtime.sh]
// - In dry-run mode the runtime intercepts wake() so no agent is launched,
//   and a script must skip its own state writes (the existing poller does:
//   GH_WATCH_DRY_RUN=1 when HATCH_HOOK_DRY_RUN=1). [gh-issues-watch.sh]
// - Hook definition fields and limits (poll_interval_secs 5-604800,
//   script_timeout_secs 1-600, id pattern) come from the hooks tool schemas
//   and the gh-issues-watch definition. A new hook starts disabled; a
//   dry_run must be inspected before enable.
//
// Limitations (NOT verified; do not implement as if known):
// - The runtime's handling of a missing HATCH_HOOK_RESULT (e.g., the emit
//   itself fails) is not documented in the sources read and was not
//   observed.
// - Hook recovery after a VM replacement has not been observed.

export const HOOK_RESULT_DECISIONS = Object.freeze(["silent", "wake"]);

export const HOOK_ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,63}$/;

export const HOOK_POLL_INTERVAL_RANGE = Object.freeze({ min: 5, max: 604800 });

export const HOOK_SCRIPT_TIMEOUT_RANGE = Object.freeze({ min: 1, max: 600 });

export const REQUIRED_HOOK_ENV = Object.freeze(["HATCH_HOOK_STATE_DIR", "HATCH_HOOK_ID"]);

export const DRY_RUN_ENV = "HATCH_HOOK_DRY_RUN";

// The dry-run check the existing poller uses: HATCH_HOOK_DRY_RUN is "1".
// `env` is an object (the caller passes process.env); it is a parameter so
// the check is testable without the host environment.
export function isDryRun(env) {
  return env != null && env[DRY_RUN_ENV] === "1";
}

function isJsonSerializable(value) {
  if (value === undefined) return false;
  if (typeof value === "function" || typeof value === "symbol" || typeof value === "bigint") {
    return false;
  }
  try {
    JSON.stringify(value);
    return true;
  } catch {
    return false;
  }
}

export function validateHookResult(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new Error("HATCH_HOOK_RESULT must be an object");
  }
  if (!HOOK_RESULT_DECISIONS.includes(obj.decision)) {
    throw new Error(`HATCH_HOOK_RESULT.decision must be "silent" or "wake", got ${String(obj.decision)}`);
  }
  if (typeof obj.reason !== "string" || obj.reason.length === 0) {
    throw new Error("HATCH_HOOK_RESULT.reason must be a non-empty string");
  }
  if ("payload" in obj && !isJsonSerializable(obj.payload)) {
    throw new Error("HATCH_HOOK_RESULT.payload must be JSON-serializable");
  }
  if ("disable_after_run" in obj && typeof obj.disable_after_run !== "boolean") {
    throw new Error("HATCH_HOOK_RESULT.disable_after_run must be a boolean");
  }
  return true;
}

export function validateHookDefinition(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new Error("hook definition must be an object");
  }
  if (typeof obj.id !== "string" || !HOOK_ID_PATTERN.test(obj.id)) {
    throw new Error(`hook definition id must match ${HOOK_ID_PATTERN}, got ${String(obj.id)}`);
  }
  if (typeof obj.enabled !== "boolean") {
    throw new Error("hook definition enabled must be a boolean");
  }
  if (typeof obj.script_path !== "string" || obj.script_path.length === 0) {
    throw new Error("hook definition script_path must be a non-empty string");
  }
  if (typeof obj.prompt !== "string" || obj.prompt.length === 0) {
    throw new Error("hook definition prompt must be a non-empty string");
  }
  if ("poll_interval_secs" in obj) {
    if (
      typeof obj.poll_interval_secs !== "number" ||
      obj.poll_interval_secs < HOOK_POLL_INTERVAL_RANGE.min ||
      obj.poll_interval_secs > HOOK_POLL_INTERVAL_RANGE.max
    ) {
      throw new Error(
        `hook definition poll_interval_secs must be ${HOOK_POLL_INTERVAL_RANGE.min}-${HOOK_POLL_INTERVAL_RANGE.max}`,
      );
    }
  }
  if ("script_timeout_secs" in obj) {
    if (
      typeof obj.script_timeout_secs !== "number" ||
      obj.script_timeout_secs < HOOK_SCRIPT_TIMEOUT_RANGE.min ||
      obj.script_timeout_secs > HOOK_SCRIPT_TIMEOUT_RANGE.max
    ) {
      throw new Error(
        `hook definition script_timeout_secs must be ${HOOK_SCRIPT_TIMEOUT_RANGE.min}-${HOOK_SCRIPT_TIMEOUT_RANGE.max}`,
      );
    }
  }
  if ("delivery" in obj) {
    if (!obj.delivery || typeof obj.delivery !== "object" || Array.isArray(obj.delivery)) {
      throw new Error("hook definition delivery must be an object");
    }
    if ("surface" in obj.delivery && typeof obj.delivery.surface !== "string") {
      throw new Error("hook definition delivery.surface must be a string");
    }
  }
  return true;
}
