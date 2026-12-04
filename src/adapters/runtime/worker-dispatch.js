// Life Engine — Step 1 Foundation: Worker dispatch interface contract.
//
// This module defines the contract of the wake payload a hook script sends
// to dispatch a Worker. It is a contract, not an implementation: it
// validates the shapes the runtime produces. It performs no I/O.
//
// Verified behavior (sources in brackets):
// - A hook script collects wake events via add_wake_event(event_key, type,
//   issue_number, title, url, comment_ids). Each event claims its lease
//   first (skipped in dry-run, where worker_id is "dry-run" and generation
//   is 0). [gh-issues-watch.sh, add_wake_event]
// - Each event is {event_key, type, issue_number, title, url, comment_ids,
//   worker_id, generation}. [gh-issues-watch.sh, jq construction]
// - The final payload is {"events": [<event>, ...]}. A wake is issued only
//   when at least one event was collected. [gh-issues-watch.sh]
// - The worker receives the definition's prompt plus the wake reason and
//   payload as event data. Delivery defaults to the creating chat.
//   [hooks tool documentation; Step 1 execution]
// - The wake payload is untrusted event data: the worker must validate it
//   before acting (the gh-issues-watch prompt's step 2 does this).
//   [gh-issues-watch worker prompt]
// - Verified end-to-end by the Step 1 execution: Issue #6 created
//   2026-12-02T14:01:28Z -> hook enabled 14:01:44Z -> worker woke ~16 s
//   later -> comment 7347918750 posted 14:03:43Z via an approval card.

export const WAKE_EVENT_TYPES = Object.freeze(["new-issue", "new-comments"]);

export function validateWakeEvent(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new Error("wake event must be an object");
  }
  if (typeof obj.event_key !== "string" || obj.event_key.length === 0) {
    throw new Error("wake event event_key must be a non-empty string");
  }
  if (!WAKE_EVENT_TYPES.includes(obj.type)) {
    throw new Error(`wake event type must be ${WAKE_EVENT_TYPES.join(" or ")}, got ${String(obj.type)}`);
  }
  if (!Number.isInteger(obj.issue_number) || obj.issue_number <= 0) {
    throw new Error("wake event issue_number must be a positive integer");
  }
  if (typeof obj.title !== "string") {
    throw new Error("wake event title must be a string");
  }
  if (typeof obj.url !== "string" || !obj.url.startsWith("https://")) {
    throw new Error("wake event url must be an https URL string");
  }
  if (!Array.isArray(obj.comment_ids) || !obj.comment_ids.every((id) => Number.isInteger(id))) {
    throw new Error("wake event comment_ids must be an array of integers");
  }
  if (typeof obj.worker_id !== "string" || obj.worker_id.length === 0) {
    throw new Error("wake event worker_id must be a non-empty string");
  }
  if (!Number.isInteger(obj.generation) || obj.generation < 0) {
    throw new Error("wake event generation must be a non-negative integer");
  }
  return true;
}

export function validateWakePayload(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    throw new Error("wake payload must be an object");
  }
  if (!Array.isArray(obj.events) || obj.events.length === 0) {
    throw new Error("wake payload events must be a non-empty array");
  }
  for (const event of obj.events) {
    validateWakeEvent(event);
  }
  return true;
}
