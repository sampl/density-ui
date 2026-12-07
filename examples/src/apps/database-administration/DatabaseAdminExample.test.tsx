// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import DatabaseAdminExample from "./DatabaseAdminExample";

if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

test("the context breadcrumb shows rich selectors with fixed sample values", async () => {
  const user = userEvent.setup();
  render(<DatabaseAdminExample />);
  const trail = screen.getByRole("navigation", { name: "Database context" });
  const breadcrumb = within(trail);
  const selectors = breadcrumb.getAllByRole("combobox");
  expect(selectors.map((selector) => selector.textContent)).toEqual([
    "Northstar",
    "northstar_prod",
    "Production",
  ]);
  expect(breadcrumb.getAllByRole("listitem")).toHaveLength(3);
  expect(
    trail.querySelectorAll("svg.dn-base-ui-breadcrumb__separator"),
  ).toHaveLength(2);
  expect(breadcrumb.queryByText("/")).toBeNull();
  for (const selector of selectors) {
    expect(selector.querySelector(".dn-base-ui-select-icon")).toBeNull();
  }
  const header = screen.getByRole("banner");
  expect(
    within(header).getByRole("img", { name: "Sam Pierce Lolla" }),
  ).toBeTruthy();

  const environment = breadcrumb.getByRole("combobox", { name: "Environment" });
  environment.focus();
  await user.keyboard("{Enter}");
  expect(
    await screen.findByRole("option", { name: "Production" }),
  ).toBeTruthy();
  await user.click(screen.getByRole("option", { name: "Staging" }));
  expect(environment.textContent).toBe("Production");
  expect(screen.getByRole("cell", { name: "Maya Chen" })).toBeTruthy();
  expect(screen.getAllByText("northstar_prod")).toHaveLength(1);
});

test("the database rail displays its view shortcuts in order", () => {
  render(<DatabaseAdminExample />);
  const rail = within(
    screen.getByRole("navigation", { name: "Database views" }),
  );
  expect(rail.getAllByRole("button").map((button) => button.ariaLabel)).toEqual(
    [
      "Database",
      "Schemas",
      "Search",
      "Console",
      "Debug panel",
      "File storage",
      "Connections",
      "Network",
      "Settings",
    ],
  );
});

test("query clauses use depth two surfaces with subtle outlines", () => {
  const stylesheet = document.createElement("style");
  stylesheet.textContent = readFileSync(
    "src/apps/database-administration/database-admin.css",
    "utf8",
  );
  document.head.append(stylesheet);
  try {
    render(<DatabaseAdminExample />);
    const builder = within(
      screen.getByRole("tabpanel", { name: "Query builder" }),
    );
    for (const clause of builder.getAllByText(/^(SELECT|FROM|WHERE|AND)$/)) {
      const row = clause.parentElement!;
      expect(row.getAttribute("data-dn-depth")).toBe("2");
      expect(getComputedStyle(row).border).toBe(
        "1px solid var(--dn-color-border)",
      );
    }
  } finally {
    stylesheet.remove();
  }
});

test("the source table selector changes its preview value without changing the customer results", async () => {
  const user = userEvent.setup();
  render(<DatabaseAdminExample />);
  const sourceTable = screen.getByRole("combobox", { name: "Source table" });
  expect(sourceTable.textContent).toBe("public.customers");

  sourceTable.focus();
  await user.keyboard("{Enter}");
  await user.click(
    await screen.findByRole("option", { name: "public.orders" }),
  );

  expect(sourceTable.textContent).toBe("public.orders");
  expect(screen.getByRole("cell", { name: "Maya Chen" })).toBeTruthy();
});

test("customer results keep pagination outside the table-owned viewport", () => {
  render(<DatabaseAdminExample />);
  const rail = screen.getByRole("separator", { name: "Resize query results" });
  const results = document.getElementById(rail.getAttribute("aria-controls")!)!;
  const table = within(results).getByRole("table");
  expect(table.querySelectorAll("tbody tr")).toHaveLength(20);
  expect(within(results).getByText("20 of 1,248 rows")).toBeTruthy();
  expect(within(results).getByRole("button", { name: "63" })).toBeTruthy();
  const viewport = table.closest(".dn-base-ui-scroll-area-viewport");

  expect(viewport?.closest(".dn-base-ui-scroll-area-both")).toBeTruthy();
  expect(
    results.querySelectorAll(".dn-base-ui-scroll-area-viewport"),
  ).toHaveLength(1);
  expect(
    viewport?.contains(
      within(results).getByRole("heading", { name: "Customers" }),
    ),
  ).toBe(false);
  expect(
    viewport?.contains(
      within(results).getByRole("group", { name: "Results pagination" }),
    ),
  ).toBe(false);
});

