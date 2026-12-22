import assert from "node:assert/strict";
import { test } from "vitest";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

test("component sources use the plural tab slot prop names", () => {
  const scriptPath = fileURLToPath(
    new URL("./check-tab-slot-prop-names.mjs", import.meta.url),
  );
  const result = spawnSync(process.execPath, [scriptPath], {
    encoding: "utf8",
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(
    result.stdout,
    /component sources use childrenStart and childrenEnd/,
  );
});
