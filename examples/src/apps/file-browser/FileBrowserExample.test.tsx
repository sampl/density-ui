// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";
import FileBrowserExample from "./FileBrowserExample";
import IdeExample from "../code-editor-ide/IdeExample";

// jsdom has no Web Animations API; ScrollArea queries active animations.
Object.defineProperty(HTMLElement.prototype, "getAnimations", {
  configurable: true,
  value: () => [],
});

function fileTable() {
  return screen.getByRole("table", { name: "Files" });
}

function fileRow(name: string) {
  return within(fileTable()).getByText(name, { exact: true }).closest("tr")!;
}

function disclosure(name: string) {
  return fileRow(name).querySelector<HTMLButtonElement>(
    "button[aria-expanded]",
  )!;
}

test("nested folders retain expansion without checkbox selection", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  expect(within(fileTable()).queryByRole("checkbox")).toBeNull();
  expect(screen.queryByRole("button", { name: "Clear selection" })).toBeNull();
  await user.click(disclosure("Product"));
  await user.click(disclosure("Launch"));
  expect(fileRow("Launch checklist.docx")).toBeTruthy();
  await user.click(fileRow("Launch checklist.docx"));
  const details = screen.getByRole("complementary", { name: "File details" });
  await user.click(disclosure("Product"));
  expect(within(fileTable()).queryByText("Launch checklist.docx")).toBeNull();
  expect(
    within(details).getByRole("heading", { name: "Launch checklist.docx" }),
  ).toBeTruthy();
  await user.click(disclosure("Product"));
  expect(fileRow("Launch checklist.docx")).toBeTruthy();
  expect(within(fileTable()).queryByRole("checkbox")).toBeNull();
});

test("search opens ancestor paths, includes matched folder contents, and restores expansion", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  const search = screen.getByRole("searchbox", { name: "Search files" });
  await user.type(search, "checklist");
  expect(fileRow("Product")).toBeTruthy();
  expect(fileRow("Launch")).toBeTruthy();
  expect(fileRow("Launch checklist.docx")).toBeTruthy();
  expect(within(fileTable()).queryByText("Budget.xlsx")).toBeNull();
  await user.clear(search);
  expect(disclosure("Product").getAttribute("aria-expanded")).toBe("false");
  expect(within(fileTable()).queryByText("Launch checklist.docx")).toBeNull();
  await user.type(search, "Launch");
  expect(fileRow("Messaging.docx")).toBeTruthy();
  await user.clear(search);
  await user.type(search, "no matching file");
  expect(screen.getByText("No files found")).toBeTruthy();
});

test("row activation updates preview while folder expansion stays separate", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  const details = screen.getByRole("complementary", { name: "File details" });
  await user.click(fileRow("Budget.xlsx"));
  expect(
    within(details).getByRole("heading", { name: "Budget.xlsx" }),
  ).toBeTruthy();
  expect(
    within(details).getByRole("cell", { name: "Spreadsheet" }),
  ).toBeTruthy();
  await user.click(disclosure("Brand"));
  expect(
    within(details).getByRole("heading", { name: "Budget.xlsx" }),
  ).toBeTruthy();
});

test("sorting orders siblings while keeping descendants below their parents", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  await user.click(disclosure("Product"));
  await user.click(disclosure("Launch"));
  await user.click(screen.getByRole("button", { name: /^Name$/ }));
  const rows = within(fileTable()).getAllByRole("row").slice(1);
  const names = rows.map((row) => row.textContent);
  expect(names[0]).toContain("Architecture overview.pdf");
  expect(
    names.findIndex((name) => name?.includes("Launch checklist.docx")),
  ).toBeGreaterThan(names.findIndex((name) => name?.includes("Product")));
  expect(screen.queryByText(/Page 1 of/)).toBeNull();
});

