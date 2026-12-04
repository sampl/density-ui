// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import EmployeeDirectoryExample from "./EmployeeDirectoryExample";

// jsdom has no Web Animations API; ScrollArea queries active animations.
Object.defineProperty(HTMLElement.prototype, "getAnimations", {
  configurable: true,
  value: () => [],
});

function employeeTable() {
  return screen.getAllByRole("table")[0];
}

function employeeRow(name: string) {
  return within(employeeTable()).getByRole("row", {
    name: new RegExp(name),
  });
}

function getToast() {
  return screen
    .queryAllByRole("status")
    .find((element) => element.classList.contains("dn-base-ui-toast"))!;
}

test("employee avatars use compact sizes while the profile stays larger", () => {
  render(<EmployeeDirectoryExample />);

  const toolbar = screen.getByLabelText("Directory toolbar");
  const profile = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  expect(
    toolbar.querySelector(".dn-base-ui-avatar")?.getAttribute("data-dn-size"),
  ).toBe("xs");
  expect(
    profile.querySelector(".dn-base-ui-avatar")?.getAttribute("data-dn-size"),
  ).toBe("lg");
  const rowAvatars = employeeTable().querySelectorAll(".dn-base-ui-avatar");
  expect(rowAvatars.length).toBeGreaterThan(0);
  for (const avatar of rowAvatars) {
    expect(avatar.getAttribute("data-dn-size")).toBe("sm");
  }
});

test("Maya is the current profile independently of checkbox selection", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  const profile = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  expect(
    within(profile).getByRole("heading", { name: "Maya Chen" }),
  ).toBeTruthy();
  expect(
    within(within(profile).getByRole("table")).getByText(
      "maya@northstar.example",
    ),
  ).toBeTruthy();
  expect(screen.queryByText("1 selected")).toBeNull();
  const row = employeeRow("Maya Chen").closest("tr")!;
  expect(row.getAttribute("aria-current")).toBe("true");
  await user.click(within(row).getByRole("checkbox"));
  expect(row.getAttribute("aria-current")).toBe("true");
  expect(screen.getByText("1 selected")).toBeTruthy();
  expect(screen.getByRole("complementary", { name: "Employee profile" })).toBe(
    profile,
  );
  expect(
    within(profile).getByRole("heading", { name: "Maya Chen" }),
  ).toBeTruthy();
});

test("the destructive remove affordance dismisses its menu without changing employees", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  const row = employeeRow("Maya Chen");
  await user.click(within(row).getByRole("checkbox"));
  const profile = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  await user.click(
    screen.getByRole("button", { name: "Actions for Maya Chen" }),
  );
  expect(screen.queryByRole("menuitem", { name: "Show email" })).toBeNull();
  const remove = await screen.findByRole("menuitem", {
    name: "Remove employee",
  });
  expect(remove.getAttribute("data-dn-color")).toBe("destructive");
  await user.click(remove);
  expect(
    screen.queryByRole("menuitem", { name: "Remove employee" }),
  ).toBeNull();
  expect(employeeRow("Maya Chen")).toBe(row);
  expect(screen.getByText("1 selected")).toBeTruthy();
  expect(
    within(profile).getByRole("heading", { name: "Maya Chen" }),
  ).toBeTruthy();
  expect(getToast()).toBeUndefined();
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("pending invitations can be resent locally and search exposes an empty state", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  const pending = employeeRow("Leo Martin").closest("tr")!;
  await user.click(
    within(pending).getByRole("button", { name: "Resend invite" }),
  );
  expect(getToast().textContent).toContain("Demo invite resent to Leo Martin");
  const active = employeeRow("Maya Chen").closest("tr")!;
  expect(
    within(active).queryByRole("button", { name: "Resend invite" }),
  ).toBeNull();
  await user.type(
    screen.getByRole("searchbox", { name: "Search employees" }),
    "no matching employee",
  );
  expect(screen.getByText("No employees found")).toBeTruthy();
});

