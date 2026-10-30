import assert from "node:assert/strict";
import { test } from "vitest";
import { parsePrompt, validateResultRecord } from "../src/contracts.mjs";

test("parses a versioned evaluation prompt", () => {
  const prompt = parsePrompt(
    "---\nid: sample\ntrack: development\nversion: v1\n---\n\nBuild a thing.",
  );
  assert.equal(prompt.id, "sample");
});

test("rejects an incomplete result record", () => {
  assert.throws(() => validateResultRecord({}), /Result record missing/);
});