test("file controls use the app toolbar, a prominent folder trail, and one compact view row", () => {
  render(<FileBrowserExample />);
  const toolbar = screen.getByRole("toolbar", { name: "File browser toolbar" });
  expect(
    within(toolbar).getByRole("searchbox", { name: "Search files" }),
  ).toBeTruthy();
  const trail = screen.getByRole("navigation", { name: "File location" });
  expect(trail.getAttribute("data-dn-size")).toBe("lg");
  expect(trail.querySelectorAll("img")).toHaveLength(2);
  expect(
    within(trail).getByRole("button", { name: "Northstar workspace" }),
  ).toBeTruthy();
  expect(
    within(trail)
      .getByRole("button", { name: "All files" })
      .getAttribute("aria-current"),
  ).toBe("page");
  expect(trail.querySelector("button button, button a, a button")).toBeNull();
  expect(screen.queryByRole("heading", { name: "All files" })).toBeNull();
  expect(screen.getByRole("main", { name: "Workspace files" })).toBeTruthy();
  const viewControls = screen.getByLabelText("File view controls");
  expect(within(viewControls).getByText("64 items")).toBeTruthy();
  expect(
    within(viewControls).getByRole("button", { name: "List view" }),
  ).toBeTruthy();
  expect(screen.queryByLabelText("File list controls")).toBeNull();
  expect(screen.queryByText("Name, owner, and activity")).toBeNull();
  const navigation = screen.getByRole("group", {
    name: "File navigation",
  });
  const upgrade = within(toolbar).getByRole("button", { name: "Upgrade" });
  expect(upgrade.nextElementSibling).toBe(
    within(toolbar).getByRole("button", { name: "Settings" }),
  );
  expect(
    within(navigation).queryByRole("button", { name: "Upgrade" }),
  ).toBeNull();
  expect(within(navigation).getByLabelText("Storage used")).toBeTruthy();
  expect(within(navigation).getByText("3.2 GB of 10 GB used")).toBeTruthy();
});

const paneStorageKey = "density-ui:example-pane-sizes:v1:file-browser";

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.removeItem(paneStorageKey);
});

function prepareDetailsRail() {
  const rail = screen.getByRole("separator", { name: "Resize file details" });
  Object.defineProperty(rail.previousElementSibling, "offsetWidth", {
    value: 800,
    configurable: true,
  });
  Object.defineProperty(rail.nextElementSibling, "offsetWidth", {
    value: 320,
    configurable: true,
  });
  Object.defineProperty(rail.parentElement, "offsetWidth", {
    value: 1121,
    configurable: true,
  });
  vi.spyOn(rail.parentElement!, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 1121, 600),
  );
  const details = screen.getByRole("complementary", { name: "File details" });
  expect(rail.nextElementSibling).toBe(details);
  expect(rail.getAttribute("aria-controls")).toBe(details.id);
  return { rail, details };
}

test("file details resize by keyboard and restore the saved width", () => {
  const { unmount } = render(<FileBrowserExample />);
  const { rail, details } = prepareDetailsRail();
  fireEvent.keyDown(rail, { key: "ArrowLeft" });
  expect(details.style.flexBasis).toContain("336px");
  expect(JSON.parse(localStorage.getItem(paneStorageKey)!)).toEqual({
    details: 336,
  });
  unmount();
  render(<FileBrowserExample />);
  expect(
    screen.getByRole("complementary", { name: "File details" }).style.flexBasis,
  ).toContain("336px");
});

test("dragging the details rail updates its width and stops on pointer release", () => {
  render(<FileBrowserExample />);
  const { rail, details } = prepareDetailsRail();
  fireEvent.pointerDown(rail, { pointerId: 2, button: 0, clientX: 800 });
  fireEvent.pointerMove(rail, { pointerId: 2, clientX: 760 });
  expect(details.style.flexBasis).toContain("360px");
  expect(JSON.parse(localStorage.getItem(paneStorageKey)!)).toEqual({
    details: 360,
  });
  fireEvent.pointerUp(rail, { pointerId: 2 });
  fireEvent.pointerMove(rail, { pointerId: 2, clientX: 720 });
  expect(JSON.parse(localStorage.getItem(paneStorageKey)!)).toEqual({
    details: 360,
  });
});

