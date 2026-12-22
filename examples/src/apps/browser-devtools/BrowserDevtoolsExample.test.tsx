// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import { BrowserDevtoolsExample } from "./BrowserDevtoolsExample";

afterEach(() => {
  localStorage.removeItem("density-ui:example-pane-sizes:v1:browser-devtools");
});

test("opens the Elements workspace with the complete developer tools tab bar", () => {
  const { container } = render(<BrowserDevtoolsExample />);

  const root = screen.getByLabelText("Browser developer tools example");
  expect(container.children.length).toBe(1);
  expect(container.firstElementChild).toBe(root);
  expect(root.classList.contains("example-app-root")).toBe(true);
  expect(root.classList.contains("dn-base-ui-window")).toBe(false);
  expect(root.getAttribute("data-dn-depth")).toBe("0");
  expect(root.getAttribute("data-dn-layout")).toBe("grid");
  expect(root.style.height).toBe("");
  expect(root.style.minHeight).toBe("");
  expect(screen.queryByText("Developer tools")).toBeNull();
  expect(screen.queryByText("northstar.example/catalog")).toBeNull();
  expect(screen.queryByRole("button", { name: "Minimize" })).toBeNull();

  const tabs = within(screen.getByRole("tablist", { name: "Developer tools" }));
  expect(tabs.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
    "Elements",
    "Sources",
    "Debugger",
    "Network",
    "Performance",
    "Memory",
    "Application",
    "Storage",
    "Accessibility",
    "Security",
    "Lighthouse",
  ]);
  expect(
    tabs.getByRole("tab", { name: "Elements" }).getAttribute("aria-selected"),
  ).toBe("true");
  expect(screen.getByRole("treegrid", { name: "DOM tree" })).toBeTruthy();
  expect(screen.getByRole("region", { name: "Console drawer" })).toBeTruthy();
  const controls = within(
    screen.getByRole("group", { name: "Developer tool actions" }),
  );
  expect(
    controls
      .getAllByRole("button")
      .map((button) => button.getAttribute("aria-label")),
  ).toEqual([
    "Help",
    "Dock position",
    "Eyedropper",
    "Developer tools settings",
  ]);
  expect(
    controls
      .getAllByRole("button")
      .every(
        (button) => button.getAttribute("data-dn-emphasis") === "secondary",
      ),
  ).toBe(true);
  expect(
    screen
      .getByRole("button", { name: "Select element" })
      .getAttribute("data-dn-emphasis"),
  ).toBe("secondary");
  expect(
    root.firstElementChild?.contains(
      screen.getByRole("button", { name: "Select element" }),
    ),
  ).toBe(true);
  expect(
    root.firstElementChild?.contains(
      screen.getByRole("tablist", { name: "Developer tools" }),
    ),
  ).toBe(true);

  const styles = within(
    screen.getByRole("region", { name: "Styles inspector" }),
  );
  expect(styles.getByRole("button", { name: "Toggle dark mode" })).toBeTruthy();
  expect(styles.getByRole("button", { name: "Add style rule" })).toBeTruthy();
  const hover = styles.getByRole("button", { name: "Toggle hover state" });
  expect(hover.textContent).toBe(":hov");
  expect(hover.getAttribute("data-dn-appearance")).toBe("ghost");
  expect(
    styles.getByRole("button", { name: "Inspector options" }),
  ).toBeTruthy();
});

test("the breadcrumb shows the compact ancestor path ending with the selected node", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const breadcrumb = screen.getByRole("navigation", { name: "DOM breadcrumb" });
  const path = () =>
    within(breadcrumb)
      .getAllByRole("listitem")
      .map((item) => item.textContent);
  expect(path()).toEqual([
    "html",
    "body",
    "#catalog",
    ".product-grid",
    ".product-card",
  ]);
  expect(
    breadcrumb.closest("[data-dn-depth]")?.getAttribute("data-dn-depth"),
  ).toBe("-1");
  expect(
    breadcrumb.querySelector('[aria-current="location"]')?.textContent,
  ).toBe(".product-card");
  expect(
    within(breadcrumb)
      .getAllByRole("listitem")
      .every(
        (item) => item.querySelector('[data-dn-emphasis="tertiary"]') !== null,
      ),
  ).toBe(true);
  expect(
    breadcrumb.querySelector('[class*="browser-devtools-code-"]'),
  ).toBeNull();
  expect(
    screen
      .getByRole("treegrid", { name: "DOM tree" })
      .querySelector(".browser-devtools-code-tag"),
  ).toBeTruthy();

  const tree = within(screen.getByRole("treegrid", { name: "DOM tree" }));
  await user.click(tree.getByRole("row", { name: "product-image" }));
  expect(path()).toEqual([
    "html",
    "body",
    "#catalog",
    ".product-grid",
    ".product-card",
    ".product-image",
  ]);
  expect(
    breadcrumb.querySelector('[aria-current="location"]')?.textContent,
  ).toBe(".product-image");

  await user.click(tree.getByRole("row", { name: "breadcrumb" }));
  expect(path()).toEqual(["html", "body", "#catalog", "nav"]);
});

