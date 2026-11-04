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
      { id: "map-explorer", secret: true },
      { id: "design-editor", secret: true },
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
    "MapExplorerExample.tsx",
    "DesignEditorExample.tsx",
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

test("map explorer separates its floating controls and enlarges map search", () => {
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
  assert.equal(document.querySelector('[aria-label="Directions"]'), null);
  const newRoute = Array.from(document.querySelectorAll("button")).find(
    (button) => button.textContent.trim() === "New Route",
  );
  assert.ok(newRoute);
  assert.equal(newRoute.querySelector("svg"), null);
  const mapType = document.querySelector(".dn-base-ui-select-trigger");
  assert.equal(
    document.getElementById(mapType.getAttribute("aria-labelledby"))
      .textContent,
    "Map type",
  );
  const scale = overlayFor(".dn-base-ui-map-scale");
  const layerPicker = mapType.closest(".dn-base-ui-canvas-overlay");
  assert.equal(scale.dataset.surface, "transparent");
  assert.equal(scale.parentElement.dataset.position, "bottom-left");
  assert.equal(scale.nextElementSibling, layerPicker);
  const tools = document.querySelector(
    '[role="group"][aria-label="Map tools"]',
  );
  const toolOverlay = tools.closest(".dn-base-ui-canvas-overlay");
  assert.equal(toolOverlay.dataset.position, "bottom");
  assert.equal(toolOverlay.hasAttribute("data-dn-padding"), false);
  assert.equal(tools.dataset.dnSize, "xl");
  assert.deepEqual(
    Array.from(tools.querySelectorAll("button"), (button) =>
      button.getAttribute("aria-label"),
    ),
    ["Pointer tool", "Grab tool", "Orbit tool", "Pen tool"],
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
  assert.equal(compass.nextElementSibling, viewControl);
  assert.equal(viewControl.nextElementSibling, zoom);
  assert.equal(zoom.nextElementSibling, location);
  assert.equal(stack.lastElementChild, location);
  assert.equal(viewControl.dataset.dnPadding, "false");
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
  assert.match(document.body.textContent, /New Route/);
  assert.doesNotMatch(
    document.body.textContent,
    /Atlas|Map layers|Illustrative city|Sample places/,
  );
});

test("map explorer presents nine unnumbered places with status badges", () => {
  const Example = examplesModule.allExamples.find(
    (example) => example.id === "map-explorer",
  ).component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;
  const sidebar = document.querySelector('[aria-label="Saved places"]');
  const places = [...sidebar.querySelectorAll(".dn-base-ui-list-item")];

  assert.deepEqual(
    places.map(
      (place) => place.querySelector(".dn-base-ui-list-item-title").textContent,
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
      .map((place) =>
        [...place.querySelector(".dn-base-ui-list-item-subtitle").childNodes]
          .filter((node) => node.nodeType === 3)
          .map((node) => node.textContent),
      ),
    [
      ["Coffee & breakfast", "4.9 · Opens at 7 am"],
      ["Seasonal dining", "4.8 · Waterfront terrace"],
      ["Park & gardens", "Open now · Free entry"],
      ["Scenic viewpoint", "12 min walk · Sunset spot"],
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
  const collection = document.querySelector(".map-example-collection");
  assert.equal(collection.dataset.position, "top");
  assert.match(
    collection.textContent,
    /A day by the waterYour weekend collection · 9 places/,
  );
  assert.doesNotMatch(sidebar.textContent, /A day by the water/);
  assert.equal(sidebar.querySelector("button.dn-base-ui-list-item"), null);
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

test("private examples retain named controls and semantic content", () => {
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
  assert.equal(examplesModule.getPublicExampleById("design-editor"), undefined);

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

test("design editor groups its controls around a single landscape frame", () => {
  const Example = examplesModule.allExamples.find(
    (example) => example.id === "design-editor",
  ).component;
  const { document } = new JSDOM(renderToStaticMarkup(createElement(Example)))
    .window;

  const sidebar = document.querySelector('[aria-label="Layers sidebar"]');
  assert.match(sidebar.textContent, /Website illustrations/);
  assert.equal(sidebar.getAttribute("data-dn-padding"), "false");
  assert.equal(sidebar.getAttribute("data-dn-gap"), "none");
  const pages = sidebar.querySelector('[aria-label="Pages"]');
  const layers = sidebar.querySelector('[aria-label="Layers"]');
  const assets = sidebar.querySelector('[aria-label="Assets"]');
  assert.deepEqual(
    Array.from(sidebar.querySelectorAll(':scope > [role="group"]'), (panel) =>
      panel.getAttribute("aria-label"),
    ),
    ["Pages", "Layers", "Assets"],
  );
  assert.deepEqual(
    Array.from(sidebar.firstElementChild.querySelectorAll("button"), (button) =>
      button.getAttribute("aria-label"),
    ),
    ["File options"],
  );
  assert.match(assets.textContent, /Alpine landscape/);
  assert.ok(assets.querySelectorAll(".dn-base-ui-list-item").length > 1);
  assert.equal(assets.querySelector(".dn-base-ui-list-item-subtitle"), null);
  for (const section of [pages, layers, assets]) {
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
  for (const page of pages.querySelectorAll(".dn-base-ui-list-item")) {
    const indicator = page.querySelector(".dn-base-ui-indicator");
    assert.ok(indicator);
    assert.equal(
      indicator.classList.contains("design-example-page-indicator-inactive"),
      page !== currentPage,
    );
  }
  assert.ok(layers.querySelector('[aria-label="Design layers"]'));

  const frame = document.querySelector(".design-example-frame");
  assert.equal(frame.childElementCount, 1);
  assert.equal(
    frame.firstElementChild.getAttribute("aria-label"),
    "Illustrated mountain landscape",
  );
  assert.match(frame.parentElement.textContent, /Desktop · 1440 × 1024/);

  const inspector = document.querySelector('[aria-label="Properties sidebar"]');
  const avatar = inspector.querySelector(".dn-base-ui-avatar");
  assert.equal(avatar?.getAttribute("data-dn-size"), "sm");
  assert.equal(avatar.getAttribute("aria-label"), "Sam Pierce Lolla");
  const share = avatar.nextElementSibling;
  assert.equal(share.textContent, "Share");
  const publish = share.nextElementSibling;
  assert.equal(publish.textContent, "Publish");
  assert.equal(publish.getAttribute("data-dn-emphasis"), "primary");
  assert.ok(publish.querySelector("svg"));
  const sections = Array.from(
    inspector.querySelectorAll(':scope > [role="group"]'),
  );
  assert.deepEqual(
    sections.map((section) => section.getAttribute("aria-label")),
    ["Position", "Layout", "Appearance", "Fill", "Stroke", "Effects", "Export"],
  );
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
    ["X", "Y", "Opacity (%)", "Format"],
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
  const numbers = Array.from(
    inspector.querySelectorAll('input[type="number"]'),
  );
  assert.deepEqual(
    numbers.map((input) => input.value),
    ["0", "80", "1440", "1024", "100"],
  );
  assert.ok(numbers.every((input) => input.readOnly));
  assert.equal(numbers.at(-1).min, "0");
  assert.equal(numbers.at(-1).max, "100");

  const inputs = inspector.querySelectorAll(
    '.dn-base-ui-input, [role="combobox"]',
  );
  assert.equal(inputs.length, 7);
  for (const input of inputs) {
    assert.equal(input.getAttribute("data-dn-size"), "sm");
  }

  const tools = document.querySelector('[data-position="bottom"]');
  assert.equal(tools.hasAttribute("data-dn-padding"), false);
  assert.equal(tools.firstElementChild.dataset.dnGap, "xs");
  assert.equal(tools.querySelectorAll('button svg[width="20"]').length, 7);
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
