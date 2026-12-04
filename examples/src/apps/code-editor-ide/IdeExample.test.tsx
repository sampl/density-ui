// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { hydrateRoot, type Root } from "react-dom/client";
import { afterEach, expect, test, vi } from "vitest";
import { readFileSync } from "node:fs";
import IdeExample from "./IdeExample";
import { ExampleContextMeter } from "../ExampleContextMeter";

// jsdom has no Web Animations API; ScrollArea queries active animations.
Object.defineProperty(HTMLElement.prototype, "getAnimations", {
  configurable: true,
  value: () => [],
});

afterEach(() =>
  localStorage.removeItem("density-ui:example-pane-sizes:v1:code-editor-ide"),
);

test("sidebar actions sit beside disclosure buttons outside their panels", () => {
  render(<IdeExample />);
  for (const name of ["New file", "Refresh changes"]) {
    const action = screen.getByRole("button", { name });
    expect(action.parentElement?.closest("button")).toBeNull();
    expect(action.closest(".dn-base-ui-accordion-panel")).toBeNull();
    expect(action.closest(".dn-base-ui-accordion-header-row")).toBeTruthy();
    expect(action.getAttribute("data-dn-emphasis")).toBe("tertiary");
  }
});

test("the server-rendered IDE hydrates without repairing invalid sidebar markup", async () => {
  const container = document.createElement("div");
  container.innerHTML = renderToString(<IdeExample />);
  document.body.append(container);
  const onRecoverableError = vi.fn();
  let root: Root | undefined;
  try {
    await act(async () => {
      root = hydrateRoot(container, <IdeExample />, { onRecoverableError });
    });
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.querySelectorAll('[aria-label="New file"]')).toHaveLength(
      1,
    );
  } finally {
    await act(async () => root?.unmount());
    container.remove();
  }
});

test("paints the IDE shell and chrome on the same base surface", () => {
  render(<IdeExample />);

  for (const label of [
    "IDE command example",
    "IDE toolbar",
    "Project files",
    "Agent chat",
  ]) {
    expect(screen.getByLabelText(label).getAttribute("data-dn-depth")).toBe(
      "0",
    );
  }

  const terminal = screen.getByRole("region", { name: "Terminal" });
  expect(
    within(screen.getByLabelText("IDE toolbar")).queryByRole("button", {
      name: "Run preview",
    }),
  ).toBeNull();
  expect(terminal.getAttribute("data-dn-depth")).toBe("-1");
  expect(
    within(terminal)
      .getByText("Found 0 errors.")
      .closest("[data-dn-depth]")
      ?.getAttribute("data-dn-depth"),
  ).toBe("-2");
});

test("exposes the diagnostic counts with their meanings", () => {
  render(<IdeExample />);

  const statusBar = within(screen.getByLabelText("IDE status"));
  expect(
    statusBar.getByRole("img", { name: "0 errors and 5 warnings" }),
  ).toBeTruthy();
});

test("places the agent overflow at the trailing edge of its header", () => {
  render(<IdeExample />);

  const agent = within(
    screen.getByRole("complementary", { name: "Agent chat" }),
  );
  const actions = agent.getByLabelText("Agent actions");
  const more = within(actions).getByRole("button", {
    name: "More agent actions",
  });

  expect(within(actions).getAllByRole("button")).toEqual([more]);
  expect(actions.style.width).toBe("auto");
  expect(actions.parentElement).toBe(agent.getByText("Agent").parentElement);
  expect(actions.parentElement?.getAttribute("data-dn-justify")).toBe(
    "between",
  );
});

test("paints the editor and breadcrumb on the same inset surface", () => {
  render(<IdeExample />);

  const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
  const editor = screen.getByLabelText("Editor");
  expect(
    breadcrumb.closest("[data-dn-depth]")?.getAttribute("data-dn-depth"),
  ).toBe("-2");
  expect(editor.closest("[data-dn-depth]")?.getAttribute("data-dn-depth")).toBe(
    "-2",
  );
});