test("the inspect action has its pointer icon and a vertical divider before the tabs", () => {
  render(<BrowserDevtoolsExample />);

  const select = screen.getByRole("button", { name: "Select element" });
  const tabs = screen.getByRole("tablist", { name: "Developer tools" });
  const toolbar = screen.getByLabelText("Browser developer tools example")
    .firstElementChild as HTMLElement;
  const separator = within(toolbar).getByRole("separator");
  expect(separator.getAttribute("aria-orientation")).toBe("vertical");
  expect(
    select.compareDocumentPosition(separator) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    separator.compareDocumentPosition(tabs) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();

  const icon = select.querySelector("svg");
  expect(icon?.getAttribute("aria-hidden")).toBe("true");
  expect(icon?.getAttribute("stroke")).toBe("currentColor");
  expect(icon?.getAttribute("width")).toBe("15");
  expect(icon?.classList.contains("lucide-mouse-pointer-2")).toBe(true);
  expect(icon?.querySelector("path[stroke-dasharray]")).toBeNull();
});

test("the filters and console controls use tertiary ghost styling", () => {
  render(<BrowserDevtoolsExample />);

  for (const name of ["Filter DOM", "Filter styles"]) {
    const frame = screen
      .getByRole("textbox", { name })
      .closest("[data-dn-typable]");
    expect(frame?.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(frame?.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(
      frame
        ?.closest('[data-dn-border="block-end"]')
        ?.getAttribute("data-dn-padding"),
    ).toBe("none");
  }
  const drawer = within(screen.getByRole("region", { name: "Console drawer" }));
  expect(drawer.queryByRole("textbox", { name: "Filter console" })).toBeNull();
  for (const name of ["Filter console", "Clear console", "All levels"]) {
    const button = drawer.getByRole("button", { name });
    expect(button.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(button.getAttribute("data-dn-emphasis")).toBe("tertiary");
    if (name !== "All levels") expect(button.querySelector("svg")).toBeTruthy();
  }
  const elements = within(screen.getByRole("region", { name: "Elements" }));
  for (const item of [
    elements.getByRole("textbox", { name: "Filter DOM" }),
    elements.getByRole("treegrid", { name: "DOM tree" }),
    elements.getByRole("navigation", { name: "DOM breadcrumb" }),
  ]) {
    expect(item.closest("[data-dn-depth]")?.getAttribute("data-dn-depth")).toBe(
      "-1",
    );
  }
});

test("the main and inspector tab lists scroll horizontally and keep keyboard navigation", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const tools = screen.getByRole("tablist", { name: "Developer tools" });
  const inspector = screen.getByRole("tablist", { name: "Inspector tabs" });
  expect(
    screen.getByRole("region", { name: "Styles inspector" }).style
      .gridTemplateColumns,
  ).toBe("repeat(1, minmax(0, 1fr))");
  const inspectorBody = screen
    .getByRole("region", { name: "Box model" })
    .closest('[data-dn-view-overflow-y="auto"]');
  expect(inspectorBody?.getAttribute("data-dn-view-overflow-x")).toBe("hidden");
  for (const list of [tools, inspector]) {
    const area = list.closest(".dn-base-ui-scroll-area-horizontal");
    expect(area).toBeTruthy();
    expect(list.hasAttribute("data-dn-tabs-equal-width")).toBe(false);
    expect(
      area?.contains(
        screen.getByRole("button", { name: "Developer tools settings" }),
      ),
    ).toBe(false);
    expect(area?.contains(screen.getByText("288 × 364"))).toBe(false);
  }

  within(tools).getByRole("tab", { name: "Security" }).focus();
  await user.keyboard("{ArrowRight}");
  expect(document.activeElement).toBe(
    within(tools).getByRole("tab", { name: "Lighthouse" }),
  );
  within(inspector).getByRole("tab", { name: "Animations" }).focus();
  await user.keyboard("{ArrowRight}");
  expect(document.activeElement).toBe(
    within(inspector).getByRole("tab", { name: "Changes" }),
  );
});

test("both tab strips support selection while retaining the fixed example panels", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const tools = within(
    screen.getByRole("tablist", { name: "Developer tools" }),
  );
  const inspector = within(
    screen.getByRole("tablist", { name: "Inspector tabs" }),
  );

  for (const name of [
    "Sources",
    "Debugger",
    "Network",
    "Performance",
    "Memory",
    "Application",
    "Storage",
    "Accessibility",
    "Security",
    "Lighthouse",
    "Elements",
  ]) {
    const tab = tools.getByRole("tab", { name });
    await user.click(tab);
    expect(tab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("treegrid", { name: "DOM tree" })).toBeTruthy();
  }

  expect(
    inspector
      .getByRole("tab", { name: "Layout" })
      .getAttribute("aria-selected"),
  ).toBe("true");
  expect(inspector.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
    "Computed",
    "Layout",
    "Compatibility",
    "Fonts",
    "Animations",
    "Changes",
  ]);
  for (const name of [
    "Computed",
    "Compatibility",
    "Fonts",
    "Animations",
    "Changes",
    "Layout",
  ]) {
    const tab = inspector.getByRole("tab", { name });
    await user.click(tab);
    expect(tab.getAttribute("aria-selected")).toBe("true");
    expect(
      within(
        screen.getByRole("region", { name: "Styles inspector" }),
      ).getByText(".product-card"),
    ).toBeTruthy();
    expect(screen.getByText("288 × 364")).toBeTruthy();
  }
});

test("inspector tabs follow the style rules and replace the visible box model heading", () => {
  render(<BrowserDevtoolsExample />);

  const styles = within(
    screen.getByRole("region", { name: "Styles inspector" }),
  );
  const box = within(screen.getByRole("region", { name: "Box model" }));
  const tabs = box.getByRole("tablist", { name: "Inspector tabs" });
  expect(
    styles.getByText(".product-card").compareDocumentPosition(tabs) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    styles.getByText("*, *::before, *::after").compareDocumentPosition(tabs) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(box.queryByText("Box model")).toBeNull();
});

test("the centered box model lets labels and dimensions inherit each layer’s foreground", () => {
  render(<BrowserDevtoolsExample />);

  const box = within(screen.getByRole("region", { name: "Box model" }));
  const dimensions = box.getByText("288 × 364");
  const illustration = dimensions.closest(".browser-devtools-box-model");
  expect(illustration?.parentElement?.getAttribute("data-dn-align")).toBe(
    "center",
  );
  for (const label of ["margin", "border", "padding"]) {
    expect(
      box.getByText(label).closest(`.browser-devtools-box-${label}`),
    ).toBeTruthy();
  }
  expect(box.getAllByText(/^\d+$/)).toHaveLength(12);
  expect(dimensions.closest(".browser-devtools-box-content")).toBeTruthy();
  expect(
    illustration?.querySelector("[data-dn-emphasis], [data-dn-depth]"),
  ).toBeNull();
});

test("the styles filter matches selectors and property values without changing the selected element", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const styles = within(
    screen.getByRole("region", { name: "Styles inspector" }),
  );
  const filter = styles.getByRole("textbox", { name: "Filter styles" });

  await user.type(filter, "PRODUCT-CARD");
  expect(styles.getByText(".product-card")).toBeTruthy();
  expect(styles.getByText("display:")).toBeTruthy();
  expect(styles.queryByText("*, *::before, *::after")).toBeNull();

  await user.clear(filter);
  await user.type(filter, "16px");
  expect(styles.getByText("padding:")).toBeTruthy();
  expect(styles.getByText("16px;")).toBeTruthy();
  expect(styles.queryByText("display:")).toBeNull();
  expect(styles.getByText("288 × 364")).toBeTruthy();

  await user.clear(filter);
  await user.type(filter, "border-box");
  expect(styles.queryByText(".product-card")).toBeNull();
  expect(styles.getByText("box-sizing: border-box;")).toBeTruthy();

  await user.clear(filter);
  await user.type(filter, "unmatched declaration");
  expect(styles.getByText("No matching styles")).toBeTruthy();
  expect(styles.getByText("288 × 364")).toBeTruthy();

  await user.clear(filter);
  expect(styles.getByText(".product-card")).toBeTruthy();
  expect(styles.getByText("display:")).toBeTruthy();
});

test("the DOM filter exposes matching elements and their ancestors without overwriting tree expansion", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const elements = within(screen.getByRole("region", { name: "Elements" }));
  const filter = elements.getByRole("textbox", { name: "Filter DOM" });
  expect(elements.queryByText("DOM tree")).toBeNull();
  expect(elements.queryByRole("row", { name: "title" })).toBeNull();

  await user.type(filter, "NORTHSTAR SUPPLY");
  const tree = within(elements.getByRole("treegrid", { name: "DOM tree" }));
  expect(
    tree.getAllByRole("row").map((row) => row.getAttribute("aria-label")),
  ).toEqual(["html", "head", "title", "body", "header", "logo"]);
  const styles = within(
    screen.getByRole("region", { name: "Styles inspector" }),
  );
  expect(styles.getByText(".product-card")).toBeTruthy();

  await user.click(tree.getByRole("row", { name: "logo" }));
  expect(styles.getByText(".wordmark")).toBeTruthy();

  await user.clear(filter);
  expect(elements.queryByRole("row", { name: "title" })).toBeNull();
  expect(elements.getByRole("row", { name: "product-card" })).toBeTruthy();
  expect(styles.getByText(".wordmark")).toBeTruthy();

  await user.type(filter, "no matching markup");
  expect(elements.getByText("No matching elements")).toBeTruthy();
});

