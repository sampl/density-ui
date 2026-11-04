// @vitest-environment jsdom
import "../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import SettingsPageExample from "./SettingsPageExample";

test("settings preview shows categories and common SaaS settings", () => {
  render(<SettingsPageExample />);
  const sidebar = screen.getByRole("complementary", {
    name: "Settings sidebar",
  });
  expect(
    within(sidebar).getByRole("heading", { name: "Settings" }),
  ).toBeTruthy();
  expect(within(sidebar).getByRole("button", { name: "Back" })).toBeTruthy();
  expect(
    within(sidebar).getByRole("searchbox", { name: "Search settings" }),
  ).toBeTruthy();
  expect(within(sidebar).queryByRole("separator")).toBeNull();
  expect(within(sidebar).queryByText("Aster Studio")).toBeNull();
  const navigation = screen.getByRole("navigation", {
    name: "Settings categories",
  });
  expect(
    within(navigation)
      .getAllByRole("button")
      .map((button) => button.textContent),
  ).toEqual(["General", "Members", "Notifications", "Security", "Billing"]);
  expect(screen.getByRole("heading", { name: "General" })).toBeTruthy();
  for (const heading of ["Profile", "Workspace", "Preferences"]) {
    expect(screen.queryByRole("heading", { name: heading })).toBeNull();
  }
  for (const description of [
    "Your personal details in this workspace.",
    "The details your team sees across the app.",
    "Choose how you work and what you hear from us.",
  ]) {
    expect(screen.queryByText(description)).toBeNull();
  }
  const subtitle = screen.getByText(
    "Manage your profile, workspace, and preferences",
  );
  expect(subtitle.closest(".dn-base-ui-heading-subtitle")).toBeTruthy();
  expect(subtitle.closest(".dn-base-ui-heading")).toBe(
    screen
      .getByRole("heading", { name: "General" })
      .closest(".dn-base-ui-heading"),
  );
  expect(screen.queryByText("Workspace owner")).toBeNull();
  expect(screen.queryByText("Mira Chen")).toBeNull();
  expect(screen.getByLabelText<HTMLInputElement>("Full name").value).toBe(
    "Mira Chen",
  );
  expect(screen.getByLabelText<HTMLInputElement>("Email address").value).toBe(
    "mira@aster.design",
  );
  expect(screen.getByLabelText<HTMLInputElement>("Workspace name").value).toBe(
    "Aster Studio",
  );
  expect(screen.getByLabelText<HTMLInputElement>("Website").value).toBe(
    "https://aster.design",
  );
  expect(
    screen.getByRole("combobox", { name: "Language" }).textContent,
  ).toContain("English");
  expect(
    screen.getByRole("combobox", { name: "Time zone" }).textContent,
  ).toContain("New York");
  expect(
    screen
      .getByRole("switch", { name: "Email notifications" })
      .getAttribute("aria-checked"),
  ).toBe("true");
  expect(
    screen
      .getByRole("switch", { name: "Product updates" })
      .getAttribute("aria-checked"),
  ).toBe("false");
  expect(screen.queryByRole("button", { name: /save/i })).toBeNull();
});

test("settings controls illustrate fixed values without changing the preview", async () => {
  const user = userEvent.setup();
  render(<SettingsPageExample />);
  await user.type(
    screen.getByRole("searchbox", { name: "Search settings" }),
    "billing",
  );
  expect(
    screen.getByRole<HTMLInputElement>("searchbox", { name: "Search settings" })
      .value,
  ).toBe("");
  await user.click(screen.getByRole("button", { name: "Back" }));
  expect(screen.getByRole("heading", { name: "General" })).toBeTruthy();
  for (const name of ["Language", "Time zone"]) {
    const select = screen.getByRole("combobox", { name });
    const value = select.textContent;
    await user.click(select);
    await user.keyboard("{ArrowDown}{Enter}{Escape}");
    expect(select.textContent).toBe(value);
  }
  await user.click(screen.getByRole("button", { name: "Members" }));
  expect(
    screen
      .getByRole("button", { name: "General" })
      .getAttribute("aria-current"),
  ).toBe("page");
  await user.type(
    screen.getByLabelText<HTMLInputElement>("Full name"),
    " updated",
  );
  expect(screen.getByLabelText<HTMLInputElement>("Full name").value).toBe(
    "Mira Chen",
  );
  await user.click(screen.getByRole("switch", { name: "Email notifications" }));
  expect(
    screen
      .getByRole("switch", { name: "Email notifications" })
      .getAttribute("aria-checked"),
  ).toBe("true");
});

