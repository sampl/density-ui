import assert from "node:assert/strict";
import { PassThrough } from "node:stream";
import { lstat, mkdtemp, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import os from "node:os";
import path from "node:path";
import { test } from "vitest";
import { createFixtureSource } from "../adapters/local-generator.mjs";
import { startViteServer } from "../adapters/local-browser.mjs";
import { reviewScreenshot } from "../adapters/local-reviewer.mjs";
import { copyScaffold } from "../src/runner.mjs";

test("creates a Density fixture for every pinned prompt", () => {
  for (const prompt of [
    "application-settings",
    "cad-application-shell",
    "company-wiki-editor",
    "crm-customer-wizard",
    "email-client",
    "issue-tracking-workspace",
    "online-payments-dashboard",
    "web-traffic-dashboard",
  ]) {
    const source = createFixtureSource(prompt);
    assert.match(source, /from 'density-base-ui'/);
    assert.doesNotMatch(source, /className=|<style/);
  }
});

test("local fixtures use boolean padding", () => {
  for (const promptId of [
    "application-settings",
    "cad-application-shell",
    "company-wiki-editor",
    "crm-customer-wizard",
    "email-client",
    "issue-tracking-workspace",
    "online-payments-dashboard",
    "web-traffic-dashboard",
  ]) {
    const source = createFixtureSource(promptId);
    assert.doesNotMatch(
      source,
      /padding="(?:none|2xs|xs|sm|md|lg|xl|2xl|3xl)"|padding:\s*"(?:none|2xs|xs|sm|md|lg|xl|2xl|3xl)"/,
    );
  }
});

test("local fixtures use prompt-specific interface compositions", () => {
  const expectedLandmarks = {
    "application-settings": ["Notification preferences", "Settings sections"],
    "cad-application-shell": [
      "Three-dimensional assembly canvas",
      "Assembly tree",
    ],
    "company-wiki-editor": ["Handbook pages", "Deployment guide"],
    "crm-customer-wizard": ["Wizard completion", "Customer creation steps"],
    "email-client": ["Mailboxes", "Reply to Maya Chen"],
    "issue-tracking-workspace": ["ENG-149", "Ready for review"],
    "online-payments-dashboard": ["Recent transactions", "Payout status"],
    "web-traffic-dashboard": ["Traffic trend chart", "Top referrers"],
  };

  const sources = Object.entries(expectedLandmarks).map(
    ([promptId, markers]) => {
      const source = createFixtureSource(promptId);
      for (const marker of markers) assert.match(source, new RegExp(marker));
      return source;
    },
  );

  assert.equal(new Set(sources).size, sources.length);
});

test("local fixture source visibly changes with public documentation", () => {
  const before = createFixtureSource("crm-customer-wizard", [
    { path: "density-base-ui/README.md", sha256: "a".repeat(64) },
  ]);
  const after = createFixtureSource("crm-customer-wizard", [
    { path: "density-base-ui/README.md", sha256: "b".repeat(64) },
  ]);

  assert.notEqual(before, after);
  assert.match(after, /Docs [a-f0-9]{8}/);
});

test("local reviewer marks a valid fixed-viewport PNG as needs_work", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "density-evals-"));
  const screenshot = path.join(directory, "fixture.png");
  const png = Buffer.alloc(24);
  Buffer.from("89504e470d0a1a0a", "hex").copy(png, 0);
  png.writeUInt32BE(13, 8);
  png.write("IHDR", 12, "ascii");
  png.writeUInt32BE(1440, 16);
  png.writeUInt32BE(900, 20);
  await writeFile(screenshot, png);
  try {
    const result = await reviewScreenshot(screenshot);
    assert.equal(result.verdict, "needs_work");
    assert.match(result.recommendations[0], /cannot truthfully judge/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("isolated scaffold links the existing workspace dependencies", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "density-evals-"));
  const scaffold = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../scaffold/v1",
  );
  const copy = path.join(directory, "copy");
  try {
    await copyScaffold(scaffold, copy);
    assert.equal(
      (await lstat(path.join(copy, "node_modules"))).isSymbolicLink(),
      true,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("local browser capture uses the URL reported by its own Vite process", async () => {
  const stdout = new PassThrough();
  const stderr = new PassThrough();
  const server = {
    stdout,
    stderr,
    off() {},
    once() {},
    exitCode: 0,
    signalCode: null,
  };
  let command;
  let argumentsList;
  const spawnProcess = (receivedCommand, receivedArguments) => {
    command = receivedCommand;
    argumentsList = receivedArguments;
    queueMicrotask(() =>
      stdout.write("  ➜  Local:   http://127.0.0.1:51234/\n"),
    );
    return server;
  };

  const started = await startViteServer(
    "/fixture",
    spawnProcess,
    async () => 51234,
  );

  assert.equal(command, "pnpm");
  assert.deepEqual(argumentsList, [
    "exec",
    "vite",
    "--host",
    "127.0.0.1",
    "--port",
    "51234",
    "--strictPort",
  ]);
  assert.equal(started.url, "http://127.0.0.1:51234/");
});
