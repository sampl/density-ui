// cspell:ignore Mbps precip valuenow valuetext labelledby
// cspell:ignore Webflow Squarespace Supabase ProtoLang
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { densityThemes } from "density-ui/theme";
import { createElement } from "react";
import { JSDOM } from "jsdom";
import { renderToStaticMarkup } from "react-dom/server";
import { test } from "vitest";
import ts from "typescript";
import * as examplesModule from "./examples";
import StockTradingExample from "./apps/stock-trading-tool/StockTradingExample";
import MetricsDashboardExample from "./apps/metrics-dashboard/MetricsDashboardExample";
import ContentDashboardExample from "./apps/content-dashboard-cms/ContentDashboardExample";
import DawExample from "./apps/digital-audio-workstation/DawExample";
import IdeExample from "./apps/code-editor-ide/IdeExample";

test.each(examplesModule.allExamples)(
  "$id defaults to a concrete built-in palette",
  ({ defaultTheme }) => {
    assert.ok(densityThemes.some(({ id }) => id === defaultTheme));
  },
);

test("examples default to varied dark palettes without Acid", () => {
  const defaults = examplesModule.allExamples.map(({ defaultTheme }) =>
    densityThemes.find(({ id }) => id === defaultTheme),
  );
  assert.ok(new Set(defaults.map(({ id }) => id)).size > 2);
  assert.ok(defaults.every(({ id }) => id !== "density-acid-dark"));
  assert.deepEqual(
    new Set(defaults.map(({ colorMode }) => colorMode)),
    new Set(["dark"]),
  );
});

test.each([
  ["election-night", "dark"],
  ["code-editor-ide", "dark"],
  ["employee-directory", "dark"],
  ["company-wiki", "dark"],
  ["ai-chat-app", "dark"],
  ["content-dashboard-cms", "dark"],
  ["database-administration", "dark"],
  ["kanban-board", "dark"],
  ["design-editor", "dark"],
  ["browser-devtools", "dark"],
])("%s defaults to Density Modern in %s mode", (id, colorMode) => {
  assert.equal(
    examplesModule.getExampleById(id)?.defaultTheme,
    `density-modern-${colorMode}`,
  );
});

test.each([
  ["stock-trading-tool", "density-modern-dark"],
  ["digital-audio-workstation", "density-dracula-dark"],
  ["video-editor", "density-onyx-dark"],
])("%s defaults to %s", (id, defaultTheme) => {
  assert.equal(examplesModule.getExampleById(id)?.defaultTheme, defaultTheme);
});

test.each([
  ["code-editor-ide", "IDE command example", "window"],
  ["digital-audio-workstation", "Audio workstation DAW example", "window"],
  ["stock-trading-tool", "Trading terminal example", "grid"],
  ["employee-directory", "Employee directory example", "grid"],
])("%s renders one app root ready for host sizing", (id, label, layout) => {
  const { component: Example } = examplesModule.getExampleById(id);
  const dom = new JSDOM(renderToStaticMarkup(createElement(Example)));
  const { document } = dom.window;
  assert.equal(document.body.children.length, 1);
  const root = document.body.firstElementChild;
  assert.equal(root.getAttribute("aria-label"), label);
  assert.ok(root.classList.contains("example-app-root"));
  assert.equal(root.dataset.dnDepth, "0");
  assert.equal(root.style.aspectRatio, "");
  assert.equal(root.style.height, "");
  if (layout === "window") {
    assert.ok(root.classList.contains("dn-base-ui-window"));
  } else {
    assert.equal(root.getAttribute("data-dn-layout"), layout);
  }
  dom.window.close();
});

test("public examples expose their comparable products in editorial order", () => {
  assert.deepEqual(
    Object.fromEntries(
      examplesModule.publicExamples.map(({ id, comparators }) => [
        id,
        comparators,
      ]),
    ),
    {
      "code-editor-ide": [
        "Visual Studio Code",
        "Cursor",
        "JetBrains",
        "Sublime Text",
        "Zed",
      ],
      "digital-audio-workstation": undefined,
      "company-wiki": ["Notion", "Confluence", "Obsidian"],
      "video-editor": undefined,
      "stock-trading-tool": ["TradingView", "Bloomberg Terminal"],
      "ai-chat-app": ["ChatGPT", "Claude", "Grok", "T3 Code", "OpenCode"],
      "metrics-dashboard": ["Grafana", "Datadog"],
      "database-administration": [
        "Supabase",
        "pgAdmin",
        "DBeaver",
        "TablePlus",
        "DataGrip",
      ],
      "kanban-board": ["Jira", "Trello", "Linear"],
      "agriculture-planting": ["John Deere Operations Center"],
      "mars-rover": ["NASA", "Tesla ERP"],
      "transit-operations": undefined,
      "design-editor": [
        "Figma",
        "Framer",
        "Photoshop",
        "Illustrator",
        "Affinity",
      ],
      "web-browser": [
        "Google Chrome",
        "Safari",
        "Firefox",
        "Opera",
        "Microsoft Edge",
        "Dia",
        "Arc",
      ],
      "browser-devtools": undefined,
      "document-editor": ["Google Docs", "Microsoft Word", "Mac Pages"],
      "file-browser": [
        "Mac Finder",
        "Google Drive",
        "Dropbox",
        "Windows File Explorer",
      ],
    },
  );
});

test("catalog includes the intended public and secret examples", () => {
  assert.deepEqual(
    examplesModule.allExamples.map(({ id, secret }) => ({
      id,
      secret: secret === true,
    })),
    [
      { id: "code-editor-ide", secret: false },
      { id: "employee-directory", secret: true },
      { id: "digital-audio-workstation", secret: false },
      { id: "company-wiki", secret: false },
      { id: "video-editor", secret: false },
      { id: "stock-trading-tool", secret: false },
      { id: "ai-chat-app", secret: false },
      { id: "metrics-dashboard", secret: false },
      { id: "home-automation", secret: true },
      { id: "content-dashboard-cms", secret: true },
      { id: "database-administration", secret: false },
      { id: "settings-page", secret: true },
      { id: "onboarding-wizard", secret: true },
      { id: "saas-login", secret: true },
      { id: "kanban-board", secret: false },
      { id: "map-explorer", secret: true },
      { id: "precipitation-dashboard", secret: true },
      { id: "agriculture-planting", secret: false },
      { id: "mars-rover", secret: false },
      { id: "transit-operations", secret: false },
      { id: "design-editor", secret: false },
      { id: "web-browser", secret: false },
      { id: "browser-devtools", secret: false },
      { id: "election-night", secret: true },
      { id: "protolang", secret: true },
      { id: "document-editor", secret: false },
      { id: "file-browser", secret: false },
    ],
  );
  assert.deepEqual(
    examplesModule.publicExamples.map(({ id }) => id),
    [
      "code-editor-ide",
      "digital-audio-workstation",
      "company-wiki",
      "video-editor",
      "stock-trading-tool",
      "ai-chat-app",
      "metrics-dashboard",
      "database-administration",
      "kanban-board",
      "agriculture-planting",
      "mars-rover",
      "transit-operations",
      "design-editor",
      "web-browser",
      "browser-devtools",
      "document-editor",
      "file-browser",
    ],
  );
});

test("Mars rover is available in the public website catalog", () => {
  const mars = examplesModule.getExampleById("mars-rover");
  assert.equal(mars.title, "Mars rover");
  assert.equal(examplesModule.getPublicExampleById("mars-rover"), mars);
});