test("bulk invitations count and resend only eligible pending employees", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  for (const name of ["Maya Chen", "Leo Martin"]) {
    const row = employeeRow(name).closest("tr")!;
    await user.click(within(row).getByRole("checkbox"));
  }
  expect(screen.getByText("2 selected")).toBeTruthy();
  const resendSelected = screen.getByRole("button", {
    name: "Resend invites (1)",
  });
  expect(within(resendSelected).getByText("1").className).toContain(
    "dn-base-ui-badge",
  );
  await user.click(resendSelected);
  expect(getToast().textContent).toContain(
    "Demo invites resent to 1 pending employees",
  );
  const pending = employeeRow("Leo Martin").closest("tr")!;
  expect(
    within(pending).getByRole("button", { name: "Resend again" }),
  ).toBeTruthy();
});

test("the directory toolbar spans the workspace and list controls sit beside the profile", () => {
  render(<EmployeeDirectoryExample />);
  const shell = screen.getByLabelText("Employee directory example");
  const toolbar = screen.getByLabelText("Directory toolbar");
  expect(shell.firstElementChild).toBe(toolbar);
  expect(shell.getAttribute("data-dn-depth")).toBe("0");
  expect(within(toolbar).queryByRole("combobox")).toBeNull();
  expect(screen.queryByText("Preview state")).toBeNull();
  const controls = screen.getByLabelText("Employee list controls");
  const list = controls.parentElement!;
  const profile = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  expect(list.firstElementChild).toBe(controls);
  expect(list.contains(employeeTable())).toBe(true);
  const profileRail = screen.getByRole("separator", {
    name: "Resize employee profile",
  });
  expect(list.nextElementSibling).toBe(profileRail);
  expect(profileRail.nextElementSibling).toBe(profile);
  expect(
    within(controls).getByRole("searchbox", { name: "Search employees" }),
  ).toBeTruthy();
  expect(screen.queryByRole("heading", { name: "Employees" })).toBeNull();
  expect(screen.getByText("50 employees")).toBeTruthy();
  expect(
    screen.queryByText("All changes in this example stay in this session."),
  ).toBeNull();
});

test("active employees use neutral outline badges without row or cell semantic colors", () => {
  render(<EmployeeDirectoryExample />);
  const row = employeeRow("Maya Chen").closest("tr")!;
  const badge = within(row).getByText("Active");
  expect(badge.getAttribute("data-dn-appearance")).toBe("outline");
  expect(badge.hasAttribute("data-dn-color")).toBe(false);
  expect(row.hasAttribute("data-dn-color")).toBe(false);
  expect(row.querySelector("td[data-dn-color]")).toBeNull();
});

test("one status column distinguishes invitations from HR setup without offering setup resend", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  expect(screen.queryByRole("columnheader", { name: "Security" })).toBeNull();
  expect(screen.getByRole("columnheader", { name: "Status" })).toBeTruthy();
  const setup = employeeRow("Finn Taylor").closest("tr")!;
  expect(within(setup).getByText("Setup required")).toBeTruthy();
  expect(
    within(setup).queryByRole("button", { name: "Resend invite" }),
  ).toBeNull();
  const invited = employeeRow("Leo Martin").closest("tr")!;
  expect(within(invited).getByText("Invited")).toBeTruthy();
  await user.click(within(setup).getByRole("checkbox"));
  expect(
    screen
      .getByRole("button", { name: "Resend invites (0)" })
      .hasAttribute("disabled"),
  ).toBe(true);
});

test("50 employees paginate, retain all-row selection, and sort raw start dates", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  expect(
    employeeTable()
      .closest(".dn-base-ui-table-wrapper")
      ?.getAttribute("data-dn-padding"),
  ).toBe("md");
  expect(screen.getByText("Page 1 of 2")).toBeTruthy();
  expect(
    within(employeeTable()).getByRole("columnheader", { name: "Manager" }),
  ).toBeTruthy();
  await user.click(screen.getByRole("checkbox", { name: "Select all rows" }));
  expect(screen.getByText("50 selected")).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Next page" }));
  expect(screen.getByText("Page 2 of 2")).toBeTruthy();
  expect(screen.getByText("50 selected")).toBeTruthy();
  expect(
    screen
      .getByRole("checkbox", { name: "Select row clara-powell" })
      .getAttribute("aria-checked"),
  ).toBe("true");
  await user.click(screen.getByRole("button", { name: "Start date" }));
  expect(screen.getByText("Page 1 of 2")).toBeTruthy();
  const firstEmployee = within(employeeTable()).getAllByRole("row")[1];
  expect(within(firstEmployee).getByText("Alice Green")).toBeTruthy();
  expect(screen.getByText("50 selected")).toBeTruthy();
});

