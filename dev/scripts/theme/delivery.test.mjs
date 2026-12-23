import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "vitest";

const source = (file) =>
  readFile(new URL(`../../../${file}`, import.meta.url), "utf8");

test("Core CSS includes the reset and keeps theme definitions separate", async () => {
  const [core, themes] = await Promise.all([
    source("src/core/styles/index.css"),
    source("src/theme/themes.css"),
  ]);
  assert.doesNotMatch(core, /@import[^;]*themes\//);
  assert.match(core, /modern-normalize/);
  assert.equal((themes.match(/@import/g) ?? []).length, 20);
});
