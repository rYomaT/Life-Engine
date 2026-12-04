import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const srcDir = path.join(repoRoot, "src");

async function listJsFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listJsFiles(full)));
    else if (entry.name.endsWith(".js")) out.push(full);
  }
  return out;
}

function importSpecifiers(source) {
  const specifiers = [];
  for (const m of source.matchAll(/from\s+["']([^"']+)["']/g)) specifiers.push(m[1]);
  for (const m of source.matchAll(/import\s+["']([^"']+)["']/g)) specifiers.push(m[1]);
  return specifiers;
}

// Dependency direction (Foundation §2, §3, §4). Layer 0 is the lowest.
// A module may import only from its own layer or a lower layer, never from
// a higher layer. node: imports are the host runtime, not a layer.
function layerOf(file) {
  const rel = path.relative(srcDir, file);
  if (rel.startsWith("domain")) return 0;
  if (rel.startsWith("application")) return 1;
  if (rel.startsWith("adapters")) return 2;
  return -1;
}

test("module layout matches Foundation §3 (Step 1 scope)", async () => {
  const expected = [
    "package.json",
    "src/domain/state-machine.js",
    "src/domain/errors.js",
    "src/domain/digests.js",
    "src/domain/index.js",
    "src/application/ports.js",
    "src/application/index.js",
    "src/adapters/filesystem/index.js",
    "src/adapters/github/index.js",
    "src/adapters/runtime/index.js",
    "src/adapters/runtime/hook-runtime.js",
    "src/adapters/runtime/worker-dispatch.js",
    "src/adapters/runtime/approval-card.js",
    "src/adapters/runtime/integration-contracts.js",
    "docs/architecture/approval-workflow-foundation.md",
  ];
  for (const rel of expected) {
    const st = await stat(path.join(repoRoot, rel));
    assert.ok(st.isFile(), `${rel} exists`);
  }
  // The foundation document is the accepted design; Step 1 does not modify it.
  const foundation = await readFile(
    path.join(repoRoot, "docs/architecture/approval-workflow-foundation.md"),
    "utf8",
  );
  assert.ok(
    foundation.includes("PROPOSED architecture baseline"),
    "foundation doc is the accepted baseline",
  );
});

test("dependency direction: a module imports only from its own layer or a lower layer", async () => {
  const files = await listJsFiles(srcDir);
  assert.ok(files.length > 0, "src has modules");
  for (const file of files) {
    const fromLayer = layerOf(file);
    assert.ok(fromLayer >= 0, `${file} is in a known layer`);
    const source = await readFile(file, "utf8");
    for (const specifier of importSpecifiers(source)) {
      if (specifier.startsWith("node:")) continue;
      assert.ok(
        specifier.startsWith("."),
        `${file}: imports must be relative or node:, got ${specifier}`,
      );
      const target = path.resolve(path.dirname(file), specifier);
      if (!target.startsWith(srcDir)) continue;
      const toLayer = layerOf(target);
      assert.ok(toLayer >= 0, `${file}: import target ${specifier} is in a known layer`);
      assert.ok(
        toLayer <= fromLayer,
        `${path.relative(repoRoot, file)} (layer ${fromLayer}) must not import from a higher layer: ${specifier} (layer ${toLayer})`,
      );
    }
  }
});