test("the console prompt accepts typing without executing an expression", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const drawer = within(screen.getByRole("region", { name: "Console drawer" }));
  const expression = drawer.getByRole<HTMLInputElement>("textbox", {
    name: "Console expression",
  });
  expect(expression.placeholder).toBe(
    "document.querySelector('.product-card')",
  );
  await user.type(expression, "2 + 2{Enter}");
  expect(expression.value).toBe("2 + 2");
  expect(drawer.getByText("Render complete in 126 ms")).toBeTruthy();
  expect(drawer.queryByText("4")).toBeNull();
});

test("the console drawer tabs select independently and show a numeric warning badge", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const drawer = within(screen.getByRole("region", { name: "Console drawer" }));
  const tabs = within(
    drawer.getByRole("tablist", { name: "Console drawer tabs" }),
  );
  const consoleTab = tabs.getByRole("tab", { name: /Console/ });
  expect(consoleTab.getAttribute("aria-selected")).toBe("true");
  expect(
    within(consoleTab).getByText("1").getAttribute("data-dn-color"),
  ).toBeNull();
  expect(drawer.getByText("Warn").getAttribute("data-dn-color")).toBe(
    "warning",
  );
  expect(
    drawer.getByRole("button", { name: "All levels" }).querySelector("svg"),
  ).toBeNull();
  expect(tabs.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
    "Console1",
    "Agent",
  ]);

  for (const tab of [tabs.getByRole("tab", { name: "Agent" }), consoleTab]) {
    await user.click(tab);
    expect(tab.getAttribute("aria-selected")).toBe("true");
    expect(drawer.getByText("Render complete in 126 ms")).toBeTruthy();
  }
});

