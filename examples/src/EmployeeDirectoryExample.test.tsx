// @vitest-environment jsdom
import "../../src/react/test/setup";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import EmployeeDirectoryExample from "./EmployeeDirectoryExample";

// jsdom has no Web Animations API; ScrollArea queries active animations.
Object.defineProperty(HTMLElement.prototype, "getAnimations", {
  configurable: true,
  value: () => [],
});

function employeeRow(name: string) {
  return within(screen.getAllByRole("table")[0]).getByRole("row", {
    name: new RegExp(name),
  });
}

function getToast() {
  return screen
    .queryAllByRole("status")
    .find((element) => element.classList.contains("dn-base-ui-toast"))!;
}

test("employee profiles open separately from checkbox selection", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  await user.click(employeeRow("Maya Chen"));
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
  await user.click(within(row).getByRole("checkbox"));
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
  await user.click(row);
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

test("workspace controls sit above the rail and search shares the heading", () => {
  render(<EmployeeDirectoryExample />);
  const shell = screen.getByLabelText("Employee directory example");
  const toolbar = screen.getByLabelText("Directory toolbar");
  expect(shell.firstElementChild).toBe(toolbar);
  expect(within(toolbar).queryByRole("combobox")).toBeNull();
  expect(screen.queryByText("Preview state")).toBeNull();
  const controls = screen.getByLabelText("Employee list controls");
  expect(
    within(controls).getByRole("searchbox", { name: "Search employees" }),
  ).toBeTruthy();
  expect(screen.queryByRole("heading", { name: "Employees" })).toBeNull();
  expect(screen.getByText("50 employees")).toBeTruthy();
  expect(
    screen.queryByText("All changes in this example stay in this session."),
  ).toBeNull();
  expect(screen.getByText("Select an employee to view details")).toBeTruthy();
});

test("active employees use neutral outline badges without row or cell semantic colors", () => {
  render(<EmployeeDirectoryExample />);
  const row = employeeRow("Maya Chen").closest("tr")!;
  const badge = within(row).getByText("Active");
  expect(badge.getAttribute("data-dn-emphasis")).toBe("outline");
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
  expect(screen.getByRole("table").getAttribute("data-dn-cell-padding")).toBe(
    "lg",
  );
  expect(screen.getByText("Page 1 of 2")).toBeTruthy();
  expect(screen.getByRole("columnheader", { name: "Manager" })).toBeTruthy();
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
  const firstEmployee = within(screen.getByRole("table")).getAllByRole(
    "row",
  )[1];
  expect(within(firstEmployee).getByText("Alice Green")).toBeTruthy();
  expect(screen.getByText("50 selected")).toBeTruthy();
});

test("profile attributes use the simple table with working copies and illustrative edit icons", async () => {
  const user = userEvent.setup();
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  render(<EmployeeDirectoryExample />);
  await user.click(employeeRow("Maya Chen"));
  const profile = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  const attributes = within(profile).getByRole("table");
  expect(profile.querySelector(".dn-base-ui-data-table")).toBeNull();
  expect(
    within(attributes)
      .getAllByRole("columnheader")
      .map((header) => header.textContent),
  ).toEqual(["Attribute", "Value", "Actions"]);
  expect(within(attributes).getByText("Start date")).toBeTruthy();
  expect(within(attributes).getByText("Emma Thomas")).toBeTruthy();
  const edit = within(attributes).getByRole("button", { name: "Edit email" });
  expect(edit.getAttribute("data-dn-emphasis")).toBe("ghost-secondary");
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
  ).toBe("ghost-secondary");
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
  const table = screen.getByRole("table");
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
  expect(screen.getByRole("table")).toBe(table);
  await user.click(
    within(controls).getByRole("button", { name: "Clear selection" }),
  );
  expect(within(controls).getByText("50 employees")).toBeTruthy();
  expect(screen.getByRole("table")).toBe(table);
});

test("the profile reserves an empty sidebar and shows history with a close action", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  const sidebar = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  expect(
    within(sidebar)
      .getByText("Select an employee to view details")
      .getAttribute("data-dn-emphasis"),
  ).toBe("ghost-tertiary");
  await user.click(employeeRow("Maya Chen"));
  expect(screen.getByRole("complementary", { name: "Employee profile" })).toBe(
    sidebar,
  );
  const history = within(sidebar).getByRole("list", {
    name: "Employee history",
  });
  expect(within(history).getAllByRole("listitem")).toHaveLength(8);
  expect(
    within(sidebar).getByRole("button", { name: "Close profile" }),
  ).toBeTruthy();
  await user.keyboard("{Escape}");
  expect(
    within(sidebar).getByText("Select an employee to view details"),
  ).toBeTruthy();
});