test("fills the editor and the expanded file tree with sample content", () => {
  render(<IdeExample />);

  const editor = screen.getByLabelText("Editor");
  const lineNumbers = editor.querySelectorAll(".ide-line-number");
  expect(lineNumbers.length).toBeGreaterThanOrEqual(60);
  expect(lineNumbers[lineNumbers.length - 1].textContent).toBe(
    String(lineNumbers.length),
  );

  const files = within(screen.getByRole("treegrid", { name: "Files" }));
  const fileRows = files
    .getAllByRole("row")
    .filter((row) => !row.hasAttribute("aria-expanded"));
  expect(fileRows).toHaveLength(33);
});

test("shows agent context window usage on keyboard focus", async () => {
  const user = userEvent.setup();
  render(<IdeExample />);

  const meter = screen.getByRole("meter", { name: "Context window usage" });
  expect(meter.getAttribute("aria-valuenow")).toBe("42");
  expect(meter.getAttribute("aria-valuetext")).toBe("42%");
  expect(
    meter.closest('[data-dn-size="3xs"][data-dn-emphasis="tertiary"]'),
  ).toBeTruthy();

  const model = within(meter.closest("form")!).getByRole("combobox");
  model.focus();
  await user.tab();
  expect(document.activeElement).toBe(meter);
  expect(await screen.findByText("42% of context window used")).toBeTruthy();
});

test("resizes the project files pane and restores its width on remount", () => {
  const { unmount } = render(<IdeExample />);
  const rail = screen.getByRole("separator", { name: "Resize project files" });
  const sidebar = screen.getByRole("complementary", { name: "Project files" });
  expect(document.getElementById(rail.getAttribute("aria-controls")!)).toBe(
    sidebar,
  );
  Object.defineProperty(sidebar, "offsetWidth", { value: 240 });
  Object.defineProperty(rail.nextElementSibling, "offsetWidth", { value: 560 });

  const workspace = rail.parentElement!;
  fireEvent.keyDown(rail, { key: "ArrowRight" });
  expect(workspace.style.gridTemplateColumns).toContain("256px");
  fireEvent.keyDown(rail, { key: "Home" });
  expect(workspace.style.gridTemplateColumns).toContain("192px");
  fireEvent.keyDown(rail, { key: "End" });
  expect(workspace.style.gridTemplateColumns).toContain("384px");

  unmount();
  render(<IdeExample />);
  expect(
    screen.getByRole("separator", { name: "Resize project files" })
      .parentElement?.style.gridTemplateColumns,
  ).toContain("384px");
});

test("the terminal and agent chat rails restore independent sizes", () => {
  const { unmount } = render(<IdeExample />);
  for (const [label, dimension, before, after, key, expected] of [
    ["Resize terminal", "offsetHeight", 320, 144, "ArrowUp", "160px"],
    ["Resize agent chat", "offsetWidth", 650, 272, "ArrowLeft", "288px"],
  ] as const) {
    const rail = screen.getByRole("separator", { name: label });
    expect(rail.getAttribute("aria-controls")).toBe(
      rail.nextElementSibling?.id,
    );
    Object.defineProperty(rail.previousElementSibling, dimension, {
      value: before,
    });
    Object.defineProperty(rail.nextElementSibling, dimension, { value: after });
    fireEvent.keyDown(rail, { key });
    expect(rail.parentElement?.getAttribute("style")).toContain(expected);
  }
  unmount();
  render(<IdeExample />);
  expect(
    screen.getByRole("separator", { name: "Resize terminal" }).parentElement
      ?.style.gridTemplateRows,
  ).toContain("160px");
  expect(
    screen.getByRole("separator", { name: "Resize agent chat" }).parentElement
      ?.style.gridTemplateColumns,
  ).toContain("288px");
});