test("settings are grouped in three distinct section surfaces", () => {
  render(<SettingsPageExample />);
  const main = screen.getByRole("main", { name: "General settings" });
  expect(main.getAttribute("data-dn-depth")).toBe("1");
  expect(within(main).getAllByRole("separator")).toHaveLength(5);
  expect(
    within(main)
      .getByRole("heading", { name: "General" })
      .closest("[data-dn-depth]"),
  ).toBe(main);
  for (const [name, rows] of [
    [
      "Profile",
      [
        ["textbox", "Full name"],
        ["textbox", "Email address"],
      ],
    ],
    [
      "Workspace",
      [
        ["textbox", "Workspace name"],
        ["textbox", "Website"],
      ],
    ],
    [
      "Preferences",
      [
        ["combobox", "Language"],
        ["combobox", "Time zone"],
        ["switch", "Email notifications"],
        ["switch", "Product updates"],
      ],
    ],
  ] as const) {
    const surface = within(main).getByRole("group", { name });
    expect(surface?.getAttribute("data-dn-depth")).toBe("2");
    const controls = rows.map(([role, label]) =>
      within(surface).getByRole(role, { name: label }),
    );
    for (const control of controls) {
      expect(control.closest("[data-dn-depth]")).toBe(surface);
    }
    const separators = within(surface).getAllByRole("separator");
    expect(separators).toHaveLength(controls.length - 1);
    for (const [index, separator] of separators.entries()) {
      expect(
        controls[index].compareDocumentPosition(separator) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        separator.compareDocumentPosition(controls[index + 1]) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }
  }
});

test("settings row labels name their controls and toggles retain accessible hints", () => {
  render(<SettingsPageExample />);
  for (const name of [
    "Full name",
    "Email address",
    "Workspace name",
    "Website",
    "Language",
    "Time zone",
  ]) {
    const control = screen.getByLabelText(name);
    const labelId = control.getAttribute("aria-labelledby");
    expect(labelId).toBeTruthy();
    const label = document.getElementById(labelId!);
    expect(label?.textContent).toBe(name);
    expect(label?.getAttribute("for")).toBe(control.id);
  }
  for (const [name, hint] of [
    [
      "Email notifications",
      "Get account activity and important workspace notifications",
    ],
    ["Product updates", "Hear about new features and improvements"],
  ]) {
    const control = screen.getByRole("switch", { name });
    const hintId = control.getAttribute("aria-describedby");
    expect(document.getElementById(hintId!)?.textContent).toBe(hint);
    const hintElement = document.getElementById(hintId!);
    expect(screen.getByText(name).parentElement?.contains(hintElement)).toBe(
      true,
    );
  }
});

test("settings inputs, selects, and sidebar search use secondary emphasis", () => {
  render(<SettingsPageExample />);
  const main = screen.getByRole("main", { name: "General settings" });
  const inputs = within(main).getAllByRole("textbox");
  expect(inputs).toHaveLength(4);
  const selects = within(main).getAllByRole("combobox");
  expect(selects).toHaveLength(2);
  for (const select of selects)
    expect(select.getAttribute("data-dn-emphasis")).toBe("secondary");
  for (const input of inputs)
    expect(input.getAttribute("data-dn-emphasis")).toBe("secondary");
  expect(
    screen
      .getByRole("searchbox", { name: "Search settings" })
      .getAttribute("data-dn-emphasis"),
  ).toBe("secondary");
});
