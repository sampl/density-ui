import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "vitest";
import { renderGallery } from "../src/gallery.mjs";

test("renders records nested inside timestamped run groups", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "density-evals-"));
  const artifactDirectory = path.join(
    directory,
    "20260827T211916Z",
    "crm-customer-wizard",
  );
  const output = path.join(directory, "gallery.html");
  await mkdir(artifactDirectory, { recursive: true });
  await writeFile(
    path.join(artifactDirectory, "result.json"),
    JSON.stringify({
      promptId: "crm-customer-wizard",
      context: "full_public_consumer_tools",
      review: { verdict: "needs_work" },
      gates: [],
      artifacts: { directory: artifactDirectory, screenshot: null },
      timestamps: { startedAt: "2026-08-27T21:19:16.000Z" },
    }),
  );
  try {
    await renderGallery(directory, output);
    assert.match(await readFile(output, "utf8"), /1 result record/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