test("collapsing the console drawer retains its toolbar and restores its state when expanded", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const drawer = within(screen.getByRole("region", { name: "Console drawer" }));
  await user.click(drawer.getByRole("tab", { name: "Agent" }));
  await user.type(
    drawer.getByRole("textbox", { name: "Console expression" }),
    "2 + 2",
  );
  await user.click(
    drawer.getByRole("button", { name: "Collapse console drawer" }),
  );
  expect(screen.getByRole("region", { name: "Console drawer" })).toBeTruthy();
  expect(
    drawer.getByRole("tab", { name: "Agent" }).getAttribute("aria-selected"),
  ).toBe("true");
  expect(drawer.queryByText("Render complete in 126 ms")).toBeNull();
  expect(
    drawer.queryByRole("textbox", { name: "Console expression" }),
  ).toBeNull();
  expect(
    screen.queryByRole("separator", { name: "Resize console drawer" }),
  ).toBeNull();
  expect(screen.getByRole("treegrid", { name: "DOM tree" })).toBeTruthy();

  const expand = drawer.getByRole("button", { name: "Expand console drawer" });
  expect(expand.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(expand);
  await user.keyboard("{Enter}");
  expect(
    drawer
      .getByRole("button", { name: "Collapse console drawer" })
      .getAttribute("aria-expanded"),
  ).toBe("true");
  expect(
    drawer.getByRole<HTMLInputElement>("textbox", {
      name: "Console expression",
    }).value,
  ).toBe("2 + 2");
  expect(
    drawer.getByRole("tab", { name: "Agent" }).getAttribute("aria-selected"),
  ).toBe("true");
  expect(drawer.getByText("Render complete in 126 ms")).toBeTruthy();
  expect(
    screen.getByRole("separator", { name: "Resize console drawer" }),
  ).toBeTruthy();
});