test("file and folder artwork is shared with the IDE across browser surfaces", () => {
  render(<FileBrowserExample />);
  render(<IdeExample />);
  const ideFiles = screen.getByRole("treegrid", { name: "Files" });
  const ideFolder = within(ideFiles)
    .getByRole("row", { name: "scripts" })
    .querySelector("img")!;
  const folder = fileRow("Product").querySelector("img")!;
  expect(folder.src).toBe(ideFolder.src);
  const trail = screen.getByRole("navigation", { name: "File location" });
  for (const image of trail.querySelectorAll("img"))
    expect(image.src).toBe(folder.src);
  const navigation = screen.getByRole("group", {
    name: "File navigation",
  });
  expect(
    within(
      within(navigation).getByRole("navigation", { name: "Saved favorites" }),
    )
      .getByText("Product")
      .closest("li")
      ?.querySelector("img")?.src,
  ).toBe(folder.src);
  const document = fileRow("Team meeting.docx").querySelector("img")!;
  expect(document.src).toContain("/assets/ide/document.svg");
  expect(document.width).toBe(16);
  expect(
    screen
      .getByLabelText("File browser example")
      .getAttribute("data-file-icon-license"),
  ).toBe(
    screen
      .getByLabelText("IDE command example")
      .getAttribute("data-file-icon-license"),
  );
});

test("the workspace shows twenty-eight root records with grouped navigation and separate date metadata", () => {
  render(<FileBrowserExample />);
  expect(within(fileTable()).getAllByRole("row")).toHaveLength(29);
  const rowNames = within(fileTable())
    .getAllByRole("row")
    .slice(1)
    .map((row) => row.querySelector("td")?.textContent);
  expect(new Set(rowNames).size).toBe(28);
  const navigation = screen.getByRole("group", {
    name: "File navigation",
  });
  const workspace = within(navigation).getByRole("navigation", {
    name: "Workspace navigation",
  });
  expect(
    within(workspace)
      .getAllByRole("button")
      .map((button) => button.textContent),
  ).toEqual(["All files", "Cloud files", "Recent"]);
  const drives = within(navigation).getByRole("navigation", {
    name: "Team drives",
  });
  expect(
    within(drives)
      .getAllByRole("button")
      .map((button) => button.textContent),
  ).toEqual(["Product", "Design", "Operations"]);
  expect(within(navigation).getByRole("button", { name: "New" })).toBeTruthy();
  const toolbar = screen.getByRole("toolbar", { name: "File browser toolbar" });
  expect(
    within(toolbar).getByRole("button", { name: "Settings" }),
  ).toBeTruthy();
  expect(
    within(toolbar).queryByRole("button", { name: "Workspace actions" }),
  ).toBeNull();
  const details = screen.getByRole("complementary", { name: "File details" });
  const information = within(details).getByRole("table", {
    name: "File information",
  });
  expect(
    within(information).queryByRole("rowheader", { name: "Modified" }),
  ).toBeNull();
  const dates = within(details).getByRole("table", { name: "File dates" });
  expect(
    within(dates).getByRole("rowheader", { name: "Created" }),
  ).toBeTruthy();
  expect(
    within(dates).getByRole("rowheader", { name: "Modified" }),
  ).toBeTruthy();
  expect(dates.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(within(details).queryByText("Preview")).toBeNull();
  expect(
    within(details).queryByText("Shared with the Northstar team."),
  ).toBeNull();
});

test("illustrative filters retain their selections while file browsing keeps working", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  for (const [name, option] of [
    ["Type", "Documents"],
    ["Sharing", "Workspace"],
    ["Time", "Past 7 days"],
  ]) {
    expect(
      screen.getByRole("combobox", { name }).getAttribute("data-dn-emphasis"),
    ).toBe("tertiary");
    expect(
      screen.getByRole("combobox", { name }).getAttribute("data-dn-appearance"),
    ).toBe("ghost");
    await user.click(screen.getByRole("combobox", { name }));
    await user.click(await screen.findByRole("option", { name: option }));
    expect(screen.getByRole("combobox", { name }).textContent).toContain(
      option,
    );
  }
  expect(within(fileTable()).getAllByRole("row")).toHaveLength(29);
  await user.click(disclosure("Product"));
  expect(fileRow("Project brief.docx")).toBeTruthy();
  await user.type(
    screen.getByRole("searchbox", { name: "Search files" }),
    "Budget",
  );
  expect(fileRow("Budget.xlsx")).toBeTruthy();
  expect(within(fileTable()).queryByText("Product")).toBeNull();
});