test("spaces status items farther apart than their icons and labels", () => {
  render(<IdeExample />);

  const status = within(screen.getByLabelText("IDE status"));
  for (const label of [
    "main",
    "Formatting",
    "0",
    "5",
    "Live collab",
    "Connect",
  ]) {
    const pair = status.getByText(label).parentElement!;
    expect(pair.getAttribute("data-dn-gap")).toBe("md");
    expect(pair.parentElement?.getAttribute("data-dn-gap")).toBe("xl");
    expect(pair.querySelectorAll("svg")).toHaveLength(1);
  }
  expect(
    status
      .getByLabelText("Notifications")
      .parentElement?.getAttribute("data-dn-gap"),
  ).toBe("xl");
});

test("editor buffers stay open with a breadcrumb for the fixed active file", async () => {
  const user = userEvent.setup();
  render(<IdeExample />);

  const buffers = within(screen.getByRole("tablist", { name: "Open buffers" }));
  const active = buffers.getByRole("tab", { name: "IdeExample.tsx" });
  const other = buffers.getByRole("tab", { name: "examples.ts" });
  const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });

  expect(buffers.getAllByRole("tab")).toHaveLength(8);
  expect(
    screen
      .getByRole("tablist", { name: "Open buffers" })
      .getAttribute("data-dn-padding"),
  ).toBe("md");
  expect(
    within(breadcrumb)
      .getAllByRole("listitem")
      .map((item) => item.textContent),
  ).toEqual(["src", "components", "full-apps", "IdeExample.tsx"]);
  expect(buffers.queryByRole("button", { name: "Close" })).toBeNull();
  await user.click(other);
  await user.keyboard("{Enter}");
  expect(active.getAttribute("aria-selected")).toBe("true");
  expect(other.getAttribute("aria-selected")).toBe("false");
  expect(
    within(breadcrumb).getByText("IdeExample.tsx").getAttribute("aria-current"),
  ).toBe("page");

  const files = within(screen.getByRole("treegrid", { name: "Files" }));
  const openFile = files.getByRole("row", { name: "IdeExample.tsx" });
  const otherFile = files.getByRole("row", { name: "examples.astro" });
  expect(openFile.hasAttribute("aria-current")).toBe(false);
  expect(openFile.getAttribute("aria-selected")).toBe("false");
  await user.click(otherFile);
  expect(otherFile.getAttribute("aria-selected")).toBe("true");
  expect(otherFile.hasAttribute("aria-current")).toBe(false);
  expect(openFile.getAttribute("aria-selected")).toBe("false");
  expect(openFile.hasAttribute("aria-current")).toBe(false);
});

test("shows checked staging controls for staged files only", () => {
  render(<IdeExample />);

  const changes = screen.getByRole("button", { name: "Changes" });
  const changesPanel = within(
    document.getElementById(changes.getAttribute("aria-controls")!)!,
  );
  const staged = within(
    changesPanel.getByRole("list", { name: "Staged changes" }),
  );
  const unstaged = within(
    changesPanel.getByRole("list", { name: "Unstaged changes" }),
  );

  expect(
    staged.getAllByRole("checkbox", { checked: true, name: /^Unstage / }),
  ).toHaveLength(8);
  expect(
    unstaged.getAllByRole("checkbox", { checked: false, name: /^Stage / }),
  ).toHaveLength(7);
  expect(changesPanel.getAllByRole("checkbox")).toHaveLength(15);
});

