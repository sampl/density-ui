// @vitest-environment jsdom
// cspell:ignore Worktrees
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import SettingsPageExample from "./SettingsPageExample";

test("the static settings dialog stays inside its frame and leaves host controls available", async () => {
  const user = userEvent.setup();
  render(
    <>
      <button type="button">Example picker</button>
      <SettingsPageExample />
    </>,
  );

  const frame = screen.getByLabelText("Settings page example");
  const dialog = within(frame).getByRole("dialog", { name: "Settings" });
  expect(
    within(dialog).getByRole("main", { name: "General settings" }),
  ).toBeTruthy();
  const backdrop = frame.querySelector<HTMLElement>(
    ".settings-example-backdrop",
  );
  if (!backdrop) throw new Error("Expected the settings backdrop");
  await user.click(backdrop);
  const close = within(dialog).getByRole("button", { name: "Close settings" });
  expect(close.getAttribute("aria-disabled")).toBe("true");
  await user.click(close);
  await user.keyboard("{Escape}");
  expect(within(frame).getByRole("dialog", { name: "Settings" })).toBe(dialog);
  expect(within(frame).queryByText("Workspace overview")).toBeNull();
  expect(within(frame).queryByText("Aster Studio")).toBeNull();
  expect(
    within(frame).queryByRole("button", { name: "Open settings" }),
  ).toBeNull();

  within(dialog).getByRole("searchbox", { name: "Search settings" }).focus();
  await user.tab({ shift: true });
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "Example picker" }),
  );
});

test("settings preview shows categories and common SaaS settings", () => {
  render(<SettingsPageExample />);
  const sidebar = screen.getByRole("complementary", {
    name: "Settings sidebar",
  });
  expect(
    within(sidebar).queryByRole("heading", { name: "Settings" }),
  ).toBeNull();
  expect(within(sidebar).queryByRole("button", { name: "Back" })).toBeNull();
  const search = within(sidebar).getByRole("searchbox", {
    name: "Search settings",
  });
  expect(within(sidebar).queryByRole("separator")).toBeNull();
  expect(within(sidebar).queryByText("Aster Studio")).toBeNull();
  const navigation = screen.getByRole("navigation", {
    name: "Settings categories",
  });
  expect(navigation.parentElement?.contains(search)).toBe(true);
  expect(navigation.parentElement?.getAttribute("data-dn-gap")).toBe("3xl");
  const categories = within(navigation);
  for (const [name, labels] of [
    ["Preferences", ["General", "Notifications", "Appearance"]],
    [
      "Account and access",
      [
        "Account",
        "Members",
        "Billing and payments",
        "Usage",
        "Security",
        "Parental limits",
      ],
    ],
    [
      "Tools",
      ["Plugins", "Computer use", "Cloud", "Worktrees", "Git", "Remote access"],
    ],
  ] as const) {
    const group = within(categories.getByRole("group", { name }));
    expect(group.getByText(name).getAttribute("data-dn-emphasis")).toBe(
      "tertiary",
    );
    const rows = group.getAllByRole("button");
    expect(rows.map((row) => row.textContent)).toEqual(labels);
    for (const row of rows) {
      expect(row.closest("[data-dn-size]")?.getAttribute("data-dn-size")).toBe(
        "md",
      );
      expect(row.getAttribute("data-dn-emphasis")).toBe("secondary");
      expect(row.hasAttribute("data-selected")).toBe(
        row.textContent === "General",
      );
    }
  }
  for (const heading of ["General", "Profile", "Workspace", "Preferences"]) {
    expect(screen.queryByRole("heading", { name: heading })).toBeNull();
  }
  for (const description of [
    "Manage your profile, workspace, and preferences",
    "Your personal details in this workspace.",
    "The details your team sees across the app.",
    "Choose how you work and what you hear from us.",
  ]) {
    expect(screen.queryByText(description)).toBeNull();
  }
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
  expect(screen.getByRole("dialog", { name: "Settings" })).toBeTruthy();
  for (const name of ["Language", "Time zone"]) {
    const select = screen.getByRole("combobox", { name });
    const value = select.textContent;
    await user.click(select);
    await user.keyboard("{ArrowDown}{Enter}");
    expect(select.textContent).toBe(value);
  }
  await user.click(screen.getByRole("button", { name: "Members" }));
  await user.click(
    screen.getByRole("button", { name: "Billing and payments" }),
  );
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
  expect(main.getAttribute("data-dn-depth")).toBe("-2");
  const sidebar = screen.getByRole("complementary", {
    name: "Settings sidebar",
  });
  expect(sidebar.getAttribute("data-dn-depth")).toBe("0");
  expect(within(main).getAllByRole("separator")).toHaveLength(5);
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
    expect(surface?.getAttribute("data-dn-depth")).toBe("1");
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