test("the initial file list and expanded siblings are alphabetical, including after search clears", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  function names() {
    return Array.from(
      fileTable().querySelectorAll("tbody tr"),
      (row) => row.querySelectorAll("td")[0].textContent,
    );
  }
  const rootNames = [
    "Architecture overview.pdf",
    "Brand",
    "Budget.xlsx",
    "Campaign cover.png",
    "Customer feedback.docx",
    "Customer success",
    "Directory update.docx",
    "Engineering",
    "Finance",
    "Launch timeline.xlsx",
    "Legal",
    "Marketing",
    "Operations",
    "People",
    "Procurement plan.xlsx",
    "Product",
    "Release notes.docx",
    "Reports",
    "Research",
    "Sales",
    "Team goals.docx",
    "Team meeting.docx",
    "Team photo.png",
    "Welcome guide.pdf",
    "Workshop schedule.xlsx",
    "Workspace diagram.png",
    "Workspace photo.png",
    "Workspace proposal.pdf",
  ];
  expect(names()).toEqual(rootNames);
  await user.click(disclosure("Product"));
  await user.click(disclosure("Launch"));
  const expandedNames = names();
  const productIndex = expandedNames.indexOf("Product");
  expect(expandedNames.slice(productIndex, productIndex + 8)).toEqual([
    "Product",
    "Launch",
    "Launch checklist.docx",
    "Messaging.docx",
    "Timeline.xlsx",
    "Project brief.docx",
    "Research",
    "Roadmap.xlsx",
  ]);
  const search = screen.getByRole("searchbox", { name: "Search files" });
  await user.type(search, "Launch");
  expect(names()).toEqual([
    "Launch timeline.xlsx",
    "Product",
    "Launch",
    "Launch checklist.docx",
    "Messaging.docx",
    "Timeline.xlsx",
  ]);
  await user.clear(search);
  expect(names()).toEqual(expandedNames);
  const nameSort = screen.getByRole("button", { name: /^Name$/ });
  await user.click(nameSort);
  await user.click(nameSort);
  expect(names()[0]).toBe("Workspace proposal.pdf");
  await user.click(nameSort);
  expect(names()).toEqual(expandedNames);
});

test("the details header names the file and Download follows its blank preview", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  const details = screen.getByRole("complementary", { name: "File details" });
  const preview = within(details).getByRole("img", {
    name: "Document preview for Project brief.docx",
  });
  expect(preview.classList.contains("dn-base-ui-canvas")).toBe(true);
  const paper = preview.querySelector('[data-dn-depth="2"]')!;
  expect(paper).toBeTruthy();
  expect(paper.childElementCount).toBe(0);
  expect(paper.textContent).toBe("");
  expect(preview.querySelector("img")).toBeNull();
  const heading = within(details).getByRole("heading", {
    name: "Project brief.docx",
  });
  const download = within(details).getByRole("button", { name: "Download" });
  expect(
    heading.compareDocumentPosition(preview) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(within(details).queryByText("Northstar workspace")).toBeNull();
  expect(
    preview.compareDocumentPosition(download) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    within(screen.getByRole("group", { name: "File navigation" })).queryByRole(
      "separator",
    ),
  ).toBeNull();
  await user.click(fileRow("Team meeting.docx"));
  expect(
    within(details).getByRole("img", {
      name: "Document preview for Team meeting.docx",
    }),
  ).toBeTruthy();
  expect(
    within(details).getByRole("heading", { name: "Team meeting.docx" }),
  ).toBeTruthy();
});

