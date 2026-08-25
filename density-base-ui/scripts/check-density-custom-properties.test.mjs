import assert from "node:assert/strict";
import { test } from "vitest";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

test("Density custom-property check passes for package source", () => {
  const scriptPath = fileURLToPath(
    new URL("./check-density-custom-properties.mjs", import.meta.url),
  );
  const result = spawnSync(process.execPath, [scriptPath], {
    encoding: "utf8",
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /only Density custom properties/);
});