test("home automation shows climate, fixed light states, and simulated room presence", () => {
  const { component: HomeAutomation } =
    examplesModule.getExampleById("home-automation");
  const { document } = new JSDOM(
    renderToStaticMarkup(createElement(HomeAutomation)),
  ).window;

  const shell = document.querySelector(
    '[aria-label="Home automation example"]',
  );
  const sidebar = shell.querySelector('[aria-label="Home sidebar"]');
  const homeStatus = document.querySelector(
    '[role="group"][aria-label="Home status"]',
  );
  assert.equal(shell.firstElementChild.firstElementChild, sidebar);
  assert.equal(homeStatus.parentElement, shell.lastElementChild);
  const [statusStart, statusEnd] = homeStatus.children;
  assert.equal(homeStatus.children.length, 2);
  assert.equal(
    homeStatus.parentElement.getAttribute("data-dn-emphasis"),
    "tertiary",
  );
  const onlineBadge = statusStart.querySelector(
    '[data-dn-color="success"][data-dn-emphasis="secondary"]',
  );
  assert.match(onlineBadge.textContent, /All systems online/);
  assert.ok(
    onlineBadge.querySelector(
      '[data-dn-color="success"][data-dn-indicator-style="dot"]',
    ),
  );
  for (const [metric, reading] of [
    ["CPU", "24%"],
    ["Memory", "61%"],
    ["Network", "8 Mbps"],
  ]) {
    const spark = statusEnd.querySelector(
      `[aria-label="${metric} usage over the last nine minutes"]`,
    );
    assert.ok(spark);
    assert.equal(
      spark.previousElementSibling.textContent,
      `${metric} ${reading}`,
    );
  }
  assert.doesNotMatch(
    document.body.textContent,
    /Home overview|Climate, devices, and people at a glance/,
  );
  assert.match(sidebar.textContent, /Overview.*Lighting.*Climate/);
  assert.equal(
    document.querySelector(
      'nav[aria-label="Home controls"] [aria-current="page"]',
    ).textContent,
    "Overview",
  );
  const monitoringHeading = Array.from(document.querySelectorAll("h2")).find(
    (heading) => heading.textContent === "Stats",
  );
  const monitoringCards = monitoringHeading.nextElementSibling;
  assert.equal(document.querySelector("meter"), null);
  for (const [name, value] of [
    ["Indoor temperature", "22.4"],
    ["Indoor humidity", "46"],
    ["Outdoor temperature", "18"],
    ["Energy usage", "8.6"],
  ]) {
    const card = monitoringCards.querySelector(
      `[role="group"][aria-label="${name}"]`,
    );
    assert.ok(
      card.querySelector(`[aria-label="${name} over the last 24 hours"]`),
    );
    assert.ok(card.textContent.includes(value));
  }
  const media = document.querySelector(
    '[role="group"][aria-label="Now playing"]',
  );
  assert.equal(media.previousElementSibling.textContent, "Now playing");
  const album = media.querySelector('img[alt="Night Signal album cover"]');
  assert.match(album.getAttribute("src"), /afterglow\.webp$/);
  assert.deepEqual(
    Array.from(media.querySelectorAll("button"), (button) => [
      button.getAttribute("aria-label"),
      button.getAttribute("data-dn-size"),
      button.querySelector("svg").getAttribute("width"),
      button.querySelector("svg").getAttribute("fill"),
    ]),
    [
      ["Previous track", "xl", "20", "currentColor"],
      ["Pause", "xl", "20", "currentColor"],
      ["Next track", "xl", "20", "currentColor"],
    ],
  );
  const weather = document.querySelector(
    '[role="group"][aria-label="Today’s weather"]',
  );
  assert.equal(media.parentElement.nextElementSibling, weather.parentElement);
  assert.match(weather.textContent, /18°C.*Partly cloudy/);
  assert.match(weather.textContent, /Chance of precip/);
  assert.ok(
    weather.querySelector('[aria-label="Today’s temperature forecast"]'),
  );
  assert.ok(
    weather.querySelector(
      '[aria-label="Today’s precipitation chance forecast"]',
    ),
  );
  const volumeSlider = media.querySelector('input[type="range"]');
  assert.equal(volumeSlider.value, "42");
  const transport = volumeSlider.closest(".home-automation-transport");
  assert.equal(transport.querySelectorAll("button").length, 3);
  const volumeLabel = document.getElementById(
    volumeSlider.getAttribute("aria-labelledby"),
  );
  assert.equal(volumeLabel.textContent, "Volume");
  assert.equal(volumeLabel.hidden, true);
  const volumeRow = volumeSlider.closest(".home-automation-volume");
  assert.equal(volumeRow.getAttribute("data-dn-orientation"), "horizontal");
  assert.equal(volumeRow.getAttribute("data-dn-align"), "center");
  assert.equal(volumeRow.getAttribute("data-dn-gap"), "xs");
  assert.ok(volumeRow.querySelector('svg[aria-hidden="true"]'));
  assert.equal(volumeRow.querySelector(".dn-base-ui-field"), null);
  assert.deepEqual(
    Array.from(document.querySelectorAll('[role="switch"]'), (light) => [
      light.getAttribute("aria-label"),
      light.getAttribute("aria-checked"),
    ]),
    [
      ["Living room floor lamp", "true"],
      ["Kitchen pendant lights", "true"],
      ["Office desk lamp", "false"],
      ["Bedroom bedside lamp", "false"],
      ["Entry overhead light", "true"],
      ["Kitchen cabinet lights", "true"],
      ["Living room reading lamp", "false"],
      ["Office ceiling light", "false"],
      ["Hallway wall sconces", "true"],
      ["Bathroom vanity lights", "false"],
      ["Guest room table lamp", "false"],
      ["Front porch lantern", "true"],
      ["Patio string lights", "false"],
      ["Laundry room task light", "false"],
      ["Dining room track lights", "true"],
      ["Garage workshop light", "false"],
    ],
  );
  assert.doesNotMatch(document.body.textContent, /\d+ of \d+ on/);
  const floorPlan = document.querySelector(
    '[aria-label="Floor plan room map"]',
  );
  assert.equal(floorPlan.previousElementSibling.textContent, "Rooms");
  assert.doesNotMatch(
    floorPlan.textContent,
    /Ground floor|Simulated locations|Maya|Alex|Jules|Dog/,
  );
  assert.ok(floorPlan.querySelector("svg pattern > circle"));
  assert.deepEqual(
    Array.from(floorPlan.querySelectorAll('[role="img"]'), (person) =>
      person.getAttribute("aria-label"),
    ),
    [
      "Maya in Living room",
      "Dog in Living room",
      "Alex in Kitchen",
      "Jules in Office",
    ],
  );
  assert.equal(
    floorPlan.querySelector('[aria-label="Maya in Living room"]')
      .nextElementSibling,
    floorPlan.querySelector('[aria-label="Dog in Living room"]'),
  );
});

