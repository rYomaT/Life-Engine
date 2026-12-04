// Test fixtures: minimal conforming implementations for each Foundation §5
// port. These are stubs for contract tests only; they are not production
// implementations and must not be used outside tests.

export const conformingPorts = {
  ApprovalStore: {
    async initialize() {},
    async readRequest() {
      return null;
    },
    async listRequests() {
      return [];
    },
    async writeRequest() {},
  },
  AttemptsLog: {
    async reservePostAttempt() {
      return {};
    },
    async recordPostOutcome() {
      return {};
    },
    async releaseNotSentAttempt() {
      return {};
    },
    async recoverReservedAttempts() {
      return {};
    },
  },
  AuditLog: {
    async appendAuditEvent() {},
    async readAuditEvents() {
      return [];
    },
    async validateAuditConsistency() {
      return { consistent: true };
    },
  },
  GitHubIssuePort: {
    async readIssue() {
      return {};
    },
    async readComments() {
      return [];
    },
    async searchCommentsByMarker() {
      return [];
    },
    async postComment() {
      return {};
    },
    async applyLabels() {
      return {};
    },
  },
  LockPort: {
    async acquire() {
      return {};
    },
    async release() {},
    async renew() {},
    async check() {
      return false;
    },
  },
  ClockPort: {
    now() {
      return "2026-12-03T12:00:00Z";
    },
  },
  DigestPort: {
    sha256Hex() {
      return "0".repeat(64);
    },
  },
};
