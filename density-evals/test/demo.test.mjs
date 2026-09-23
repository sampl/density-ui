import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "vitest";
import {
  readDemoApps,
  renderDemoPage,
  rewriteAssetPaths,
} from "../src/demo.mjs";

test("discovers every built app and namespaces its built assets", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "density-evals-"));
  const appDirectory = path.join(directory, "crm-customer-wizard");
  await mkdir(path.join(appDirectory, "dist", "assets"), { recursive: true });
  await writeFile(
    path.join(appDirectory, "result.json"),
    JSON.stringify({ promptId: "CRM customer wizard" }),
  );
  await writeFile(
    path.join(appDirectory, "dist", "index.html"),
    '<script src="/assets/app.js"></script>',
  );
  await writeFile(path.join(appDirectory, "dist", "assets", "app.js"), "app");
  try {
    const apps = await readDemoApps(directory);
    assert.deepEqual(
      apps.map((app) => app.id),
      ["crm-customer-wizard"],
    );
    assert.match(renderDemoPage(apps), /CRM customer wizard/);
    assert.match(
      rewriteAssetPaths(
        '<script src="/assets/app.js"></script>',
        "crm-customer-wizard",
      ),
      /\/apps\/crm-customer-wizard\/assets\/app.js/,
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
