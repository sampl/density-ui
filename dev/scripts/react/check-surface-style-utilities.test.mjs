import assert from "node:assert/strict";
import { test } from "vitest";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

test("surface-style utility check passes for package styles", () => {
  const scriptPath = fileURLToPath(
    new URL("./check-surface-style-utilities.mjs", import.meta.url),
  );
  const result = spawnSync(process.execPath, [scriptPath], {
    encoding: "utf8",
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /surface styles use Density utilities/);
});