test("selecting an element updates the matched CSS and its box model", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const styles = within(
    screen.getByRole("region", { name: "Styles inspector" }),
  );
  const box = within(screen.getByRole("region", { name: "Box model" }));
  expect(styles.getByText(".product-card")).toBeTruthy();
  expect(box.getByText("288 × 364")).toBeTruthy();

  const tree = within(screen.getByRole("treegrid", { name: "DOM tree" }));
  await user.click(tree.getByRole("row", { name: "product-image" }));

  expect(styles.getByText(".product-image")).toBeTruthy();
  expect(styles.queryByText(".product-card")).toBeNull();
  expect(box.getByText("288 × 216")).toBeTruthy();
});

test("the DOM tree chevron collapses and expands children independently of selection", async () => {
  const user = userEvent.setup();
  render(<BrowserDevtoolsExample />);

  const tree = within(screen.getByRole("treegrid", { name: "DOM tree" }));
  const card = tree.getByRole("row", { name: "product-card" });
  expect(
    tree.getByRole("row", { name: "product-image" }).textContent,
  ).toContain('<img class="product-image" />');

  await user.click(
    within(card as HTMLElement).getByRole("button", {
      name: "Collapse product-card",
    }),
  );
  expect(tree.queryByRole("row", { name: "product-image" })).toBeNull();
  expect(
    within(screen.getByRole("region", { name: "Styles inspector" })).getByText(
      ".product-card",
    ),
  ).toBeTruthy();

  await user.click(
    within(card as HTMLElement).getByRole("button", {
      name: "Expand product-card",
    }),
  );
  expect(tree.getByRole("row", { name: "product-image" })).toBeTruthy();
});

test("the inspector and console can be resized with the keyboard and retain their sizes", () => {
  const { unmount } = render(<BrowserDevtoolsExample />);
  const inspectorRail = screen.getByRole("separator", {
    name: "Resize styles inspector",
  });
  const consoleRail = screen.getByRole("separator", {
    name: "Resize console drawer",
  });

  Object.defineProperty(inspectorRail.previousElementSibling, "offsetWidth", {
    value: 700,
  });
  Object.defineProperty(inspectorRail.nextElementSibling, "offsetWidth", {
    value: 384,
  });
  Object.defineProperty(consoleRail.previousElementSibling, "offsetHeight", {
    value: 440,
  });
  Object.defineProperty(consoleRail.nextElementSibling, "offsetHeight", {
    value: 176,
  });

  fireEvent.keyDown(inspectorRail, { key: "ArrowLeft" });
  fireEvent.keyDown(consoleRail, { key: "ArrowUp" });
  expect(inspectorRail.parentElement?.style.gridTemplateColumns).toContain(
    "400px",
  );
  expect(consoleRail.parentElement?.style.gridTemplateRows).toContain("192px");

  fireEvent.click(
    screen.getByRole("button", { name: "Collapse console drawer" }),
  );
  fireEvent.click(
    screen.getByRole("button", { name: "Expand console drawer" }),
  );
  expect(
    screen.getByRole("separator", { name: "Resize console drawer" })
      .parentElement?.style.gridTemplateRows,
  ).toContain("192px");

  unmount();
  render(<BrowserDevtoolsExample />);
  expect(
    screen.getByRole("separator", { name: "Resize styles inspector" })
      .parentElement?.style.gridTemplateColumns,
  ).toContain("400px");
  expect(
    screen.getByRole("separator", { name: "Resize console drawer" })
      .parentElement?.style.gridTemplateRows,
  ).toContain("192px");
});
