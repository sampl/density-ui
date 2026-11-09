// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import DatabaseAdminExample from "./DatabaseAdminExample";

if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

test("the context breadcrumb shows rich selectors with fixed sample values", async () => {
  const user = userEvent.setup();
  render(<DatabaseAdminExample />);
  const breadcrumb = within(
    screen.getByRole("navigation", { name: "Database context" }),
  );
  expect(
    breadcrumb.getAllByRole("combobox").map((selector) => selector.textContent),
  ).toEqual(["Northstar", "northstar_prod", "Production"]);
  const header = screen.getByRole("banner");
  expect(
    within(header).getByRole("img", { name: "Sam Pierce Lolla" }),
  ).toBeTruthy();

  const environment = breadcrumb.getByRole("combobox", { name: "Environment" });
  await user.click(environment);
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

test("query clauses use raised surfaces with stronger outlines", () => {
  render(<DatabaseAdminExample />);
  const builder = within(
    screen.getByRole("tabpanel", { name: "Query builder" }),
  );
  for (const clause of builder.getAllByText(/^(SELECT|FROM|WHERE|AND)$/)) {
    const row = clause.parentElement;
    expect(row?.getAttribute("data-dn-depth")).toBe("1");
    expect(row?.style.border).toBe("1px solid var(--dn-color-border-strong)");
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
