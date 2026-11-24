import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "vitest";

const source = (file) =>
  readFile(new URL(`../../${file}`, import.meta.url), "utf8");

test("Core CSS excludes themes while the convenience entrypoint composes both", async () => {
  const [core, themes, all] = await Promise.all([
    source("src/core/styles/index.css"),
    source("src/theme/themes.css"),
    source("src/all.css"),
  ]);
  assert.doesNotMatch(core, /@import[^;]*themes\//);
  assert.match(core, /modern-normalize/);
  assert.equal((themes.match(/@import/g) ?? []).length, 16);
  assert.match(all, /@import "\.\/core\/styles\/index\.css"/);
  assert.match(all, /@import "\.\/theme\/themes\.css"/);
});
