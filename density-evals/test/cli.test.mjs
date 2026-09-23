import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "vitest";
import {
  createRunDirectory,
  parseOptions,
  prepareRunDirectory,
  resolveArtifactDirectory,
  resolveDemoDirectory,
  resolveRunDirectory,
  resolvePreviewDirectory,
  timestampPrefix,
} from "../src/cli.mjs";

test("routes valueless retry runs to the retry artifacts directory", () => {
  const rootDirectory = "/tmp/density-evals";
  const options = parseOptions(["--retry", "--prompt", "crm-customer-wizard"]);

  assert.equal(options.retry, true);
  assert.equal(
    resolveArtifactDirectory(options, rootDirectory),
    path.join(rootDirectory, "artifacts", "retries"),
  );
});

test("creates lexically ordered timestamped artifact groups", () => {
  const earlier = new Date("2026-08-27T21:19:16.000Z");
  const later = new Date("2026-08-27T21:19:17.000Z");

  assert.equal(timestampPrefix(earlier), "20260827T211916Z");
  assert.ok(
    createRunDirectory("/tmp/artifacts", earlier) <
      createRunDirectory("/tmp/artifacts", later),
  );
});

test("resolves a stable prompt directory inside a selected run", async () => {
  const rootDirectory = await mkdtemp(path.join(os.tmpdir(), "density-evals-"));
  const directory = path.join(
    rootDirectory,
    "artifacts",
    "20260827T211916Z",
    "crm-customer-wizard",
  );
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "package.json"), "{}\n");
  try {
    assert.equal(
      await resolvePreviewDirectory(
        { run: "20260827T211916Z", prompt: "crm-customer-wizard" },
        rootDirectory,
      ),
      directory,
    );
  } finally {
    await rm(rootDirectory, { recursive: true, force: true });
  }
});

test("resolves a timestamped run for the multi-app demo", async () => {
  const rootDirectory = await mkdtemp(path.join(os.tmpdir(), "density-evals-"));
  const directory = path.join(rootDirectory, "artifacts", "20260827T211916Z");
  await mkdir(path.join(directory, "crm-customer-wizard"), { recursive: true });
  try {
    assert.equal(
      await resolveDemoDirectory({ run: "20260827T211916Z" }, rootDirectory),
      directory,
    );
  } finally {
    await rm(rootDirectory, { recursive: true, force: true });
  }
});

test("uses an explicit artifacts directory instead of retry routing", () => {
  const options = parseOptions([
    "--retry",
    "--artifacts",
    "artifacts/manual-retry",
  ]);

  assert.equal(
    resolveArtifactDirectory(options, "/tmp/density-evals"),
    "artifacts/manual-retry",
  );
});

test("uses a timestamped run name as the final reusable run group", () => {
  const options = parseOptions([
    "--artifacts",
    "/tmp/density-evals/artifacts",
    "--run-name",
    "20260827T221916Z-first-round",
  ]);

  assert.equal(
    resolveRunDirectory(options, "/ignored"),
    "/tmp/density-evals/artifacts/20260827T221916Z-first-round",
  );
});

test("rejects run names that cannot be sorted with timestamped groups", () => {
  assert.throws(
    () => resolveRunDirectory({ runName: "first-round" }, "/tmp/density-evals"),
    /must start with a UTC timestamp/,
  );
});

test("creates a new default group but permits explicit group reuse", async () => {
  const rootDirectory = await mkdtemp(path.join(os.tmpdir(), "density-evals-"));
  const runDirectory = path.join(rootDirectory, "20260827T221916Z-first-round");
  try {
    await prepareRunDirectory(runDirectory, false);
    await assert.rejects(() => prepareRunDirectory(runDirectory, false));
    assert.equal(await prepareRunDirectory(runDirectory, true), runDirectory);
  } finally {
    await rm(rootDirectory, { recursive: true, force: true });
  }
});

test("creates missing retry parents before reserving the timestamped group", async () => {
  const rootDirectory = await mkdtemp(path.join(os.tmpdir(), "density-evals-"));
  const runDirectory = path.join(
    rootDirectory,
    "artifacts",
    "retries",
    "20260827T221916Z",
  );
  try {
    assert.equal(await prepareRunDirectory(runDirectory, false), runDirectory);
  } finally {
    await rm(rootDirectory, { recursive: true, force: true });
  }
});
