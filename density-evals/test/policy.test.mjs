import assert from "node:assert/strict";
import { test } from "vitest";
import { inspectSourcePolicy } from "../src/policy.mjs";

test("reports external UI imports and custom styles", () => {
  const violations = inspectSourcePolicy([
    { path: "src/App.tsx", content: "import Card from 'other-ui';\n<style />" },
  ]);
  assert.deepEqual(
    violations.map((violation) => violation.gate),
    ["no_external_ui_library", "no_ad_hoc_ui_css"],
  );
});
