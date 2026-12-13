import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const ci = await readFile(new URL("../.github/workflows/dev-containers.yml", import.meta.url), "utf8");
const publish = await readFile(new URL("../.github/workflows/publish-dev-containers.yml", import.meta.url), "utf8");

test("all external CI actions are pinned to immutable commit SHAs", () => {
  for (const source of [ci, publish]) {
    for (const match of source.matchAll(/^\s*- uses:\s+([^\s]+)/gm)) {
      const ref = match[1];
      if (ref.startsWith("./")) continue;
      assert.match(ref, /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+@[0-9a-f]{40}$/, `mutable or invalid action ref: ${ref}`);
    }
  }
});

test("OIDC write permission is scoped to the publishing job", () => {
  const topLevel = publish.match(/^permissions:\n((?:  [^\n]*\n)+)/m)?.[1] ?? "";
  assert.doesNotMatch(topLevel, /id-token:\s*write/);
  const permissionKeys = topLevel.trim().split("\\n").map((line) => line.trim().split(":")[0]);
  assert.equal(new Set(permissionKeys).size, permissionKeys.length, "duplicate top-level permissions");
  assert.match(publish, /^  main:\n(?:.*\n)*?    permissions:\n(?:      [^\n]*\n)*      id-token: write\n/m);
});

test("required action refs match verified upstream release tags", () => {
  assert.ok(ci.includes("actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803"));
  assert.ok(ci.includes("actions/setup-node@a0853c24544627f65ddf259abe73b1d18a591444"));
  assert.ok(ci.includes("actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9"));
});
