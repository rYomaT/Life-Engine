import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  REQUEST_STATUSES,
  TERMINAL_STATUSES,
  ATTEMPT_STATUSES,
  ALLOWED_TRANSITIONS,
  MAX_POST_ATTEMPTS,
  isTransitionAllowed,
  StoreError,
  DurableWriteError,
  CorruptRecordError,
  sha256Hex,
} from "../../src/domain/index.js";

const domainDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "src",
  "domain",
);

// The domain must not depend on the filesystem, the network, or the host.
// It imports only node:crypto (for the digest) and relative modules within
// the domain. This test enforces the boundary by inspecting the actual
// import specifiers of every domain module.
function importSpecifiers(source) {
  const specifiers = [];
  for (const m of source.matchAll(/from\s+["']([^"']+)["']/g)) specifiers.push(m[1]);
  for (const m of source.matchAll(/import\s+["']([^"']+)["']/g)) specifiers.push(m[1]);
  return specifiers;
}

test("domain modules import nothing from the filesystem, network, or adapters", async () => {
  const files = (await readdir(domainDir)).filter((f) => f.endsWith(".js"));
  assert.ok(files.length > 0, "domain directory has modules");
  for (const file of files) {
    const source = await readFile(path.join(domainDir, file), "utf8");
    for (const specifier of importSpecifiers(source)) {
      if (specifier.startsWith("node:")) {
        assert.equal(specifier, "node:crypto", `${file}: only node:crypto is allowed, got ${specifier}`);
      } else if (specifier.startsWith(".")) {
        assert.ok(
          specifier.startsWith("./"),
          `${file}: relative imports must stay inside the domain, got ${specifier}`,
        );
      } else {
        assert.fail(`${file}: unexpected import specifier ${specifier}`);
      }
    }
  }
});

test("state machine matches Revision 7", () => {
  assert.deepEqual([...REQUEST_STATUSES], [
    "PENDING",
    "APPROVED",
    "CONSUMED",
    "INVALIDATED",
    "EXPIRED",
    "CANCELLED",
  ]);
  assert.deepEqual([...TERMINAL_STATUSES], ["CONSUMED", "INVALIDATED", "EXPIRED", "CANCELLED"]);
  assert.ok(ATTEMPT_STATUSES.includes("reserved"));
  assert.ok(ATTEMPT_STATUSES.includes("ambiguous"));
  assert.ok(ATTEMPT_STATUSES.includes("not-sent"));
  assert.deepEqual(ALLOWED_TRANSITIONS.PENDING, ["APPROVED", "CANCELLED", "INVALIDATED", "EXPIRED"]);
  assert.deepEqual(ALLOWED_TRANSITIONS.APPROVED, ["CONSUMED", "INVALIDATED", "EXPIRED"]);
  for (const terminal of TERMINAL_STATUSES) {
    assert.deepEqual(ALLOWED_TRANSITIONS[terminal], [], `${terminal} has no outgoing transitions`);
  }
  assert.equal(Object.isFrozen(ALLOWED_TRANSITIONS), true);
  assert.equal(MAX_POST_ATTEMPTS, 2);
  assert.equal(isTransitionAllowed("PENDING", "APPROVED"), true);
  assert.equal(isTransitionAllowed("PENDING", "CONSUMED"), false);
  assert.equal(isTransitionAllowed("APPROVED", "CONSUMED"), true);
  assert.equal(isTransitionAllowed("CONSUMED", "APPROVED"), false);
  assert.equal(isTransitionAllowed("UNKNOWN", "APPROVED"), false);
});

test("error taxonomy", () => {
  const base = new StoreError("x");
  assert.equal(base instanceof Error, true);
  assert.equal(base.name, "StoreError");
  const durable = new DurableWriteError("fsync-parent-directory", "boom");
  assert.equal(durable instanceof StoreError, true);
  assert.equal(durable.name, "DurableWriteError");
  assert.equal(durable.stage, "fsync-parent-directory");
  const corrupt = new CorruptRecordError("bad");
  assert.equal(corrupt instanceof StoreError, true);
  assert.equal(corrupt.name, "CorruptRecordError");
});

test("digest is the known SHA-256", () => {
  assert.equal(
    sha256Hex(""),
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  );
  assert.equal(
    sha256Hex("abc"),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  );
});