test("the IDE reuses file-type icons across the workspace", () => {
  render(<IdeExample />);

  const buffers = within(screen.getByRole("tablist", { name: "Open buffers" }));
  const files = within(screen.getByRole("treegrid", { name: "Files" }));
  const trail = screen.getByRole("navigation", { name: "Breadcrumb" });
  const breadcrumb = within(trail);
  const reactIcon = buffers
    .getByRole("tab", { name: "IdeExample.tsx" })
    .querySelector("img");
  const typescriptIcon = buffers
    .getByRole("tab", { name: "examples.ts" })
    .querySelector("img");
  const folderIcon = files
    .getByRole("row", { name: "src" })
    .querySelector("img");

  expect(reactIcon?.getAttribute("src")).toBeTruthy();
  expect(reactIcon?.alt).toBe("");
  expect(typescriptIcon?.getAttribute("src")).toBeTruthy();
  expect(typescriptIcon?.src).not.toBe(reactIcon?.src);
  expect(folderIcon?.getAttribute("src")).toBeTruthy();
  expect(trail.parentElement?.getAttribute("data-dn-depth")).toBe("-2");
  expect(breadcrumb.getByRole("list").getAttribute("data-dn-emphasis")).toBe(
    "tertiary",
  );
  expect(breadcrumb.getByText("src").querySelector("img")?.src).toBe(
    folderIcon?.src,
  );
  expect(breadcrumb.getByText("IdeExample.tsx").querySelector("img")?.src).toBe(
    reactIcon?.src,
  );
  expect(
    files.getByRole("row", { name: "IdeExample.tsx" }).querySelector("img")
      ?.src,
  ).toBe(reactIcon?.src);
  const changes = screen.getByRole("button", { name: "Changes" });
  const changesPanel = document.getElementById(
    changes.getAttribute("aria-controls") ?? "",
  );
  expect(
    within(changesPanel!)
      .getByText("IdeExample.tsx")
      .closest(".dn-base-ui-list-item")
      ?.querySelector("img")?.src,
  ).toBe(reactIcon?.src);
});

test("editor actions stay quiet and the window toolbar has no bottom border", () => {
  render(<IdeExample />);
  expect(
    screen.getByLabelText("IDE toolbar").getAttribute("data-dn-border"),
  ).toBe("none");
  for (const name of [
    "New editor tab",
    "More editor actions",
    "Split editor",
    "Maximize editor",
  ]) {
    expect(
      screen.getByRole("button", { name }).getAttribute("data-dn-emphasis"),
    ).toBe("tertiary");
  }
});

test("keeps toolbar and agent actions quiet with chat before sidebar", () => {
  render(<IdeExample />);
  const toolbar = within(screen.getByLabelText("IDE toolbar"));
  const chat = toolbar.getByRole("button", { name: "Open chat" });
  const sidebar = toolbar.getByRole("button", { name: "Toggle sidebar" });
  expect(chat.nextElementSibling).toBe(sidebar);
  for (const button of [
    chat,
    sidebar,
    screen.getByRole("button", { name: "More agent actions" }),
  ]) {
    expect(button.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(button.getAttribute("data-dn-emphasis")).toBe("tertiary");
  }
});

test("editor tabs stay flush with their parent while retaining control padding", () => {
  const style = document.createElement("style");
  style.textContent =
    readFileSync("../src/react/components/Tabs/Tabs.css", "utf8") +
    readFileSync("src/apps/code-editor-ide/ide.css", "utf8");
  document.head.append(style);
  try {
    render(<IdeExample />);
    const list = screen.getByRole("tablist", { name: "Open buffers" });
    expect(getComputedStyle(list).padding).toBe("0px");
    expect(list.getAttribute("data-dn-padding")).toBe("md");
    expect(list.closest(".ide-editor-tabs")).toBeTruthy();
  } finally {
    style.remove();
  }
});

test("compact context sizing keeps the existing default ring unchanged", () => {
  const style = document.createElement("style");
  style.textContent =
    readFileSync(
      "../src/react/components/MeterLinear/MeterLinear.css",
      "utf8",
    ) + readFileSync("src/apps/example-app-root.css", "utf8");
  document.head.append(style);
  try {
    const { rerender } = render(
      <ExampleContextMeter percent={42} size="3xs" />,
    );
    const root = () => document.querySelector(".example-context-meter")!;
    const path = () => root().querySelector("path")!;
    expect(getComputedStyle(root()).inlineSize).toBe("16px");
    expect(getComputedStyle(path()).strokeWidth).toBe("15px");
    rerender(<ExampleContextMeter percent={68} />);
    expect(root().getAttribute("data-dn-size")).toBe("2xs");
    expect(getComputedStyle(root()).inlineSize).toBe(
      "var(--dn-size-current-height)",
    );
    expect(getComputedStyle(path()).strokeWidth).toBe("2px");
    expect(getComputedStyle(path()).vectorEffect).toBe("non-scaling-stroke");
  } finally {
    style.remove();
  }
});