test("profile attributes use the simple table with working copies and illustrative edit icons", async () => {
  const user = userEvent.setup();
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  render(<EmployeeDirectoryExample />);
  const profile = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  const attributes = within(profile).getByRole("table");
  expect(attributes.getAttribute("data-dn-table-vertical-align")).toBe(
    "middle",
  );
  expect(profile.querySelector(".dn-base-ui-data-table")).toBeNull();
  for (const name of ["Attribute", "Value", "Actions"]) {
    const header = within(attributes).getByRole("columnheader", { name });
    expect(header.getAttribute("scope")).toBe("col");
    expect(header.querySelector(".employee-directory-sr-only")).toBeTruthy();
  }
  expect(within(attributes).getByText("Start date")).toBeTruthy();
  expect(within(attributes).getByText("Emma Thomas")).toBeTruthy();
  const edit = within(attributes).getByRole("button", { name: "Edit email" });
  expect(edit.getAttribute("data-dn-emphasis")).toBe("secondary");
  await user.click(edit);
  expect(screen.queryByRole("dialog")).toBeNull();
  await user.click(
    within(attributes).getByRole("button", { name: "Copy email" }),
  );
  expect(copy).toHaveBeenCalledWith("maya@northstar.example");
  expect(
    within(attributes)
      .getByRole("button", { name: "Email copied" })
      .getAttribute("data-dn-emphasis"),
  ).toBe("secondary");
  expect(getToast()).toBeUndefined();
  copy.mockRestore();
});

test("selection replaces the count inside the persistent list toolbar", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  const controls = screen.getByLabelText("Employee list controls");
  const search = within(controls).getByRole("searchbox", {
    name: "Search employees",
  });
  const table = employeeTable();
  expect(
    within(controls).getByText("50 employees").getAttribute("data-dn-emphasis"),
  ).toBe("secondary");
  await user.click(screen.getByRole("checkbox", { name: "Select row leo" }));
  expect(screen.queryByText("50 employees")).toBeNull();
  expect(
    within(controls).getByText("1 selected").getAttribute("data-dn-emphasis"),
  ).toBe("primary");
  expect(
    within(controls).getByRole("button", { name: "Resend invites (1)" }),
  ).toBeTruthy();
  expect(
    within(controls).getByRole("searchbox", { name: "Search employees" }),
  ).toBe(search);
  expect(employeeTable()).toBe(table);
  await user.click(
    within(controls).getByRole("button", { name: "Clear selection" }),
  );
  expect(within(controls).getByText("50 employees")).toBeTruthy();
  expect(employeeTable()).toBe(table);
});

test("clicking another employee and pressing Escape keep Maya’s profile visible", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  const sidebar = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  const otherRow = employeeRow("Leo Martin");
  expect(otherRow.tabIndex).toBe(-1);
  await user.click(otherRow);
  await user.keyboard("{Escape}");
  expect(
    within(sidebar).getByRole("heading", { name: "Maya Chen" }),
  ).toBeTruthy();
  expect(
    within(sidebar).queryByRole("heading", { name: "Leo Martin" }),
  ).toBeNull();
  expect(
    within(sidebar).queryByRole("button", { name: "Close profile" }),
  ).toBeNull();
  const history = within(sidebar).getByRole("list", {
    name: "Employee history",
  });
  expect(within(history).getAllByRole("listitem")).toHaveLength(8);
  expect(
    within(history)
      .getByText("Workspace access reviewed")
      .getAttribute("data-dn-emphasis"),
  ).toBe("secondary");
  expect(
    within(history)
      .getAllByText("Nov 6, 2026")[0]
      .getAttribute("data-dn-emphasis"),
  ).toBe("tertiary");
});

