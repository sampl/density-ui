import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "vitest";
import {
  readPublicDocumentation,
  snapshotDocumentation,
} from "../src/documentation.mjs";

test("reads, hashes, and snapshots the public Density documentation", async () => {
  const repositoryRoot = await mkdtemp(
    path.join(os.tmpdir(), "density-evals-"),
  );
  const baseUi = path.join(repositoryRoot, "density-base-ui");
  const css = path.join(repositoryRoot, "density-css");
  const snapshot = path.join(repositoryRoot, "snapshot");
  await mkdir(baseUi, { recursive: true });
  await mkdir(css, { recursive: true });
  await writeFile(path.join(baseUi, "README.md"), "Base UI docs\n");
  await writeFile(path.join(css, "README.md"), "CSS docs\n");
  try {
    const documentation = await readPublicDocumentation(repositoryRoot);
    await snapshotDocumentation(documentation, snapshot);

    assert.equal(documentation.length, 2);
    assert.match(documentation[0].sha256, /^[a-f0-9]{64}$/);
    assert.equal(
      await readFile(path.join(snapshot, "density-base-ui__README.md"), "utf8"),
      "Base UI docs\n",
    );
  } finally {
    await rm(repositoryRoot, { recursive: true, force: true });
  }
});
