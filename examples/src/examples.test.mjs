import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, test } from "vitest";

import { createServer } from "vite";

let examplesModule;
let viteServer;

beforeAll(async () => {
  viteServer = await createServer({
    configFile: false,
    logLevel: "silent",
    server: { middlewareMode: true },
  });
  examplesModule = await viteServer.ssrLoadModule("/src/examples.ts");
});

afterAll(async () => {
  await viteServer.close();
});

test("catalog includes all eight examples with the intended secret classification", () => {
  assert.equal(examplesModule.allExamples.length, 8);
  assert.deepEqual(
    examplesModule.allExamples.map(({ id, secret }) => ({
      id,
      secret: secret === true,
    })),
    [
      { id: "code-editor-ide", secret: false },
      { id: "digital-audio-workstation", secret: true },
      { id: "video-editor", secret: true },
      { id: "stock-trading-tool", secret: false },
      { id: "ai-chat-app", secret: false },
      { id: "metrics-dashboard", secret: false },
      { id: "content-dashboard-cms", secret: true },
      { id: "database-administration", secret: true },
    ],
  );
  assert.deepEqual(
    examplesModule.publicExamples.map(({ id }) => id),
    [
      "code-editor-ide",
      "stock-trading-tool",
      "ai-chat-app",
      "metrics-dashboard",
    ],
  );
});

test("all status content inherits ghost-tertiary emphasis", async () => {
  for (const { examplePath, statusAriaLabel } of [
    {
      examplePath: "/src/StockTradingExample.tsx",
      statusAriaLabel: "Trading status",
    },
    {
      examplePath: "/src/MetricsDashboardExample.tsx",
      statusAriaLabel: "Metrics dashboard status",
    },
    {
      examplePath: "/src/ContentDashboardExample.tsx",
      statusAriaLabel: "Content dashboard status",
    },
    {
      examplePath: "/src/DawExample.tsx",
      statusAriaLabel: "DAW status",
    },
    {
      examplePath: "/src/IdeExample.tsx",
      statusAriaLabel: "IDE status",
    },
  ]) {
    const { default: Example } = await viteServer.ssrLoadModule(examplePath);
    const exampleMarkup = renderToStaticMarkup(createElement(Example));
    const statusIndex = exampleMarkup.indexOf(
      `aria-label="${statusAriaLabel}"`,
    );
    const statusParentIndex = exampleMarkup.lastIndexOf(
      'data-dn-emphasis="ghost-tertiary"',
      statusIndex,
    );
    const toolbarStartIndex = exampleMarkup.lastIndexOf("<", statusIndex);
    const toolbarEndIndex = exampleMarkup.indexOf(">", statusIndex);
    const toolbarMarkup = exampleMarkup.slice(
      toolbarStartIndex,
      toolbarEndIndex + 1,
    );

    assert.ok(statusIndex >= 0, `${examplePath} renders its status toolbar`);
    assert.ok(
      statusParentIndex >= 0,
      `${examplePath} puts its status toolbar inside ghost-tertiary emphasis`,
    );
    assert.equal(
      exampleMarkup.match(/data-dn-emphasis="ghost-tertiary"/g)?.length,
      1,
      `${examplePath} only sets ghost-tertiary emphasis on its status bar parent`,
    );
    assert.ok(
      !toolbarMarkup.includes("data-dn-depth"),
      `${examplePath} status toolbar inherits its parent depth`,
    );
  }
});