function prepareNavigationRail() {
  const rail = screen.getByRole("separator", {
    name: "Resize file navigation",
  });
  const navigation = screen.getByRole("group", {
    name: "File navigation",
  });
  expect(rail.previousElementSibling).toBe(navigation);
  expect(rail.getAttribute("aria-controls")).toBe(navigation.id);
  Object.defineProperty(navigation, "offsetWidth", {
    value: 240,
    configurable: true,
  });
  Object.defineProperty(rail.nextElementSibling, "offsetWidth", {
    value: 1160,
    configurable: true,
  });
  Object.defineProperty(rail.parentElement, "offsetWidth", {
    value: 1401,
    configurable: true,
  });
  vi.spyOn(rail.parentElement!, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 700.5, 600),
  );
  return { rail, navigation };
}

test("navigation keyboard resizing preserves both pane widths across mounts and respects bounds", () => {
  const { unmount } = render(<FileBrowserExample />);
  const { rail, navigation } = prepareNavigationRail();
  fireEvent.keyDown(rail, { key: "ArrowRight" });
  expect(navigation.style.flexBasis).toContain("256px");
  const { rail: detailsRail } = prepareDetailsRail();
  fireEvent.keyDown(detailsRail, { key: "ArrowLeft" });
  expect(JSON.parse(localStorage.getItem(paneStorageKey)!)).toEqual({
    navigation: 256,
    details: 336,
  });
  unmount();
  render(<FileBrowserExample />);
  expect(
    screen.getByRole("group", { name: "File navigation" }).style.flexBasis,
  ).toContain("256px");
  expect(
    screen.getByRole("complementary", { name: "File details" }).style.flexBasis,
  ).toContain("336px");
  const reopened = prepareNavigationRail();
  fireEvent.keyDown(reopened.rail, { key: "Home" });
  expect(reopened.navigation.style.flexBasis).toContain("192px");
  fireEvent.keyDown(reopened.rail, { key: "End" });
  expect(reopened.navigation.style.flexBasis).toContain("984px");
  expect(JSON.parse(localStorage.getItem(paneStorageKey)!)).toEqual({
    navigation: 984,
    details: 336,
  });
});

test("navigation dragging accounts for preview scale and persists until pointer release", () => {
  render(<FileBrowserExample />);
  const { rail, navigation } = prepareNavigationRail();
  fireEvent.pointerDown(rail, { pointerId: 3, button: 0, clientX: 100 });
  fireEvent.pointerMove(rail, { pointerId: 3, clientX: 120 });
  expect(navigation.style.flexBasis).toContain("280px");
  expect(JSON.parse(localStorage.getItem(paneStorageKey)!)).toEqual({
    navigation: 280,
  });
  fireEvent.pointerUp(rail, { pointerId: 3 });
  fireEvent.pointerMove(rail, { pointerId: 3, clientX: 200 });
  expect(JSON.parse(localStorage.getItem(paneStorageKey)!)).toEqual({
    navigation: 280,
  });
});

test("the details toggle hides its pane and rail while preserving width and active file", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  await user.click(fileRow("Budget.xlsx"));
  const { rail, details } = prepareDetailsRail();
  fireEvent.keyDown(rail, { key: "ArrowLeft" });
  const toggle = screen.getByRole("button", { name: "Hide file details" });
  const paneId = details.id;
  expect(toggle.getAttribute("aria-controls")).toBe(paneId);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  await user.click(toggle);
  expect(
    screen.queryByRole("complementary", { name: "File details" }),
  ).toBeNull();
  expect(
    screen.queryByRole("separator", { name: "Resize file details" }),
  ).toBeNull();
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(fileTable()).toBeTruthy();
  await user.click(fileRow("Team meeting.docx"));
  await user.click(screen.getByRole("button", { name: "Show file details" }));
  const restored = screen.getByRole("complementary", { name: "File details" });
  expect(restored.id).toBe(paneId);
  expect(restored.style.flexBasis).toContain("336px");
  expect(
    within(restored).getByRole("heading", { name: "Team meeting.docx" }),
  ).toBeTruthy();
  expect(
    screen.getByRole("separator", { name: "Resize file details" }),
  ).toBeTruthy();
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
});

