// Life Engine — Step 1 Foundation: GitHub adapter contract.
//
// The GitHub adapter implements the GitHubIssuePort
// (see src/application/ports.js). It owns Issue reads, marker search, and
// the comment POST via the approved connector path; it must not own
// approval policy.
//
// Contract it must satisfy:
// - Reads use the read tools (issue_read methods get/get_comments/get_labels,
//   list_issues, get_file_contents, list_commits). No approval is needed
//   for reads.
// - The POST uses add_issue_comment via call-tool, which presents a
//   per-call approval card. There is no standing GitHub write grant
//   (permissions.list_active shows none); every write needs a fresh card.
// - Label application uses issue_write(method=update, labels=[...]) and is
//   likewise a write needing a fresh approval.
// - A denied or timed-out approval is "no POST": the adapter must report
//   the failure to the caller; it must never retry on its own or treat a
//   timeout as a success.
// - The adapter must not read or decide the design-level approval record;
//   that is the application layer's responsibility.
//
// The implementation is Step 4+ (the Worker / GitHub adapter). Step 1
// defines the boundary it must satisfy.

export const GITHUB_PORTS = Object.freeze(["GitHubIssuePort"]);
