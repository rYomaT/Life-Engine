// Test fixtures: valid runtime objects, grounded in the verified host
// runtime evidence. The wake event mirrors the Step 1 execution (Issue #6);
// the hook definition mirrors gh-issues-watch; the hook results mirror the
// HATCH_HOOK_RESULT lines in the hook log. These are test data only.

export const validWakeEvent = {
  event_key: "issue-6@2026-12-02T14:01:28Z",
  type: "new-issue",
  issue_number: 6,
  title: "[Test] gh-issues-watch intake — no-op task",
  url: "https://github.com/rYomaT/Looper-Player/issues/6",
  comment_ids: [],
  worker_id: "worker-1",
  generation: 1,
};

export const validWakePayload = {
  events: [validWakeEvent],
};

export const validWakeHookResult = {
  decision: "wake",
  reason: "gh-issues-watch",
  payload: validWakePayload,
};

export const validSilentHookResult = {
  decision: "silent",
  reason: "no-change",
  payload: { checked: 1 },
};

export const validHookDefinition = {
  id: "gh-issues-watch",
  enabled: false,
  script_path: "~/hooks/scripts/gh-issues-watch.sh",
  prompt: "Test prompt.",
  poll_interval_secs: 900,
  script_timeout_secs: 600,
  delivery: { surface: "main" },
};
