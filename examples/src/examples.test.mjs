import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, test } from "vitest";

import { createServer } from "vite";
import ts from "typescript";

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

test("catalog includes all nine examples with the intended secret classification", () => {
  assert.equal(examplesModule.allExamples.length, 9);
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
      { id: "settings-page", secret: true },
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

test("all examples author Density presentation through React props", () => {
  for (const fileName of [
    "AiChatAppExample.tsx",
    "IdeExample.tsx",
    "MetricsDashboardExample.tsx",
    "StockTradingExample.tsx",
    "DawExample.tsx",
    "VideoEditorExample.tsx",
    "ContentDashboardExample.tsx",
    "DatabaseAdminExample.tsx",
    "SettingsPageExample.tsx",
  ]) {
    const source = ts.createSourceFile(
      fileName,
      readFileSync(new URL(fileName, import.meta.url), "utf8"),
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
    const visit = (node) => {
      if (ts.isJsxAttribute(node)) {
        assert.ok(
          !node.name.getText(source).startsWith("data-dn-"),
          `${fileName} must use React presentation props for ${node.name.getText(source)}`,
        );
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
});

test("public examples retain their named surfaces and application content", () => {
  for (const [id, label, content] of [
    ["ai-chat-app", "AI chat example", "Notebook preview"],
    ["code-editor-ide", "IDE command example", "Project files"],
    ["metrics-dashboard", "Metrics dashboard example", "Error sources chart"],
    ["stock-trading-tool", "Trading terminal example", "Positions"],
  ]) {
    const Example = examplesModule.getPublicExampleById(id).component;
    const markup = renderToStaticMarkup(createElement(Example));
    assert.ok(
      markup.includes(`aria-label="${label}"`),
      `${id} has its named surface`,
    );
    assert.ok(
      markup.includes(content),
      `${id} retains its application content`,
    );
  }
});

test("IDE accordion sections render without panel padding", () => {
  const Example =
    examplesModule.getPublicExampleById("code-editor-ide").component;
  const markup = renderToStaticMarkup(createElement(Example));
  const panels = Array.from(
    markup.matchAll(
      /<div[^>]*class="dn-base-ui-accordion-panel"[^>]*>(<div[^>]*>)/g,
    ),
  );

  assert.equal(panels.length, 3);
  for (const [, panel] of panels) {
    assert.match(panel, /data-dn-padding="false"/);
  }
});

test("private examples retain named controls and semantic content", () => {
  const markupFor = (id) => {
    const Example = examplesModule.allExamples.find(
      (example) => example.id === id,
    ).component;
    return renderToStaticMarkup(createElement(Example));
  };
  const daw = markupFor("digital-audio-workstation");
  assert.match(daw, /aria-label="Audio workstation DAW example"/);
  assert.match(daw, /aria-label="Transport controls"/);
  assert.equal(daw.match(/aria-pressed="true"/g)?.length, 2);
  assert.match(daw, /aria-label="Effects chain"/);
  assert.match(daw, /Drums region/);

  const video = markupFor("video-editor");
  assert.match(video, /aria-label="Media folders"/);
  assert.match(
    video,
    /<video[^>]*muted=""[^>]*playsInline=""[^>]*aria-label="Video preview"/,
  );
  assert.match(video, /aria-label="Preview transport controls"/);
  assert.match(video, /Voiceover/);

  const content = markupFor("content-dashboard-cms");
  assert.match(
    content,
    /<section[^>]*aria-label="Content dashboard CMS example"/,
  );
  assert.match(content, /aria-label="Search articles"/);
  assert.match(content, /<main[ >]/);
  assert.match(content, /<label[^>]*>[\s\S]*?<input[^>]*type="file"/);
  assert.match(content, /aria-label="Article preview"/);

  const database = markupFor("database-administration");
  assert.match(database, /aria-label="Database views"/);
  assert.match(database, /aria-label="Database schema"/);
  assert.match(database, /<main[ >]/);
  assert.match(database, /<aside[ >]/);
  assert.match(database, /<th scope="row">/);
  assert.match(database, /aria-label="Results pagination"/);
});

test("trading preserves ticker selection and signed semantic changes", () => {
  const Example =
    examplesModule.getPublicExampleById("stock-trading-tool").component;
  const markup = renderToStaticMarkup(createElement(Example));
  const buttons = markup.match(/<button\b[^>]*>[\s\S]*?<\/button>/g) ?? [];
  const selected = buttons.find((button) => button.includes(">ASTER</span>"));
  const unselected = buttons.find((button) => button.includes(">NORTH</span>"));

  assert.ok(selected && unselected, "both ticker rows render");
  assert.match(selected.slice(0, selected.indexOf(">")), /data-dn-depth="4"/);
  assert.match(selected.slice(0, selected.indexOf(">")), /data-selected=""/);
  assert.doesNotMatch(
    unselected.slice(0, unselected.indexOf(">")),
    /data-dn-depth|data-selected/,
  );
  assert.match(
    selected,
    /<span data-dn-color="success"[^>]*data-dn-size="xs"[^>]*>[\s\S]*?dn-base-ui-stat-value[^>]*>\+1\.4%/,
  );
  assert.match(
    unselected,
    /<span data-dn-color="destructive"[^>]*data-dn-size="xs"[^>]*>[\s\S]*?dn-base-ui-stat-value[^>]*>-0\.6%/,
  );
});

test("preview browser exposes example selection and dark mode together above the selected example", async () => {
  const { default: ExampleBrowser } = await viteServer.ssrLoadModule(
    "/src/ExampleBrowser.tsx",
  );
  const markup = renderToStaticMarkup(createElement(ExampleBrowser));
  const controlsStart = markup.indexOf('aria-label="Example controls"');
  const previewStart = markup.indexOf('class="example-preview"');
  const controls = markup.slice(controlsStart, previewStart);

  assert.ok(controlsStart >= 0, "preview has a named top control bar");
  assert.ok(previewStart > controlsStart, "example follows its controls");
  assert.match(controls, /role="combobox"/);
  // cspell:ignore labelledby
  assert.match(controls, /aria-labelledby="example-picker-label"/);
  assert.match(
    controls,
    /<span id="example-picker-label" hidden="">Example<\/span>/,
  );
  assert.doesNotMatch(controls, /dn-base-ui-field-label/);
  assert.match(controls, /Code editor \(IDE\)/);
  assert.match(controls, /Dark mode/);
  assert.match(controls, /aria-checked="true"/);
  assert.match(markup.slice(previewStart), /data-dn-color-mode="dark"/);
  assert.match(markup.slice(previewStart), /aria-label="IDE command example"/);
  assert.doesNotMatch(markup, /example-list/);
});

test("preview sidebar includes every example and marks the selected example", async () => {
  const { default: ExampleBrowser } = await viteServer.ssrLoadModule(
    "/src/ExampleBrowser.tsx",
  );
  const markup = renderToStaticMarkup(createElement(ExampleBrowser));
  const sidebarLabel = markup.indexOf('aria-label="Examples"');
  const sidebarStart = markup.lastIndexOf("<aside", sidebarLabel);
  const sidebar = markup.slice(
    sidebarStart,
    markup.indexOf("</aside>", sidebarStart),
  );

  assert.ok(sidebarStart >= 0, "preview has named example sidebar");
  assert.equal(sidebar.match(/<nav /g)?.length, 2);
  assert.match(sidebar, /<h2[^>]*>Public<\/h2>/);
  assert.match(sidebar, /<h2[^>]*>Secret<\/h2>/);
  assert.equal(sidebar.match(/<button /g)?.length, 9);
  assert.equal(sidebar.match(/aria-current="page"/g)?.length, 1);
  assert.match(sidebar, /aria-current="page"[^>]*>.*?Code editor \(IDE\)/);
  for (const example of examplesModule.allExamples) {
    assert.ok(
      sidebar.includes(example.title),
      `sidebar includes ${example.title}`,
    );
  }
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