test("sidebar menus use canonical navigation landmarks and keep All files current", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  const sidebar = screen.getByRole("group", { name: "File navigation" });
  const menus = within(sidebar).getAllByRole("navigation");
  expect(menus.map((menu) => menu.getAttribute("aria-label"))).toEqual([
    "Workspace navigation",
    "Shared files",
    "Trash",
    "Team drives",
    "Saved favorites",
  ]);
  for (const menu of menus) expect(menu.querySelector("nav")).toBeNull();
  const workspace = within(sidebar).getByRole("navigation", {
    name: "Workspace navigation",
  });
  const allFiles = within(workspace).getByRole("button", { name: "All files" });
  const cloudFiles = within(workspace).getByRole("button", {
    name: "Cloud files",
  });
  expect(allFiles.getAttribute("aria-current")).toBe("page");
  await user.click(allFiles);
  await user.tab();
  expect(document.activeElement).toBe(cloudFiles);
  await user.keyboard("{Enter}");
  expect(allFiles.getAttribute("aria-current")).toBe("page");
  expect(cloudFiles.hasAttribute("aria-current")).toBe(false);
});

test("quieter storage and navigation labels accompany filled view controls", () => {
  render(<FileBrowserExample />);
  expect(
    screen
      .getByRole("progressbar", { name: "Storage used" })
      .getAttribute("data-dn-emphasis"),
  ).toBe("tertiary");
  for (const label of ["Team drives", "Favorites"]) {
    const heading = screen
      .getAllByText(label)
      .find((node) => node.hasAttribute("data-dn-text-title"))!;
    expect(heading.getAttribute("data-dn-emphasis")).toBe("tertiary");
  }
  for (const label of ["List view", "Grid view"]) {
    const button = screen.getByRole("button", { name: label });
    expect(button.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(button.getAttribute("data-dn-appearance")).toBe("filled");
  }
  const details = screen.getByRole("button", { name: "Hide file details" });
  expect(details.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(details.getAttribute("data-dn-appearance")).toBe("ghost");
});

test("the expanded fixture has fourteen folders and fifty files with searchable new records", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  await user.type(screen.getByRole("searchbox", { name: "Search files" }), ".");
  expect(fileTable().querySelectorAll("tbody tr")).toHaveLength(64);
  expect(fileTable().querySelectorAll("button[aria-expanded]")).toHaveLength(
    14,
  );
  expect(
    within(
      screen.getByRole("status", { name: "File browser status" }),
    ).getByText(/50 files/),
  ).toBeTruthy();
  expect(fileRow("Release notes.docx")).toBeTruthy();
  expect(fileRow("Launch timeline.xlsx")).toBeTruthy();
});

test("compact filter labels lead to a quiet static filter action", async () => {
  const user = userEvent.setup();
  render(<FileBrowserExample />);
  const row = screen.getByLabelText("File filters");
  for (const name of ["Type", "Sharing", "Time"]) {
    expect(within(row).getByRole("combobox", { name }).textContent).toBe(name);
  }
  const action = within(row).getByRole("button", { name: "Filters" });
  expect(row.lastElementChild).toBe(action);
  expect(action.getAttribute("data-dn-appearance")).toBe("ghost");
  expect(action.getAttribute("data-dn-emphasis")).toBe("tertiary");
  expect(action.querySelector(".lucide-filter")).toBeTruthy();
  await user.click(action);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(fileTable().querySelectorAll("tbody tr")).toHaveLength(28);
});

test("all sidebar navigation items use the largest padding while keeping small size", () => {
  render(<FileBrowserExample />);
  const sidebar = within(
    screen.getByRole("group", { name: "File navigation" }),
  );
  const menus = sidebar.getAllByRole("navigation");
  expect(menus).toHaveLength(5);
  for (const menu of menus) {
    for (const item of within(menu).getAllByRole("button")) {
      expect(item.getAttribute("data-dn-padding")).toBe("lg");
      expect(item.getAttribute("data-dn-size")).toBe("sm");
    }
  }
});