test("the employee directory brand and navigation retain only the requested rail controls", () => {
  render(<EmployeeDirectoryExample />);
  expect(screen.getByText("Employee directory")).toBeTruthy();
  const navigation = screen.getByRole("navigation", {
    name: "Workspace navigation",
  });
  expect(within(navigation).queryByRole("separator")).toBeNull();
  expect(
    within(navigation)
      .getAllByRole("button")
      .map((button) => button.getAttribute("aria-label")),
  ).toEqual([
    "Employees",
    "Organization",
    "Applications",
    "Access",
    "Security",
    "Invitations",
    "Activity",
    "Settings",
  ]);
  expect(
    within(navigation).queryByRole("button", { name: "Northstar workspace" }),
  ).toBeNull();
});

test("copied feedback is per field and repeats restart its two-second duration", async () => {
  userEvent.setup();
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  render(<EmployeeDirectoryExample />);
  vi.useFakeTimers();
  try {
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Copy email" }));
    });
    expect(screen.getByRole("button", { name: "Email copied" })).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Copy department" }),
    ).toBeTruthy();
    expect(getToast()).toBeUndefined();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Email copied" }));
    });
    act(() => {
      vi.advanceTimersByTime(1999);
    });
    expect(screen.getByRole("button", { name: "Email copied" })).toBeTruthy();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.getByRole("button", { name: "Copy email" })).toBeTruthy();
    expect(copy).toHaveBeenCalledTimes(2);
  } finally {
    vi.useRealTimers();
    copy.mockRestore();
  }
});

test("a failed repeat copy clears prior success and keeps the existing failure feedback", async () => {
  const user = userEvent.setup();
  const copy = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValueOnce()
    .mockRejectedValueOnce(new Error("Clipboard unavailable"));
  render(<EmployeeDirectoryExample />);
  await user.click(screen.getByRole("button", { name: "Copy email" }));
  await user.click(screen.getByRole("button", { name: "Email copied" }));
  expect(screen.getByRole("button", { name: "Copy email" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Email copied" })).toBeNull();
  expect(getToast().textContent).toContain("Unable to copy email");
  copy.mockRestore();
});

test.each(["hover", "focus"] as const)(
  "directory information opens on %s",
  async (interaction) => {
    const user = userEvent.setup();
    render(<EmployeeDirectoryExample />);
    const toolbar = screen.getByLabelText("Directory toolbar");
    const info = within(toolbar).getByRole("button", {
      name: "About the employee directory",
    });
    if (interaction === "hover") await user.hover(info);
    else {
      await user.tab();
      expect(document.activeElement).toBe(info);
    }
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip.textContent).toContain(
      "Browse employee profiles, app access, and account status.",
    );
    expect(info.getAttribute("aria-describedby")).toBe(tooltip.id);
  },
);

test("the employee table and profile own separate scroll viewports inside a fixed workspace", () => {
  render(<EmployeeDirectoryExample />);
  const shell = screen.getByRole("region", {
    name: "Employee directory example",
  });
  const tableViewport = employeeTable().closest(
    ".dn-base-ui-scroll-area-viewport",
  )!;
  const profile = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  const profileViewport = profile.querySelector(
    ".dn-base-ui-scroll-area-viewport",
  )!;
  const listControls = screen.getByLabelText("Employee list controls");
  const listPane = listControls.parentElement!;
  const workspace = listPane.parentElement!;
  expect(tableViewport).not.toBe(profileViewport);
  expect(tableViewport.contains(profile)).toBe(false);
  expect(profileViewport.contains(employeeTable())).toBe(false);
  expect(tableViewport.contains(listControls)).toBe(false);
  expect(profileViewport.contains(listControls)).toBe(false);
  for (const parent of [shell, workspace, listPane, profile]) {
    expect(parent.getAttribute("data-dn-view-overflow")).toBe("hidden");
  }
  expect(
    employeeTable()
      .closest(".dn-base-ui-table-wrapper")
      ?.getAttribute("data-dn-table-scroll"),
  ).not.toBe("false");
});
