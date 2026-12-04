// Life Engine — Step 1 Foundation: runtime adapter contract (marker).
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
// The verified runtime contracts (the hook runtime helper API, the Worker
// dispatch interface, the approval-card interface, and the Hooks/Worker
// integration contracts) are defined in Step 1, Commit 2
// (src/adapters/runtime/hook-runtime.js, worker-dispatch.js,
// approval-card.js, integration-contracts.js). This module is the marker
// that records the adapter's boundary; Commit 2 re-exports those contracts
// from here.

export const RUNTIME_PORTS = Object.freeze([]);