test("React component examples author Density presentation through props", () => {
  for (const fileName of [
    "map-explorer/MapExplorerExample.tsx",
    "precipitation-dashboard/PrecipitationDashboardExample.tsx",
    "agriculture-planting/AgriculturePlantingExample.tsx",
    "design-editor/DesignEditorExample.tsx",
    "web-browser/WebBrowserExample.tsx",
    "ai-chat-app/AiChatAppExample.tsx",
    "code-editor-ide/IdeExample.tsx",
    "metrics-dashboard/MetricsDashboardExample.tsx",
    "home-automation/HomeAutomationExample.tsx",
    "stock-trading-tool/StockTradingExample.tsx",
    "digital-audio-workstation/DawExample.tsx",
    "company-wiki/CompanyWikiExample.tsx",
    "content-dashboard-cms/ContentDashboardExample.tsx",
    "database-administration/DatabaseAdminExample.tsx",
    "settings-page/SettingsPageExample.tsx",
    "onboarding-wizard/OnboardingWizardExample.tsx",
    "saas-login/SaasLoginExample.tsx",
    "kanban-board/KanbanBoardExample.tsx",
  ]) {
    const source = ts.createSourceFile(
      fileName,
      readFileSync(new URL(`./apps/${fileName}`, import.meta.url), "utf8"),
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

test("web browser example shows fixed window chrome and a new tab page", () => {
  const { component: Example } = examplesModule.getExampleById("web-browser");
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const window = document.querySelector('[aria-label="Web browser example"]');

  assert.ok(window.classList.contains("dn-base-ui-window"));
  assert.equal(
    window.querySelectorAll('[aria-label="Window controls"] button').length,
    3,
  );
  assert.equal(
    window.querySelector('[role="tab"][aria-selected="true"]').textContent,
    "New tab",
  );
  assert.equal(
    window.querySelector('[role="tablist"][aria-label="Browser tabs"]').dataset
      .dnTabsStyle,
    "button",
  );
  const tabList = window.querySelector('[role="tablist"]');
  const tabStrip = tabList.closest(".web-browser-tab-strip");
  assert.equal(window.dataset.dnDepth, "-1");
  assert.equal(tabStrip.hasAttribute("data-dn-depth"), false);
  assert.equal(
    window
      .querySelector('[aria-label="Browser navigation"]')
      .getAttribute("data-dn-depth"),
    "0",
  );
  assert.equal(
    window.querySelector('[aria-label="New tab page"]').dataset.dnDepth,
    "-2",
  );
  assert.equal(
    tabList
      .closest(".web-browser-tabs")
      .nextElementSibling.getAttribute("aria-label"),
    "New tab",
  );
  const profile = tabStrip.lastElementChild;
  assert.equal(profile.getAttribute("aria-label"), "Browser profile");
  assert.ok(profile.querySelector(".dn-base-ui-avatar"));
  assert.equal(tabStrip.querySelector('[aria-label="Search tabs"]'), null);
  const closeButtons = tabList.querySelectorAll('button[aria-label="Close"]');
  assert.equal(closeButtons.length, 1);
  assert.ok(
    closeButtons[0].parentElement.querySelector('[aria-selected="true"]'),
  );
  assert.equal(
    window.querySelector("h1").textContent,
    "What are you looking for today?",
  );
  assert.equal(
    window.querySelector('[aria-label="New tab page"]').dataset.dnJustify,
    "center",
  );
  const navigation = window.querySelector('[aria-label="Browser navigation"]');
  assert.equal(navigation.dataset.dnSize, "md");
  assert.equal(navigation.dataset.dnLayout, "grid");
  assert.deepEqual(
    Array.from(navigation.querySelectorAll("button"), (button) =>
      button.getAttribute("aria-label"),
    ),
    [
      "Back",
      "Forward",
      "Reload",
      "Home",
      "Bookmark this page",
      "Pin",
      "Plugins",
      "Meter",
      "Browser menu",
    ],
  );
  for (const label of ["Address bar", "Search the web"]) {
    assert.ok(window.querySelector(`input[aria-label="${label}"]`).readOnly);
  }
  assert.equal(
    navigation.querySelector('input[aria-label="Address bar"]').dataset.dnSize,
    "md",
  );
  const favorites = window.querySelector(
    '[role="group"][aria-label="Favorites"]',
  );
  assert.ok(favorites);
  assert.equal(favorites.querySelector("h2"), null);
  const favoriteButtons = favorites.querySelectorAll("button");
  assert.deepEqual(
    Array.from(favoriteButtons, (button) => button.textContent),
    ["GitHub", "Gmail", "AP News", "NYC 311", "Add shortcut"],
  );
  assert.equal(favorites.querySelectorAll('img[alt=""]').length, 3);
  assert.ok(
    favoriteButtons[0].querySelector(
      '.web-browser-shortcut-icon > .web-browser-shortcut-github[aria-hidden="true"]',
    ),
  );
  for (const favorite of favoriteButtons) {
    assert.ok(favorite.firstElementChild.matches(".web-browser-shortcut-icon"));
  }
  assert.equal(window.querySelector('[aria-label="Recent pages"]'), null);
  assert.doesNotMatch(window.textContent, /Field notes for spring|History/);
  assert.doesNotMatch(window.textContent, /Fieldwork/);
});

test("Kanban board shows project issues, workflow states, and matching totals", () => {
  const { component: KanbanBoard } =
    examplesModule.getPublicExampleById("kanban-board");
  const { document } = new JSDOM(
    renderToStaticMarkup(createElement(KanbanBoard)),
  ).window;
  const workspace = document.querySelector('[aria-label="Project workspace"]');
  const board = document.querySelector('[aria-label="Issue board"]');

  assert.ok(workspace);
  assert.ok(board);
  const { component: DesignEditor } =
    examplesModule.getExampleById("design-editor");
  const designMarkup = new JSDOM(
    renderToStaticMarkup(createElement(DesignEditor)),
  );
  const designMark = designMarkup.window.document.querySelector(
    'svg[aria-label="Studio"] path',
  );
  const workspaceMark = workspace.querySelector('svg[aria-label="Relay"]');
  assert.equal(
    workspaceMark.querySelector("path").getAttribute("d"),
    designMark.getAttribute("d"),
  );
  assert.equal(workspaceMark.closest(".dn-base-ui-avatar"), null);
  assert.doesNotMatch(workspace.textContent, /Relay/);
  designMarkup.window.close();
  assert.equal(workspace.querySelector(':scope > [role="separator"]'), null);
  assert.deepEqual(
    Array.from(
      workspace.querySelectorAll(
        '.dn-base-ui-text[data-dn-emphasis="tertiary"]',
      ),
      (label) => label.textContent,
    ),
    ["Workspace", "Engineering", "Projects", "Resources"],
  );
  assert.equal(document.querySelectorAll('[role="banner"], header').length, 0);
  assert.doesNotMatch(
    workspace.textContent,
    /Product engineering|Engineering lead/,
  );
  assert.equal(
    workspace.querySelector(
      'nav[aria-label="Resources"] .dn-base-ui-navigation-label',
    ).textContent,
    "Team members",
  );
  const footerItems = workspace.querySelectorAll(
    '[aria-label="Sidebar footer"] .dn-base-ui-navigation-label',
  );
  assert.deepEqual(
    Array.from(footerItems, (item) => item.textContent),
    ["Help center", "Settings"],
  );
  for (const item of workspace.querySelectorAll(
    ".kanban-sidebar-item button",
  )) {
    assert.equal(
      item.getAttribute("data-dn-emphasis"),
      item.getAttribute("aria-current") === "page" ? "secondary" : "primary",
    );
  }
  assert.equal(
    workspace.querySelector('[aria-current="page"][data-selected]').textContent,
    "Board",
  );
  const breadcrumb = document.querySelector('nav[aria-label="Breadcrumb"]');
  assert.equal(breadcrumb.getAttribute("data-dn-size"), "lg");
  assert.deepEqual(
    Array.from(breadcrumb.querySelectorAll("li"), (item) => item.textContent),
    ["Engineering", "Issue tracking", "Engineering board"],
  );
  assert.equal(
    breadcrumb.querySelector('[aria-current="page"]').textContent,
    "Engineering board",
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
  const header = breadcrumb.closest(".kanban-intro");
  assert.equal(header.getAttribute("data-dn-border"), "block-end");
  assert.ok(header.contains(actions));
  const boardSurface = header.nextElementSibling;
  assert.equal(boardSurface.getAttribute("data-dn-depth"), "-1");
  assert.ok(boardSurface.contains(filters));
  assert.ok(boardSurface.querySelector('[aria-label="Board summary"]'));
  assert.ok(boardSurface.contains(board));
  assert.equal(
    filters.querySelectorAll(
      'button[role="combobox"][data-dn-emphasis="tertiary"]',
    ).length,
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
  assert.deepEqual(
    Array.from(
      board.children,
      (child) =>
        child.getAttribute("aria-orientation") ?? child.getAttribute("role"),
    ),
    ["region", "region", "region", "region"],
  );

  const expectedCounts = [24, 7, 8, 24];
  const issueIds = new Set();

  for (const [index, column] of columns.entries()) {
    assert.equal(column.getAttribute("data-dn-depth"), "-1");
    assert.equal(column.getAttribute("data-dn-padding"), "none");
    assert.equal(column.querySelector(":scope > [role='separator']"), null);
    assert.equal(column.querySelectorAll(".dn-base-ui-indicator").length, 1);
    const cards = Array.from(column.querySelectorAll('[role="article"]'));
    assert.equal(cards.length, expectedCounts[index]);
    for (const card of cards) {
      const ticket = card.querySelector('[data-dn-font-family="mono"]');
      const issueId = ticket.textContent;
      assert.match(issueId, /^(API|MOB|WEB|INF)-\d+$/);
      assert.ok(!issueIds.has(issueId), `Duplicate issue ID: ${issueId}`);
      issueIds.add(issueId);
      assert.equal(card.hasAttribute("tabindex"), false);
      assert.equal(card.getAttribute("data-dn-depth"), "1");
      assert.equal(card.querySelector(".dn-base-ui-indicator"), null);
      assert.equal(card.querySelector('[role="separator"]'), null);
      const type = card.querySelector('[role="img"][data-dn-icon-only]');
      assert.match(type.getAttribute("aria-label"), /^(Bug|Feature|Task)$/);
      assert.equal(type.textContent, "");
      assert.ok(type.querySelector('svg[aria-hidden="true"]'));
      const priority = card.querySelector('[aria-label="High priority"]');
      if (priority) {
        assert.equal(priority.getAttribute("role"), "img");
        assert.ok(priority.previousElementSibling.contains(ticket));
      }
      if (issueId === "API-184") assert.ok(priority);
      if (issueId === "MOB-92" || issueId === "INF-63") {
        assert.equal(priority, null);
      }
      assert.ok(
        Array.from(card.querySelectorAll(".dn-base-ui-badge")).every(
          (badge) => !["High", "Normal", "Low"].includes(badge.textContent),
        ),
      );
      const metadata = card.querySelector(".kanban-card-meta");
      assert.equal(
        metadata
          .querySelector(".dn-base-ui-avatar")
          .getAttribute("data-dn-size"),
        "2xs",
      );
      for (const item of metadata.querySelectorAll(
        ".dn-base-ui-text, .dn-base-ui-badge",
      )) {
        assert.equal(item.getAttribute("data-dn-emphasis"), "tertiary");
      }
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
  assert.doesNotMatch(board.textContent, /WIP \d+\/\d+/);
  const summary = document.querySelector('[aria-label="Board summary"]');
  const headingRow = breadcrumb.parentElement;
  assert.equal(headingRow.getAttribute("data-dn-justify"), "between");
  assert.equal(headingRow.firstElementChild, breadcrumb);
  assert.equal(headingRow.lastElementChild, actions);
  assert.equal(filters.nextElementSibling, summary);
  assert.equal(summary.getAttribute("data-dn-justify"), "end");
  assert.deepEqual(
    Array.from(
      summary.querySelectorAll(".dn-base-ui-badge"),
      (badge) => badge.textContent,
    ),
    ["Cycle 18 · Nov 2–13", "63 issues", "24 done", "1 blocked"],
  );
  assert.match(document.body.textContent, /63 issues/);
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
    ["Mira Chen"],
  );
  assert.equal(topBar.querySelector("button, a"), null);
  const copyright = document.querySelector(".onboarding-wizard-footer > span");
  assert.match(copyright.textContent, /© 2026 Aster/);
  assert.equal(copyright.dataset.dnEmphasis, "tertiary");

  const goals = document.querySelector(
    '[role="group"][aria-label="Workspace goals"]',
  );
  assert.ok(goals);
  const choices = [...goals.querySelectorAll('[role="checkbox"]')];
  assert.deepEqual(
    choices
      .filter((choice) => choice.getAttribute("aria-checked") === "true")
      .map((choice) => choice.getAttribute("aria-label")),
    ["Manage projects", "Share knowledge"],
  );
  assert.equal(choices.length, 7);
  assert.equal(goals.getAttribute("data-dn-size"), "md");
  assert.equal(goals.style.gridTemplateColumns, "repeat(2, minmax(0, 1fr))");
  assert.equal(goals.querySelector(".dn-base-ui-checkbox-control"), null);
  for (const choice of choices) {
    assert.ok(choice.matches("[data-dn-choice-card]"));
    assert.notEqual(choice.getAttribute("aria-readonly"), "true");
    assert.ok(
      choice.querySelector(
        ".onboarding-wizard-choice-icon[aria-hidden='true']",
      ),
    );
    // cspell:ignore describedby
    assert.ok(document.getElementById(choice.getAttribute("aria-describedby")));
  }
  assert.deepEqual(
    [...document.querySelectorAll("button")].map(
      (button) => button.textContent,
    ),
    ["Previous", "Next"],
  );
});

test("public examples retain their named surfaces and application content", () => {
  for (const [id, label, content] of [
    ["ai-chat-app", "AI chat example", "Notebook preview"],
    ["code-editor-ide", "IDE command example", "Project files"],
    [
      "metrics-dashboard",
      "Metrics dashboard example",
      "Network and disk metrics",
    ],
    ["stock-trading-tool", "Trading terminal example", "Watch list"],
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
    assert.match(panel, /data-dn-padding="none"/);
  }
});

test("IDE commit history insets and mutes inline commit details", () => {
  const Example =
    examplesModule.getPublicExampleById("code-editor-ide").component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const timeline = document.querySelector('ol[aria-label="Commit history"]');
  assert.equal(timeline?.parentElement?.dataset.dnEmphasis, "tertiary");
  assert.equal(timeline?.parentElement?.dataset.dnPadding, "lg");
  const commitText = timeline?.querySelector("[data-dn-title-pair]");
  const commitTitle = commitText?.querySelector(
    "[data-dn-title-pair-title] > span",
  );

  assert.ok(commitText);
  assert.equal(commitTitle?.dataset.dnEmphasis, "tertiary");
  assert.equal(commitText.getAttribute("data-dn-orientation"), "horizontal");
  assert.equal(
    commitText.querySelector("[data-dn-title-pair-subtitle]").textContent,
    "a7d3f9c · Aug 12",
  );
});

test("IDE editor tabs scroll independently of their actions", () => {
  const Example =
    examplesModule.getPublicExampleById("code-editor-ide").component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const tabList = document.querySelector(
    '[role="tablist"][aria-label="Open buffers"]',
  );
  const scrollArea = tabList.closest(".dn-base-ui-scroll-area-horizontal");
  const actions = document.querySelector('[aria-label="Editor actions"]');

  assert.ok(scrollArea);
  assert.ok(actions);
  assert.equal(scrollArea.contains(actions), false);
});

test("metrics scrolls its body independently of its toolbar and status", () => {
  const Example =
    examplesModule.getPublicExampleById("metrics-dashboard").component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const body = document.querySelector('[role="main"]');
  const viewport = body.closest(".dn-base-ui-scroll-area-viewport");
  const scrollArea = viewport?.closest(".dn-base-ui-scroll-area-both");
  assert.ok(scrollArea);
  assert.equal(scrollArea.parentElement.getAttribute("data-dn-layout"), "grid");
  assert.equal(
    scrollArea.contains(
      document.querySelector('[aria-label="Dashboard toolbar"]'),
    ),
    false,
  );
  assert.equal(
    scrollArea.contains(
      document.querySelector('[aria-label="Metrics dashboard status"]'),
    ),
    false,
  );
});

test("metrics shows a compact requests chart and compares latency by service", () => {
  const Example =
    examplesModule.getPublicExampleById("metrics-dashboard").component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const requests = document.querySelector(
    '.dn-base-ui-chart[aria-label="Requests over the last four hours"]',
  );
  assert.equal(
    requests.style.getPropertyValue("--dn-base-ui-chart-height"),
    "100px",
  );
  const latency = document.querySelector(
    '.dn-base-ui-chart[aria-label="P95 latency by service in milliseconds"]',
  );
  assert.ok(latency);
  assert.ok(latency.textContent.includes("P95 latency by service"));
});

test("metrics shows network utilization and a described disk storage breakdown", () => {
  const Example =
    examplesModule.getPublicExampleById("metrics-dashboard").component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const resources = document.querySelector(
    '[aria-label="Network and disk metrics"]',
  );
  const network = resources.querySelector(
    '[role="meter"][aria-label="Network utilization"]',
  );
  assert.equal(network.getAttribute("aria-valuenow"), "620");
  assert.equal(network.getAttribute("aria-valuemax"), "1000");
  assert.equal(
    network.getAttribute("aria-valuetext"),
    "620 Mbps of 1,000 Mbps capacity (62%)",
  );
  assert.ok(resources.textContent.includes("620"));
  assert.ok(resources.textContent.includes("Mbps"));

  const disk = [...resources.querySelectorAll('[role="meter"]')].find(
    (meter) =>
      document.getElementById(meter.getAttribute("aria-labelledby"))
        ?.textContent === "Disk storage",
  );
  assert.equal(disk.getAttribute("aria-valuenow"), "652");
  assert.equal(disk.getAttribute("aria-valuemax"), "1000");
  assert.equal(disk.getAttribute("aria-valuetext"), "760 GB / 1 TB");
  const breakdown = document.getElementById(
    disk.getAttribute("aria-describedby"),
  );
  assert.ok(breakdown.matches(".dn-base-ui-legend"));
  assert.equal(breakdown.getAttribute("aria-label"), "Disk storage breakdown");
  const segmentColors = Array.from(
    disk.querySelectorAll("[data-dn-meter-fill]"),
    (segment) => segment.style.background,
  );
  const legendColors = Array.from(
    breakdown.querySelectorAll("[data-dn-legend-color]"),
    (marker) => marker.getAttribute("data-dn-legend-color"),
  );
  assert.deepEqual(
    segmentColors,
    legendColors.map(
      (color) => `var(--dn-color-chart-series-${color.slice(6)})`,
    ),
  );
  assert.deepEqual(
    [...breakdown.querySelectorAll(".dn-base-ui-legend-item")].map((item) => ({
      color: item
        .querySelector(".dn-base-ui-indicator")
        .getAttribute("data-dn-legend-color"),
      title: item.querySelector(".dn-base-ui-legend-item-title").textContent,
      value: item
        .querySelector(".dn-base-ui-legend-item-subtitle")
        .textContent.trim(),
    })),
    [
      { color: "chart-1", title: "Data", value: "480 GB" },
      { color: "chart-2", title: "Backups", value: "160 GB" },
      { color: "chart-3", title: "Logs", value: "12 GB" },
    ],
  );
  assert.equal(resources.querySelectorAll('[role="meter"]').length, 2);
});

test("IDE outlines the workspace and pads the terminal toolbar", () => {
  const { document } = new JSDOM(
    renderToStaticMarkup(createElement(IdeExample)),
  ).window;
  const workspace = document.querySelector(
    ".dn-base-ui-window-body > [data-dn-border]",
  );
  assert.equal(workspace.getAttribute("data-dn-border"), "border");
  for (const label of [
    "Workspace views",
    "Project files",
    "Editor",
    "Agent chat",
    "IDE status",
  ]) {
    assert.ok(workspace.querySelector(`[aria-label="${label}"]`));
  }
  assert.ok(document.querySelector('[aria-label="IDE toolbar"]'));
  assert.equal(workspace.querySelector('[aria-label="IDE toolbar"]'), null);

  const toolbar = workspace.querySelector(".ide-terminal-toolbar");
  assert.equal(toolbar.getAttribute("data-dn-padding"), "sm");
  assert.ok(toolbar.querySelector('[role="tablist"]'));
  assert.ok(toolbar.querySelector('[aria-label="New terminal"]'));
});

test("IDE aligns collaboration status right and softens terminal actions", () => {
  const Example =
    examplesModule.getPublicExampleById("code-editor-ide").component;
  const { document, getComputedStyle } = new JSDOM(
    renderToStaticMarkup(createElement(Example)),
  ).window;
  const styles = document.createElement("style");
  styles.textContent = readFileSync(
    new URL("./apps/example-app-root.css", import.meta.url),
    "utf8",
  );
  document.head.append(styles);
  const status = document.querySelector('[aria-label="IDE status"]');
  const statusEnd = status.lastElementChild;
  assert.equal(getComputedStyle(statusEnd).justifySelf, "end");
  assert.equal(statusEnd.textContent, "Live collabConnect");
  assert.ok(statusEnd.querySelector('[aria-label="Notifications"]'));

  const terminal = document.querySelector(
    '[role="region"][aria-label="Terminal"]',
  );
  const actions = [...terminal.querySelectorAll('button:not([role="tab"])')];
  assert.deepEqual(
    actions.map((button) => button.getAttribute("aria-label")),
    [
      "New terminal",
      "Split terminal",
      "Kill terminal",
      "Terminal layout",
      "More terminal actions",
    ],
  );
  assert.ok(
    actions.every((button) => button.dataset.dnEmphasis === "secondary"),
  );
});

test("IDE chat emphasizes sending over model selection", () => {
  const Example =
    examplesModule.getPublicExampleById("code-editor-ide").component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const composer = document.querySelector('[aria-label="Ask agent"]').form;
  const modelPicker = composer.querySelector('button[role="combobox"]');
  const sendButton = composer.querySelector('[aria-label="Send message"]');

  assert.equal(modelPicker.dataset.dnEmphasis, "tertiary");
  assert.equal(sendButton.dataset.dnEmphasis, "primary");
});

test("map explorer positions its floating controls around the map", () => {
  const Example = examplesModule.allExamples.find(
    (example) => example.id === "map-explorer",
  ).component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const overlayFor = (selector) =>
    document.querySelector(selector).closest(".dn-base-ui-canvas-overlay");

  assert.equal(
    document.querySelector('[aria-label="Search places"]').dataset.dnSize,
    "lg",
  );
  assert.equal(
    document.querySelector('[aria-label="Search map"]').dataset.dnSize,
    "lg",
  );
  assert.equal(
    overlayFor('[aria-label="Search places"]').dataset.position,
    "top-right",
  );
  assert.equal(document.querySelector('[aria-label="Directions"]'), null);
  const mapType = document.querySelector(".dn-base-ui-select-trigger");
  assert.equal(
    document.getElementById(mapType.getAttribute("aria-labelledby"))
      .textContent,
    "Map type",
  );
  const scale = overlayFor(".dn-base-ui-map-scale");
  const layerPicker = mapType.closest(".dn-base-ui-canvas-overlay");
  assert.equal(scale.dataset.surface, "transparent");
  assert.equal(scale.dataset.position, "bottom-left");
  assert.equal(layerPicker.dataset.position, "top-left");
  const tools = document.querySelector(
    '[role="group"][aria-label="Map tools"]',
  );
  const toolOverlay = tools.closest(".dn-base-ui-canvas-overlay");
  assert.equal(toolOverlay.dataset.position, "bottom");
  assert.equal(toolOverlay.getAttribute("data-dn-padding"), "md");
  assert.equal(tools.dataset.dnSize, "xl");
  assert.deepEqual(
    Array.from(tools.querySelectorAll("button"), (button) =>
      button.getAttribute("aria-label"),
    ),
    ["Pointer tool", "Grab tool", "Pen tool"],
  );
  const compass = overlayFor(".dn-base-ui-map-compass");
  const stack = compass.parentElement;
  assert.equal(stack.dataset.position, "bottom-right");
  const zoom = overlayFor('[aria-label="Zoom in"]');
  assert.equal(zoom, overlayFor('[aria-label="Zoom out"]'));
  const zoomIn = zoom.querySelector('[aria-label="Zoom in"]');
  const zoomOut = zoom.querySelector('[aria-label="Zoom out"]');
  const zoomSlider = zoom.querySelector('input[type="range"]');
  assert.ok(zoomSlider);
  assert.equal(zoomSlider.getAttribute("aria-orientation"), "vertical");
  assert.equal(
    document
      .getElementById(zoomSlider.getAttribute("aria-labelledby"))
      .textContent.trim(),
    "Zoom",
  );
  const sliderRoot = zoomSlider.closest(".dn-base-ui-slider");
  assert.equal(sliderRoot.querySelector(".dn-base-ui-slider-indicator"), null);
  assert.equal(zoomIn.nextElementSibling, sliderRoot);
  assert.equal(sliderRoot.nextElementSibling, zoomOut);
  assert.equal(zoomIn.parentElement.dataset.dnOrientation, "vertical");
  assert.deepEqual(
    Array.from(
      zoom.querySelectorAll("button"),
      (button) => button.dataset.dnSize,
    ),
    ["lg", "lg"],
  );
  assert.notEqual(zoom, compass);
  const viewControl = overlayFor('[aria-label="3D view off"]');
  assert.notEqual(viewControl, zoom);
  assert.deepEqual(
    Array.from(viewControl.querySelectorAll("button"), (button) =>
      button.getAttribute("aria-label"),
    ),
    ["3D view off"],
  );
  const locationButton = document.querySelector(
    'button[aria-label="Current location"]',
  );
  assert.equal(locationButton.dataset.dnSize, "lg");
  const location = locationButton.closest(".dn-base-ui-canvas-overlay");
  assert.equal(stack.firstElementChild, compass);
  assert.equal(compass.nextElementSibling, location);
  assert.equal(location.nextElementSibling, zoom);
  assert.equal(zoom.nextElementSibling, viewControl);
  assert.equal(stack.lastElementChild, viewControl);
  assert.equal(viewControl.dataset.dnPadding, "none");
  const buttonDot = locationButton.querySelector(
    '[aria-hidden="true"] .dn-base-ui-map-location-dot',
  );
  assert.equal(buttonDot.dataset.dnSize, "sm");
  assert.equal(
    buttonDot.querySelector(
      ".dn-base-ui-map-location-dot-accuracy, .dn-base-ui-map-location-dot-pulse",
    ),
    null,
  );
  assert.doesNotMatch(
    document.body.textContent,
    /Atlas|Map layers|Illustrative city|Sample places|A day by the water|Your weekend collection|RestaurantsCoffee/,
  );
});

test("map explorer presents nine unnumbered places with status badges", () => {
  const Example = examplesModule.allExamples.find(
    (example) => example.id === "map-explorer",
  ).component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const sidebar = document.querySelector('[aria-label="Saved places"]');
  const tabs = sidebar.querySelector('[role="tablist"]');
  assert.equal(tabs.dataset.dnTabsStyle, "underline");
  assert.deepEqual(
    Array.from(tabs.querySelectorAll('[role="tab"]'), (tab) => tab.textContent),
    ["Saved", "Recent"],
  );
  assert.equal(tabs.querySelector("svg"), null);
  assert.equal(
    tabs.querySelector('[role="tab"][aria-selected="true"]').textContent,
    "Saved",
  );
  const newRoute = sidebar.querySelector('button[aria-label="New route"]');
  assert.ok(newRoute);
  assert.equal(newRoute.dataset.dnEmphasis, "secondary");
  assert.ok(newRoute.querySelector("svg.lucide-plus"));
  const timeline = sidebar.querySelector('ol[aria-label="Saved places list"]');
  assert.ok(timeline);
  const places = [...timeline.querySelectorAll("li")];

  assert.deepEqual(
    places.map(
      (place) => place.querySelector(".dn-base-ui-timeline-title").textContent,
    ),
    [
      "Harbor coffee",
      "The glasshouse",
      "Garden square",
      "North pier",
      "Harbor park",
      "Old port market",
      "Maritime museum",
      "Dock street bakery",
      "Harbor ferry",
    ],
  );
  assert.deepEqual(
    places
      .slice(0, 4)
      .map(
        (place) =>
          place.querySelector(".dn-base-ui-timeline-subtitle").textContent,
      ),
    [
      "Coffee & breakfast · 4.9 · Opens at 7 am",
      "Seasonal dining · 4.8 · Waterfront terrace",
      "Park & gardens · Open now · Free entry",
      "Scenic viewpoint · 12 min walk · Sunset spot",
    ],
  );
  assert.deepEqual(
    places.map((place) => place.querySelector(".dn-base-ui-badge").textContent),
    [
      "Open",
      "Book ahead",
      "Free entry",
      "Open",
      "Free entry",
      "Weekends",
      "Tickets",
      "Open",
      "On time",
    ],
  );
  assert.doesNotMatch(sidebar.textContent, /0[1-4](?:Harbor|The|Garden|North)/);
});

test("map explorer shows a waterfront map with a route and named places", () => {
  const Example = examplesModule.allExamples.find(
    (example) => example.id === "map-explorer",
  ).component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const map = document.querySelector(
    'svg[aria-label="Illustrative waterfront street map"]',
  );

  assert.ok(map.querySelector('path[aria-label="Selected route"]'));
  assert.match(map.textContent, /Harbor bay/);
  assert.match(map.textContent, /Harbor park/);
  assert.match(map.textContent, /North pier/);
  const mapDot = map.querySelector(
    '.dn-base-ui-map-location-dot[aria-label="Current location"]',
  );
  assert.equal(mapDot.dataset.dnSize, "xl");
  assert.equal(
    mapDot
      .querySelector(".dn-base-ui-map-location-dot-accuracy circle")
      .getAttribute("r"),
    "47.5",
  );
  assert.ok(mapDot.querySelector(".dn-base-ui-map-location-dot-pulse"));

  const piers = map.querySelector(".map-example-piers");
  const shoreline = map.querySelector(".map-example-land");
  assert.equal(piers.children.length, 5);
  for (const pier of piers.children) {
    assert.equal(pier.localName, "rect");
    assert.match(pier.getAttribute("transform"), /^rotate\(-?\d+ \d+ \d+\)$/);
  }
  assert.equal(piers.nextElementSibling, shoreline);
});

test("video-editor shows the selected shot at the initial program timecode", () => {
  const { component: Editor } =
    examplesModule.getPublicExampleById("video-editor");
  const videoEditor = new JSDOM(renderToStaticMarkup(createElement(Editor)))
    .window.document;
  const header = videoEditor.querySelector('[aria-label="Window toolbar"]');
  for (const label of ["Home", "Undo", "Redo", "Help", "Sidebar"]) {
    assert.ok(header?.querySelector(`button[aria-label="${label}"]`), label);
  }
  const resources = videoEditor.querySelector(
    '[role="tablist"][aria-label="Editing resources"]',
  );
  assert.equal(
    resources?.querySelector('[role="tab"][aria-selected="true"]')?.textContent,
    "Media",
  );
  assert.ok(videoEditor.querySelector('[role="list"][aria-label="Library"]'));
  assert.ok(
    videoEditor.querySelector('[role="list"][aria-label="Project files"]'),
  );
  const monitor = videoEditor.querySelector(
    'video[muted][playsInline][aria-label="Video preview"]',
  );
  assert.ok(monitor?.getAttribute("poster"));
  const selectedShot = videoEditor.querySelector(
    'button[aria-label="Select Ring road"][aria-pressed="true"] img',
  );
  assert.equal(
    selectedShot?.getAttribute("src"),
    monitor.getAttribute("poster"),
  );
  const transport = videoEditor.querySelector(
    '[aria-label="Program monitor"] [aria-label="Preview transport controls"]',
  );
  for (const label of [
    "Go to beginning",
    "Rewind",
    "Play",
    "Fast-forward",
    "Go to end",
  ]) {
    assert.ok(transport?.querySelector(`button[aria-label="${label}"]`), label);
  }
  const editTools = videoEditor.querySelector('[aria-label="Timeline tools"]');
  assert.equal(
    editTools?.querySelector('[aria-label="Timeline zoom percentage"]')
      ?.textContent,
    "100%",
  );
  const timing = videoEditor.querySelector('[aria-label="Timeline timing"]');
  assert.equal(
    timing?.querySelector('output[aria-label="Program timecode"]')?.value,
    "00:00:14:08",
  );
  assert.equal(
    timing.querySelector('[aria-label="Sequence duration"]')?.textContent,
    "00:00:36:00",
  );
  const footer = videoEditor.querySelector('[aria-label="Sequence format"]');
  for (const detail of ["16:9", "3840 × 2160", "24 fps"]) {
    assert.ok(footer.textContent.includes(detail), `Missing ${detail}`);
  }
  assert.match(videoEditor.body.textContent, /Voiceover/);
});

test("examples retain named controls and semantic content", () => {
  const markupFor = (id) => {
    const Example = examplesModule.allExamples.find(
      (example) => example.id === id,
    ).component;
    return renderToStaticMarkup(createElement(Example));
  };
  const map = markupFor("map-explorer");
  assert.match(map, /aria-label="Map explorer example"/);
  assert.match(map, /aria-label="Harbor district map"/);
  const design = markupFor("design-editor");
  assert.match(design, /aria-label="Design editor example"/);
  assert.match(design, /aria-label="Properties sidebar"/);
  assert.equal(examplesModule.getPublicExampleById("map-explorer"), undefined);

  const daw = markupFor("digital-audio-workstation");
  assert.match(daw, /aria-label="Audio workstation DAW example"/);
  assert.match(daw, /aria-label="Transport controls"/);
  assert.match(daw, /aria-label="Track list"/);
  assert.match(daw, /aria-label="Mixer"/);
  assert.match(daw, /aria-label="Effects chain"/);
  assert.match(daw, /aria-label="Select Drums"/);

  const content = markupFor("content-dashboard-cms");
  assert.match(
    content,
    /<div[^>]*aria-label="Content dashboard CMS example"[^>]*role="region"/,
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
  assert.match(database, /20 of 1,248 rows/);
  assert.match(database, /Mateo Rivera/);
  assert.match(database, /aria-label="AND conditions"/);
  assert.deepEqual(
    Array.from(
      database.matchAll(/<span[^>]*>(SELECT|FROM|WHERE|AND)<\/span>/g),
      ([, keyword]) => keyword,
    ),
    ["SELECT", "FROM", "WHERE", "AND", "AND"],
  );
  assert.doesNotMatch(database, /aria-label="Close"/);
  assert.match(database, /aria-label="Row details"[\s\S]*?>Export<\/button>/);
  assert.match(
    database,
    /aria-label="Row details"[\s\S]*?<form[\s\S]*?Customer ID[\s\S]*?<button[^>]*type="submit"[^>]*>Save<\/button>/,
  );
  assert.match(database, /aria-label="Results pagination"/);
});

test("database saved queries keep both activity states selectable", () => {
  const { component: Example } = examplesModule.getExampleById(
    "database-administration",
  );
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const queries = document.querySelector('[aria-label="Saved queries"]');
  const buttons = [...queries.querySelectorAll("button")];

  assert.deepEqual(
    buttons.map((button) => button.textContent),
    ["Active customers", "Monthly revenue", "Recent orders"],
  );
  assert.ok(buttons.every((button) => !button.disabled));
  assert.deepEqual(
    buttons.map((button) => button.tabIndex),
    [0, -1, -1],
  );
  assert.ok(
    buttons.every((button) =>
      button.querySelector('[data-dn-indicator-style="dot"]'),
    ),
  );
  assert.ok(buttons.some((button) => button.getAttribute("aria-describedby")));
  assert.ok(buttons.some((button) => !button.getAttribute("aria-describedby")));
});

test("design editor groups its controls around a single landscape frame", () => {
  const Example = examplesModule.allExamples.find(
    (example) => example.id === "design-editor",
  ).component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;

  const sidebar = document.querySelector('[aria-label="Layers sidebar"]');
  assert.match(sidebar.textContent, /Website illustrations/);
  assert.equal(sidebar.getAttribute("data-dn-padding"), "none");
  assert.equal(sidebar.getAttribute("data-dn-gap"), "none");
  const pages = sidebar.querySelector('[aria-label="Pages"]');
  const layers = sidebar.querySelector('[aria-label="Layers"]');
  assert.deepEqual(
    Array.from(sidebar.querySelectorAll(':scope > [role="group"]'), (panel) =>
      panel.getAttribute("aria-label"),
    ),
    ["Pages", "Layers"],
  );
  assert.deepEqual(
    Array.from(sidebar.firstElementChild.querySelectorAll("button"), (button) =>
      button.getAttribute("aria-label"),
    ),
    ["File options"],
  );
  for (const section of [pages, layers]) {
    assert.ok(section.querySelector(".dn-base-ui-scroll-area-viewport"));
    assert.equal(section.getAttribute("data-dn-border"), "none");
    assert.equal(
      section.previousElementSibling.getAttribute("role"),
      "separator",
    );
  }
  for (const [panel, firstAction, addAction] of [
    [pages, "Search pages", "Add page"],
    [layers, "Collapse all layers", "Add layer"],
  ]) {
    const action = panel.querySelector(`button[aria-label="${firstAction}"]`);
    assert.ok(action?.querySelector("svg"));
    assert.equal(
      action.nextElementSibling.getAttribute("aria-label"),
      addAction,
    );
  }
  assert.deepEqual(
    Array.from(pages.querySelectorAll(".dn-base-ui-list-item"), (page) =>
      page.textContent.trim(),
    ),
    ["Exploration", "Website", "Components"],
  );
  const currentPage = pages.querySelector('[aria-current="page"]');
  assert.equal(currentPage.textContent, "Website");
  assert.equal(pages.querySelector(".dn-base-ui-indicator"), null);
  const layerTree = layers.querySelector('[aria-label="Design layers"]');
  assert.ok(layerTree);
  for (const row of layerTree.querySelectorAll(".dn-base-ui-tree-row")) {
    assert.equal(row.getAttribute("data-dn-emphasis"), "primary");
    assert.equal(row.hasAttribute("data-dn-depth"), false);
  }

  const frame = document.querySelector(".design-example-frame");
  assert.equal(frame.childElementCount, 1);
  assert.equal(
    frame.firstElementChild.getAttribute("aria-label"),
    "Illustrated mountain landscape",
  );
  assert.match(frame.parentElement.textContent, /Desktop · 1440 × 1024/);

  const inspector = document.querySelector('[aria-label="Properties sidebar"]');
  assert.ok(
    inspector.querySelector(
      '[aria-label="Present design"] svg[fill="currentColor"]',
    ),
  );
  const publish = Array.from(inspector.querySelectorAll("button")).find(
    (button) => button.textContent === "Publish",
  );
  assert.equal(publish.textContent, "Publish");
  const share = publish.previousElementSibling;
  assert.equal(share.textContent, "Share");
  assert.equal(publish.getAttribute("data-dn-emphasis"), "primary");
  assert.ok(publish.querySelector("svg"));
  const inspectorMode = inspector.querySelector(
    '[aria-label="Inspector mode"]',
  );
  assert.deepEqual(
    Array.from(
      inspectorMode.querySelectorAll('[role="tab"]'),
      (tab) => tab.textContent,
    ),
    ["Design", "Prototype"],
  );
  assert.equal(
    inspectorMode.querySelector('[role="tab"][aria-selected="true"]')
      .textContent,
    "Design",
  );
  const sections = Array.from(
    inspector.querySelectorAll(':scope > [role="group"]'),
  );
  assert.deepEqual(
    sections.map((section) => section.getAttribute("aria-label")),
    ["Position", "Layout", "Appearance", "Fill", "Stroke", "Effects", "Export"],
  );
  for (const paint of ["Fill", "Stroke"]) {
    const section = inspector.querySelector(`[aria-label="${paint}"]`);
    const name = paint.toLowerCase();
    const visibility = section.querySelector(
      `button[aria-label="Hide ${name}"]`,
    );
    const color = section.querySelector(
      `textarea[aria-label="${paint} color"]`,
    );
    assert.ok(visibility.querySelector("svg"));
    assert.equal(
      visibility.nextElementSibling.querySelector("rect").getAttribute("fill"),
      color.value,
    );
    assert.ok(section.querySelector(`button[aria-label="Remove ${name}"] svg`));
  }
  const strokeWidth = inspector.querySelector(
    '[aria-label="Stroke"] input[aria-label="Stroke width"]',
  );
  assert.equal(strokeWidth.value, "1");
  assert.equal(strokeWidth.nextElementSibling?.textContent, "px");
  for (const section of sections) {
    assert.equal(
      section.previousElementSibling.getAttribute("role"),
      "separator",
    );
  }
  assert.deepEqual(
    Array.from(
      inspector.querySelectorAll(
        '[data-dn-field-orientation="horizontal"] label',
      ),
      (label) => label.textContent,
    ),
    ["X", "Y", "W", "H", "Opacity"],
  );
  assert.doesNotMatch(sections[1].textContent, /Resizing/);
  const resizing = sections[1].querySelector(".dn-base-ui-toggle-group");
  assert.equal(resizing?.getAttribute("aria-label"), "Resizing");
  const modes = Array.from(resizing?.querySelectorAll("button") ?? []);
  assert.deepEqual(
    modes.map((mode) => [
      mode.getAttribute("aria-label"),
      mode.getAttribute("aria-pressed"),
    ]),
    [
      ["Fixed size", "true"],
      ["Hug contents", "false"],
      ["Fill container", "false"],
    ],
  );
  for (const mode of modes) {
    assert.ok(mode.querySelector("svg"));
    assert.equal(mode.textContent, "");
  }
  const labels = Array.from(inspector.querySelectorAll("label"));
  for (const [name, value, unit] of [
    ["X", 0, "px"],
    ["Y", 80, "px"],
    ["W", 1440, "px"],
    ["H", 1024, "px"],
    ["Opacity", 100, "%"],
  ]) {
    const input = labels.find((label) => label.textContent === name)?.control;
    assert.equal(input?.value, new Intl.NumberFormat().format(value));
    assert.ok(input.readOnly);
    assert.equal(input.nextElementSibling?.textContent, unit);
  }
  const opacityBounds = sections[2].querySelector('input[type="number"]');
  assert.equal(opacityBounds?.min, "0");
  assert.equal(opacityBounds.max, "100");

  const inputs = inspector.querySelectorAll(
    '.dn-base-ui-input, .dn-base-ui-input-frame, textarea, [role="combobox"]',
  );
  assert.equal(inputs.length, 12);
  for (const input of inputs) {
    assert.equal(input.closest("[data-dn-size]").dataset.dnSize, "sm");
  }

  const tools = document.querySelector('[data-position="bottom"]');
  assert.equal(tools.getAttribute("data-dn-padding"), "md");
  assert.equal(tools.firstElementChild.dataset.dnGap, "xs");
  assert.equal(tools.querySelectorAll('button svg[width="20"]').length, 7);
});

test("trading combines watch list data in a single table", () => {
  const Example =
    examplesModule.getPublicExampleById("stock-trading-tool").component;
  const markup = renderToStaticMarkup(createElement(Example));
  const { document } = new JSDOM(markup).window;
  const watchList = document.querySelector('[aria-label="Watch list"]');

  assert.equal(watchList.querySelectorAll("table").length, 1);
  const tableContent = watchList.querySelector(
    ".stock-trading-watch-list-content",
  );
  assert.equal(watchList.getAttribute("data-dn-border"), "border");
  assert.ok(tableContent.querySelector("table"));
  assert.equal(tableContent.getAttribute("data-dn-padding"), "md");
  assert.deepEqual(
    Array.from(
      watchList.querySelectorAll("th"),
      (header) => header.textContent,
    ),
    ["Symbol", "Company", "Price", "Trend", "Change"],
  );
  const rows = [...watchList.querySelectorAll("tbody tr")];
  const symbols = rows.map((row) => row.cells[0].textContent);
  assert.equal(symbols.length, 52);
  assert.deepEqual(symbols.slice(26, 29), ["APEX", "DUNE", "VELA"]);
  for (const [index, row] of rows.entries()) {
    assert.ok(
      row.cells[3].querySelector(
        `[aria-label="${symbols[index]} intraday trend"]`,
      ),
    );
  }
  assert.equal(new Set(symbols).size, symbols.length);

  const [aster, north] = rows;
  assert.equal(aster.getAttribute("aria-current"), "true");
  assert.equal(aster.cells[0].textContent, "ASTER");
  assert.equal(watchList.querySelectorAll('[aria-current="true"]').length, 1);
  assert.equal(aster.cells[1].textContent, "Aster Labs");
  assert.equal(
    aster.cells[2].querySelector(".dn-base-ui-stat-value").textContent,
    "$184.20",
  );
  assert.ok(
    aster.cells[3].querySelector(
      '.stock-trading-sparkline > [aria-label="ASTER intraday trend"]',
    ),
  );
  assert.equal(
    aster.cells[4].querySelector(
      '[data-dn-color="success"] .dn-base-ui-stat-value',
    ).textContent,
    "+1.4%",
  );
  assert.equal(
    north.cells[4].querySelector(
      '[data-dn-color="destructive"] .dn-base-ui-stat-value',
    ).textContent,
    "-0.6%",
  );
});

test("trading places the news table and featured article together below the charts", () => {
  const Example =
    examplesModule.getPublicExampleById("stock-trading-tool").component;
  const markup = renderToStaticMarkup(createElement(Example));
  const { document } = new JSDOM(markup).window;
  const main = document.querySelector('[role="main"]');
  const chart = main.querySelector('[aria-label="Aster Labs price chart"]');
  const news = main.querySelector('[aria-label="Market news"]');
  const list = news.firstElementChild;
  const article = news.querySelector('[role="article"]');
  const headline = list.querySelector("tbody tr td");

  assert.equal(chart.nextElementSibling, news);
  assert.equal(list.nextElementSibling, article);
  assert.equal(
    list.getAttribute("data-dn-border"),
    "block-start block-end inline-start inline-end",
  );
  assert.equal(
    article.getAttribute("data-dn-border"),
    "block-start block-end inline-start inline-end",
  );
  assert.equal(list.querySelectorAll("tbody tr").length, 8);
  assert.equal(article.querySelector("h2").textContent, headline.textContent);
  assert.equal(document.querySelector('[aria-label="Positions"]'), null);
  assert.equal(document.querySelectorAll('[role="complementary"]').length, 1);
});

test("all status content inherits tertiary emphasis", () => {
  for (const { component: Example, examplePath, statusAriaLabel } of [
    {
      component: StockTradingExample,
      examplePath: "/src/apps/stock-trading-tool/StockTradingExample.tsx",
      statusAriaLabel: "Trading status",
    },
    {
      component: MetricsDashboardExample,
      examplePath: "/src/apps/metrics-dashboard/MetricsDashboardExample.tsx",
      statusAriaLabel: "Metrics dashboard status",
    },
    {
      component: ContentDashboardExample,
      examplePath:
        "/src/apps/content-dashboard-cms/ContentDashboardExample.tsx",
      statusAriaLabel: "Content dashboard status",
    },
    {
      component: DawExample,
      examplePath: "/src/apps/digital-audio-workstation/DawExample.tsx",
      statusAriaLabel: "DAW status",
    },
    {
      component: IdeExample,
      examplePath: "/src/apps/code-editor-ide/IdeExample.tsx",
      statusAriaLabel: "IDE status",
    },
  ]) {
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
      "tertiary",
      `${examplePath} puts its status toolbar inside tertiary emphasis`,
    );
    assert.equal(
      status.hasAttribute("data-dn-emphasis"),
      false,
      `${examplePath} status toolbar inherits its parent emphasis`,
    );
    assert.equal(
      status.querySelectorAll('[data-dn-emphasis="tertiary"]').length,
      0,
      `${examplePath} only sets tertiary emphasis on its status bar parent`,
    );
    assert.equal(
      status.hasAttribute("data-dn-depth"),
      false,
      `${examplePath} status toolbar inherits its parent depth`,
    );
    dom.window.close();
  }
});

test("public planting console shows the field, sample readings, and blocked row", () => {
  const example = examplesModule.getPublicExampleById("agriculture-planting");
  assert.equal(example, examplesModule.getExampleById("agriculture-planting"));
  const { document } = new JSDOM(
    renderToStaticMarkup(createElement(example.component)),
  ).window;
  const console = document.querySelector(
    '[aria-label="Planting console example"]',
  );
  assert.ok(console);
  assert.ok(console.querySelector('[aria-label="North field planting map"]'));
  for (const label of [
    "Field boundary",
    "Completed planting passes",
    "Planned guidance passes",
    "Tractor and 16-row planter",
  ]) {
    assert.ok(console.querySelector(`[aria-label="${label}"]`));
  }
  assert.match(console.textContent, /5.2.*mph/);
  assert.match(console.textContent, /68.*%/);
  const progress = console.querySelector('[role="progressbar"]');
  assert.equal(progress.getAttribute("aria-valuenow"), "62");
  const rows = console.querySelector('[aria-label="Planter row health"]');
  assert.equal(rows.querySelectorAll('[role="listitem"]').length, 16);
  assert.equal(
    rows.querySelectorAll('[aria-label$="planting normally"]').length,
    15,
  );
  assert.ok(rows.querySelector('[aria-label="Row 7, blocked"]'));
  assert.equal(
    console.querySelector('[aria-label="Seed system"] [role="status"]'),
    null,
  );
  assert.equal(console.querySelectorAll("video, iframe").length, 0);
  assert.equal(console.querySelectorAll("img").length, 3);
  assert.ok(
    console.querySelector(
      'img[alt="View from a tractor cab looking across a furrowed field"]',
    ),
  );
  assert.ok(
    console.querySelector(
      'img[alt="Rear view from a tractor seat looking back at a red seed drill"]',
    ),
  );
  assert.ok(
    console.querySelector(
      'img[alt="Side view of red planter row units beside a furrowed field"]',
    ),
  );
  assert.equal(
    console
      .querySelector('[aria-label="Tractor position"]')
      .getAttribute("role"),
    "img",
  );
});

test("employee directory is available through internal lookups", () => {
  const employeeDirectory = examplesModule.getExampleById("employee-directory");
  assert.equal(employeeDirectory.title, "Employee directory");
  assert.equal(
    examplesModule.getPublicExampleById("employee-directory"),
    undefined,
  );
  assert.equal(
    examplesModule.publicExamples.includes(employeeDirectory),
    false,
  );
});

test("the document editor is discoverable and registered for public previews", async () => {
  const example = examplesModule.getExampleById("document-editor");
  assert.ok(example);
  assert.equal(example.secret, undefined);
  assert.equal(examplesModule.getPublicExampleById("document-editor"), example);
  assert.equal(examplesModule.publicExamples.includes(example), true);
  const { publicExampleComponents } = await import("./publicApps");
  assert.equal(publicExampleComponents["document-editor"], example.component);
});

test.each([
  "home-automation",
  "content-dashboard-cms",
  "settings-page",
  "onboarding-wizard",
  "saas-login",
  "map-explorer",
  "precipitation-dashboard",
  "employee-directory",
  "election-night",
  "protolang",
])("%s remains private", async (id) => {
  const example = examplesModule.getExampleById(id);
  assert.ok(example);
  assert.equal(example.secret, true);
  assert.equal(examplesModule.getPublicExampleById(id), undefined);
  assert.equal(examplesModule.publicExamples.includes(example), false);
  const { publicExampleComponents } = await import("./publicApps");
  assert.equal(publicExampleComponents[id], undefined);
});

test("the file browser is discoverable and registered for public previews", async () => {
  const example = examplesModule.getExampleById("file-browser");
  assert.ok(example);
  assert.equal(example.secret, undefined);
  assert.equal(examplesModule.getPublicExampleById("file-browser"), example);
  assert.equal(examplesModule.publicExamples.includes(example), true);
  const { publicExampleComponents } = await import("./publicApps");
  assert.equal(publicExampleComponents["file-browser"], example.component);
});

test("Browser DevTools is discoverable and registered for public previews", async () => {
  const example = examplesModule.getExampleById("browser-devtools");
  assert.ok(example);
  assert.equal(example.secret, undefined);
  assert.equal(
    examplesModule.getPublicExampleById("browser-devtools"),
    example,
  );
  assert.equal(examplesModule.publicExamples.includes(example), true);
  const { publicExampleComponents } = await import("./publicApps");
  assert.equal(publicExampleComponents["browser-devtools"], example.component);
});