test("invited profiles place resend below status and retain an unaccepted history", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  await user.click(employeeRow("Leo Martin"));
  const sidebar = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  const invite = within(sidebar).getByRole("button", { name: "Resend invite" });
  expect(invite.parentElement).toBe(
    within(sidebar).getByText("Invited").parentElement,
  );
  const history = within(sidebar).getByRole("list", {
    name: "Employee history",
  });
  expect(within(history).getByText("Invitation sent")).toBeTruthy();
  expect(
    within(history).queryByText("Workspace invitation accepted"),
  ).toBeNull();
  await user.click(invite);
  expect(getToast().textContent).toContain("Demo invite resent to Leo Martin");
});

test("whole employee rows open by keyboard while checkbox selection remains separate", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  const row = employeeRow("Maya Chen");
  expect(
    within(row).queryByRole("button", { name: "View profile for Maya Chen" }),
  ).toBeNull();
  expect(row.tabIndex).toBe(0);
  row.focus();
  await user.keyboard("{Enter}");
  const sidebar = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  expect(
    within(sidebar).getByRole("heading", { name: "Maya Chen" }),
  ).toBeTruthy();
  expect(screen.getByText("50 employees")).toBeTruthy();
  await user.keyboard("{Escape}");
  row.focus();
  await user.keyboard(" ");
  expect(
    within(sidebar).getByRole("heading", { name: "Maya Chen" }),
  ).toBeTruthy();
  const history = within(sidebar).getByRole("list", {
    name: "Employee history",
  });
  expect(
    within(history)
      .getByText("Workspace access reviewed")
      .getAttribute("data-dn-emphasis"),
  ).toBe("secondary");
  expect(
    within(history)
      .getAllByText("Nov 6, 2026")[0]
      .getAttribute("data-dn-emphasis"),
  ).toBe("ghost-tertiary");
});

test("the employee directory brand and navigation retain only the requested rail controls", () => {
  render(<EmployeeDirectoryExample />);
  expect(screen.getByText("Employee directory")).toBeTruthy();
  const navigation = screen.getByRole("navigation", {
    name: "Workspace navigation",
  });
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

test("closing the viewed profile preserves the reserved sidebar and checkbox selection", async () => {
  const user = userEvent.setup();
  render(<EmployeeDirectoryExample />);
  const row = employeeRow("Maya Chen");
  const checkbox = within(row).getByRole("checkbox");
  await user.click(checkbox);
  await user.click(row);
  const sidebar = screen.getByRole("complementary", {
    name: "Employee profile",
  });
  await user.click(
    within(sidebar).getByRole("button", { name: "Close profile" }),
  );
  expect(screen.getByRole("complementary", { name: "Employee profile" })).toBe(
    sidebar,
  );
  expect(
    within(sidebar).getByText("Select an employee to view details"),
  ).toBeTruthy();
  expect(screen.getByText("1 selected")).toBeTruthy();
  expect(checkbox.getAttribute("aria-checked")).toBe("true");
  expect(
    within(sidebar).queryByRole("button", { name: "Close profile" }),
  ).toBeNull();
});

test("copied feedback is per field and repeats restart its two-second duration", async () => {
  const user = userEvent.setup();
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  render(<EmployeeDirectoryExample />);
  await user.click(employeeRow("Maya Chen"));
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

test("late clipboard completion from a prior employee never changes the new profile", async () => {
  const user = userEvent.setup();
  let finishCopy!: () => void;
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockImplementation(
    () =>
      new Promise<void>((resolve) => {
        finishCopy = resolve;
      }),
  );
  render(<EmployeeDirectoryExample />);
  await user.click(employeeRow("Maya Chen"));
  await user.click(screen.getByRole("button", { name: "Copy email" }));
  await user.click(employeeRow("Leo Martin"));
  await act(async () => {
    finishCopy();
  });
  expect(screen.getByRole("button", { name: "Copy email" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Email copied" })).toBeNull();
  expect(getToast()).toBeUndefined();
  copy.mockRestore();
});

test("a failed repeat copy clears prior success and keeps the existing failure feedback", async () => {
  const user = userEvent.setup();
  const copy = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValueOnce()
    .mockRejectedValueOnce(new Error("Clipboard unavailable"));
  render(<EmployeeDirectoryExample />);
  await user.click(employeeRow("Maya Chen"));
  await user.click(screen.getByRole("button", { name: "Copy email" }));
  await user.click(screen.getByRole("button", { name: "Email copied" }));
  expect(screen.getByRole("button", { name: "Copy email" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Email copied" })).toBeNull();
  expect(getToast().textContent).toContain("Unable to copy email");
  copy.mockRestore();
});
