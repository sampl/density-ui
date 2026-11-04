import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { JSDOM } from "jsdom";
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

test("catalog includes the intended public and secret examples", () => {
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
      { id: "onboarding-wizard", secret: true },
      { id: "kanban-board", secret: true },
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
    "OnboardingWizardExample.tsx",
    "KanbanBoardExample.tsx",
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

test("Kanban board shows project issues, workflow states, and matching totals", () => {
  const { component: KanbanBoard } =
    examplesModule.getExampleById("kanban-board");
  const { document } = new JSDOM(
    renderToStaticMarkup(createElement(KanbanBoard)),
  ).window;
  const workspace = document.querySelector('[aria-label="Project workspace"]');
  const board = document.querySelector('[aria-label="Issue board"]');

  assert.ok(workspace);
  assert.ok(board);
  assert.equal(document.querySelectorAll('[role="banner"], header').length, 0);
  assert.doesNotMatch(
    workspace.textContent,
    /Product engineering|Engineering lead/,
  );
  assert.equal(
    workspace.querySelector(
      '[aria-label="Resources"] .dn-base-ui-list-item-title',
    ).textContent,
    "Team members",
  );
  const footerItems = workspace.querySelectorAll(
    '[aria-label="Sidebar footer"] .dn-base-ui-list-item-title',
  );
  assert.deepEqual(
    Array.from(footerItems, (item) => item.textContent),
    ["Help center", "Settings"],
  );
  const actions = document.querySelector(
    '[role="group"][aria-label="Board actions"]',
  );
  assert.deepEqual(
    Array.from(
      actions.querySelectorAll("button:not(:disabled)"),
      (button) =>
        button.getAttribute("aria-label") ?? button.textContent.trim(),
    ),
    ["Share", "Export", "More actions"],
  );
  const filters = document.querySelector(
    '[role="toolbar"][aria-label="Board filters"]',
  );
  assert.deepEqual(
    Array.from(
      filters.querySelectorAll('button[role="combobox"]:not(:disabled)'),
      (filter) => filter.textContent.trim(),
    ),
    ["Project", "Type", "Priority", "Assignee"],
  );
  assert.equal(filters.parentElement.getAttribute("data-dn-depth"), "2");
  assert.equal(
    filters.querySelectorAll('button[data-dn-emphasis="ghost-secondary"]')
      .length,
    4,
  );
  assert.match(workspace.textContent, /API gateway/);
  assert.match(workspace.textContent, /Mobile app/);
  assert.match(workspace.textContent, /Developer portal/);
  assert.equal(
    workspace.querySelectorAll('[aria-label="Projects"] .dn-base-ui-badge')
      .length,
    4,
  );
  assert.doesNotMatch(
    document.body.textContent,
    /Delivery across all four projects/,
  );

  const columns = Array.from(board.querySelectorAll('[role="region"]'));
  assert.deepEqual(
    columns.map((column) => column.querySelector("h2").textContent),
    ["Backlog", "In progress", "In review", "Done"],
  );

  const expectedCounts = [24, 7, 8, 4];
  const issueIds = new Set();

  for (const [index, column] of columns.entries()) {
    assert.equal(column.getAttribute("data-dn-depth"), "2");
    assert.equal(column.getAttribute("data-dn-padding"), "false");
    assert.equal(
      column.querySelectorAll(":scope > .dn-base-ui-separator").length,
      2,
    );
    assert.equal(column.querySelectorAll(".dn-base-ui-indicator").length, 1);
    const cards = Array.from(column.querySelectorAll('[role="article"]'));
    assert.equal(cards.length, expectedCounts[index]);
    for (const card of cards) {
      const issueId = card.querySelector(
        '[data-dn-font-family="mono"]',
      ).textContent;
      assert.match(issueId, /^(API|MOB|WEB|INF)-\d+$/);
      assert.ok(!issueIds.has(issueId), `Duplicate issue ID: ${issueId}`);
      issueIds.add(issueId);
      assert.equal(card.hasAttribute("tabindex"), false);
      assert.equal(card.getAttribute("data-dn-depth"), "3");
      assert.equal(card.querySelector(".dn-base-ui-indicator"), null);
      assert.equal(card.querySelector('[role="separator"]'), null);
      assert.ok(
        !card.textContent.includes(column.querySelector("h2").textContent),
      );
    }
    const points = cards.reduce((sum, card) => {
      const estimate = card.textContent.match(/(\d+) pts/);
      assert.ok(estimate);
      return sum + Number(estimate[1]);
    }, 0);
    const summary = column.querySelector(
      '[role="group"][aria-label="Column totals"]',
    );
    assert.match(
      summary.textContent,
      new RegExp(`^${cards.length} issues${points} points$`),
    );
  }
  assert.doesNotMatch(
    board.textContent,
    /Ready for planning|Work underway|Awaiting approval|Completed this cycle/,
  );
  const overLimit = board.querySelectorAll(
    '.kanban-column-limit[data-dn-color="warning"]',
  );
  assert.deepEqual(
    Array.from(overLimit, (badge) => badge.textContent),
    ["WIP 7/4", "WIP 8/4"],
  );
  assert.match(document.body.textContent, /43 issues/);
  assert.match(document.body.textContent, /1 blocked/);
});

test("onboarding wizard shows the third step and workspace choices", () => {
  const { component: Example } =
    examplesModule.getExampleById("onboarding-wizard");
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;

  const steps = document.querySelector('[aria-label="Onboarding steps"]');
  assert.equal(steps.querySelectorAll("li.dn-base-ui-list-item").length, 5);
  assert.equal(steps.querySelector("button, [tabindex]"), null);
  assert.equal(
    steps.querySelector('[aria-current="step"]').textContent,
    "Goals",
  );
  assert.ok(steps.querySelector('[aria-label="Team details, complete"]'));
  assert.equal(steps.querySelectorAll('[aria-label$=", complete"]').length, 2);
  assert.equal(steps.querySelectorAll('[aria-label$=", upcoming"]').length, 2);
  assert.equal(
    document.querySelector("h1").textContent,
    "How will you use your workspace?",
  );
  assert.doesNotMatch(document.body.textContent, /Workspace setup/);
  const topBar = document.querySelector('[role="banner"]');
  assert.deepEqual(
    [...topBar.querySelectorAll('button, [role="img"]')].map(
      (element) => element.getAttribute("aria-label") ?? element.textContent,
    ),
    ["Log out", "Mira Chen"],
  );
  assert.equal(topBar.querySelector("button svg"), null);

  const choices = [...document.querySelectorAll('[role="checkbox"]')];
  assert.deepEqual(
    choices.map((choice) => choice.getAttribute("aria-checked")),
    ["true", "true", "false"],
  );
  assert.deepEqual(
    [...document.querySelectorAll("button")].map(
      (button) => button.textContent,
    ),
    ["Log out", "Previous", "Next"],
  );
});

test("public examples retain their named surfaces and application content", () => {
  for (const [id, label, content] of [
    ["ai-chat-app", "AI chat example", "Notebook preview"],
    ["code-editor-ide", "IDE command example", "Project files"],
    ["metrics-dashboard", "Metrics dashboard example", "Sources chart"],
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
  assert.equal(
    sidebar.match(/<button /g)?.length,
    examplesModule.allExamples.length,
  );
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
    const dom = new JSDOM(exampleMarkup);
    const status = dom.window.document.querySelector(
      `[aria-label="${statusAriaLabel}"]`,
    );

    assert.ok(status, `${examplePath} renders its status toolbar`);
    assert.equal(
      status.parentElement
        .closest("[data-dn-emphasis]")
        ?.getAttribute("data-dn-emphasis"),
      "ghost-tertiary",
      `${examplePath} puts its status toolbar inside ghost-tertiary emphasis`,
    );
    assert.equal(
      status.hasAttribute("data-dn-emphasis"),
      false,
      `${examplePath} status toolbar inherits its parent emphasis`,
    );
    assert.equal(
      status.querySelectorAll('[data-dn-emphasis="ghost-tertiary"]').length,
      0,
      `${examplePath} only sets ghost-tertiary emphasis on its status bar parent`,
    );
    assert.equal(
      status.hasAttribute("data-dn-depth"),
      false,
      `${examplePath} status toolbar inherits its parent depth`,
    );
    dom.window.close();
  }
});