test("the results divider resizes its panel and restores the saved size on remount", async () => {
  const storageKey = "density-ui:example-pane-sizes:v1:database-administration";
  const user = userEvent.setup();
  const { unmount } = render(<DatabaseAdminExample />);
  const rail = screen.getByRole("separator", { name: "Resize query results" });
  const results = rail.nextElementSibling as HTMLElement;
  const query = rail.previousElementSibling as HTMLElement;
  const workspace = screen.getByRole("main");
  expect(rail.getAttribute("aria-controls")).toBe(results.id);
  expect(rail.getAttribute("aria-orientation")).toBe("horizontal");
  Object.defineProperty(query, "offsetHeight", { value: 320 });
  Object.defineProperty(results, "offsetHeight", { value: 224 });

  try {
    rail.focus();
    await user.keyboard("{ArrowUp}");
    expect(workspace.style.gridTemplateRows).toContain("240px");
    expect(rail.getAttribute("aria-valuenow")).toBe("40");

    unmount();
    render(<DatabaseAdminExample />);
    expect(screen.getByRole("main").style.gridTemplateRows).toContain("240px");
  } finally {
    localStorage.removeItem(storageKey);
  }
});

test("the schema and row details rails restore independent widths", () => {
  const storageKey = "density-ui:example-pane-sizes:v1:database-administration";
  const { unmount } = render(<DatabaseAdminExample />);
  const schema = screen.getByRole("separator", {
    name: "Resize database schema",
  });
  const details = screen.getByRole("separator", { name: "Resize row details" });
  try {
    for (const [rail, controlled, before, after, key, expected] of [
      [schema, schema.previousElementSibling, 240, 600, "ArrowRight", "256px"],
      [details, details.nextElementSibling, 600, 272, "ArrowLeft", "288px"],
    ] as const) {
      expect(rail.getAttribute("aria-controls")).toBe(controlled?.id);
      Object.defineProperty(rail.previousElementSibling, "offsetWidth", {
        value: before,
        configurable: true,
      });
      Object.defineProperty(rail.nextElementSibling, "offsetWidth", {
        value: after,
        configurable: true,
      });
      fireEvent.keyDown(rail, { key });
      expect(rail.parentElement?.style.gridTemplateColumns).toContain(expected);
    }
    unmount();
    render(<DatabaseAdminExample />);
    const restored = screen.getByRole("separator", {
      name: "Resize database schema",
    });
    expect(restored.parentElement?.style.gridTemplateColumns).toContain(
      "256px",
    );
    expect(restored.parentElement?.style.gridTemplateColumns).toContain(
      "288px",
    );
  } finally {
    localStorage.removeItem(storageKey);
  }
});

test("the row editor saves changes to the customer table and cancels drafts", async () => {
  const user = userEvent.setup();
  render(<DatabaseAdminExample />);
  const inspector = within(
    screen.getByRole("complementary", { name: "Row details" }),
  );
  const name = inspector.getByLabelText<HTMLInputElement>("Name");
  expect(name.value).toBe("Maya Chen");
  expect(inspector.getByLabelText<HTMLInputElement>("Created").value).toBe(
    "May 14, 2026",
  );

  await user.clear(name);
  await user.type(name, "Maya Lin");
  expect(screen.getByRole("cell", { name: "Maya Chen" })).toBeTruthy();
  await user.click(inspector.getByRole("button", { name: "Save" }));
  expect(screen.getByRole("cell", { name: "Maya Lin" })).toBeTruthy();

  await user.clear(name);
  await user.type(name, "Unsaved name");
  await user.click(inspector.getByRole("button", { name: "Cancel" }));
  expect(name.value).toBe("Maya Lin");
  expect(screen.getByRole("cell", { name: "Maya Lin" })).toBeTruthy();
});

test("row details use vertical labels in a two-column field grid", () => {
  render(<DatabaseAdminExample />);
  const inspector = screen.getByRole("complementary", { name: "Row details" });
  expect(within(inspector).queryByRole("heading", { name: "Row" })).toBeNull();
  expect(within(inspector).queryByRole("button", { name: "Close" })).toBeNull();
  const fields = [
    "Customer ID",
    "Name",
    "Email",
    "Plan",
    "Status",
    "Created",
    "Last active",
  ].map((name) =>
    within(inspector).getByLabelText(name).closest(".dn-base-ui-field")!,
  );
  for (const field of fields) {
    expect(field.getAttribute("data-dn-field-orientation")).toBe("vertical");
    expect(field.parentElement).toBe(fields[0].parentElement);
  }
  expect(fields[0].parentElement?.style.gridTemplateColumns).toBe(
    "repeat(2, minmax(0, 1fr))",
  );
  expect(inspector.parentElement?.style.gridTemplateColumns).toContain("24rem");
});

