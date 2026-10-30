import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "vitest";
import {
  readPublicDocumentation,
  snapshotDocumentation,
} from "../src/documentation.mjs";

test("reads, hashes, and snapshots the public Density documentation", async () => {
  const repositoryRoot = await mkdtemp(path.join(os.tmpdir(), "evals-"));
  const snapshot = path.join(repositoryRoot, "snapshot");
  await writeFile(path.join(repositoryRoot, "README.md"), "Density docs\n");
  try {
    const documentation = await readPublicDocumentation(repositoryRoot);
    await snapshotDocumentation(documentation, snapshot);

    assert.equal(documentation.length, 1);
    assert.match(documentation[0].sha256, /^[a-f0-9]{64}$/);
    assert.equal(
      await readFile(path.join(snapshot, "README.md"), "utf8"),
      "Density docs\n",
    );
  } finally {
    await rm(repositoryRoot, { recursive: true, force: true });
  }
});
