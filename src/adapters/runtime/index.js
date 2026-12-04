// Life Engine — Step 1 Foundation: runtime adapter contract.
//
// The runtime adapter is the Worker's tool layer: the agent invokes tools
// (exec for Node.js / shell, the GitHub connector for Issue operations),
// and each consequential call presents a per-call approval card. It is not
// a code module that owns policy. The design-level approval record is a
// durable record of human consent; it is never a runtime permission grant.
//
// The runtime adapter implements no port from src/application/ports.js: the
// ports are the interfaces the repo's code implements, and the runtime is
// the host that invokes them. That is why RUNTIME_PORTS is empty.
//
// This module re-exports the verified runtime contracts defined in Commit 2:
// the hook runtime helper API (hook-runtime.js), the Worker dispatch
// interface (worker-dispatch.js), the approval-card interface
// (approval-card.js), and the Hooks/Worker integration contracts
// (integration-contracts.js).

export const RUNTIME_PORTS = Object.freeze([]);

export {
  HOOK_RESULT_DECISIONS,
  HOOK_ID_PATTERN,
  HOOK_POLL_INTERVAL_RANGE,
  HOOK_SCRIPT_TIMEOUT_RANGE,
  REQUIRED_HOOK_ENV,
  DRY_RUN_ENV,
  isDryRun,
  validateHookResult,
  validateHookDefinition,
} from "./hook-runtime.js";
export {
  WAKE_EVENT_TYPES,
  validateWakeEvent,
  validateWakePayload,
} from "./worker-dispatch.js";
export { APPROVAL_OUTCOMES, APPROVAL_CARD_RULES, isPostAllowed } from "./approval-card.js";
export { WATCH_HOOK_RULES, WORKER_RULES, allIntegrationRules } from "./integration-contracts.js";