test("Export belongs to the Properties header while More remains in the query toolbar", () => {
  render(<DatabaseAdminExample />);
  const inspector = screen.getByRole("complementary", { name: "Row details" });
  const action = within(inspector).getByRole("button", { name: "Export" });
  const properties = within(inspector).getByRole("button", {
    name: "Properties",
  });
  expect(action.closest(".dn-base-ui-accordion-header-row")).toBe(
    properties.closest(".dn-base-ui-accordion-header-row"),
  );
  expect(action.parentElement?.closest("button")).toBeNull();
  expect(action.closest(".dn-base-ui-accordion-panel")).toBeNull();
  const actions = screen.getByRole("group", { name: "Query actions" });
  const more = within(actions).getByRole("button", {
    name: "More query actions",
  });
  expect(within(actions).getAllByRole("button")).toEqual([more]);
  expect(more.getAttribute("data-dn-appearance")).toBe("ghost");
  expect(more.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(screen.getByRole("tabpanel", { name: "Query builder" })).toBeTruthy();
});

test("query tabs and clauses share the panel inset without extra toolbar padding", () => {
  const stylesheet = document.createElement("style");
  stylesheet.textContent =
    readFileSync("../src/react/components/Tabs/Tabs.css", "utf8") +
    readFileSync("src/apps/database-administration/database-admin.css", "utf8");
  document.head.append(stylesheet);
  try {
    render(<DatabaseAdminExample />);
    const tabs = screen.getByRole("tablist", { name: "Query mode" });
    expect(getComputedStyle(tabs).paddingLeft).toBe("0px");
    expect(getComputedStyle(tabs).paddingInlineEnd).toBe("3rem");
    expect(
      within(tabs)
        .getByRole("tab", { name: "Query builder" })
        .getAttribute("data-dn-padding"),
    ).toBe("md");
    const panel = screen.getByRole("tabpanel", { name: "Query builder" });
    const body = within(panel)
      .getByText("SELECT")
      .closest(".database-admin-query-body")!;
    expect(body.getAttribute("data-dn-padding")).toBe("none");
    const mode = tabs.closest(".database-admin-query-mode")!;
    expect(
      mode.parentElement?.classList.contains("database-admin-query-panel"),
    ).toBe(true);
  } finally {
    stylesheet.remove();
  }
});

test("inspector sections start with Properties and History open and keep draft actions inside Properties", async () => {
  const user = userEvent.setup();
  render(<DatabaseAdminExample />);
  const inspector = within(
    screen.getByRole("complementary", { name: "Row details" }),
  );
  const properties = inspector.getByRole("button", { name: "Properties" });
  const history = inspector.getByRole("button", { name: "History" });
  const permissions = inspector.getByRole("button", { name: "Permissions" });
  expect(properties.getAttribute("aria-expanded")).toBe("true");
  expect(history.getAttribute("aria-expanded")).toBe("true");
  expect(permissions.getAttribute("aria-expanded")).toBe("false");
  const panel = document.getElementById(
    properties.getAttribute("aria-controls")!,
  )!;
  for (const name of ["Cancel", "Save"]) {
    expect(panel.contains(inspector.getByRole("button", { name }))).toBe(true);
  }
  await user.click(properties);
  expect(inspector.queryByRole("button", { name: "Save" })).toBeNull();
  expect(history.getAttribute("aria-expanded")).toBe("true");
  await user.click(properties);
  expect(inspector.getByRole("button", { name: "Save" })).toBeTruthy();
});

test("row history shows five illustrative customer updates while Permissions stays empty", async () => {
  const user = userEvent.setup();
  render(<DatabaseAdminExample />);
  const inspector = within(
    screen.getByRole("complementary", { name: "Row details" }),
  );
  const timeline = inspector.getByRole("list", { name: "Row history" });
  expect(within(timeline).getAllByRole("listitem")).toHaveLength(5);
  expect(within(timeline).getByText("CUS-1042 · northstar_prod")).toBeTruthy();
  expect(within(timeline).getByText("Plan set to Enterprise")).toBeTruthy();
  expect(within(timeline).getByText("May 14, 2026")).toBeTruthy();
  const permissions = inspector.getByRole("button", { name: "Permissions" });
  await user.click(permissions);
  const panel = document.getElementById(
    permissions.getAttribute("aria-controls")!,
  )!;
  expect(panel.textContent).toBe("");
  expect(
    inspector
      .getByRole("button", { name: "History" })
      .getAttribute("aria-expanded"),
  ).toBe("true");
  expect(
    inspector
      .getByRole("button", { name: "Properties" })
      .getAttribute("aria-expanded"),
  ).toBe("true");
});
