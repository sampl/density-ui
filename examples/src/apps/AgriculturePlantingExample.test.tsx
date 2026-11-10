// @vitest-environment jsdom
// cspell:ignore FieldSAFE fieldsafe downforce
import "../../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import AgriculturePlantingExample from "./AgriculturePlantingExample";

if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

vi.mock("@react-three/fiber", () => ({
  Canvas: () => <canvas aria-label="Static 3D render surface" />,
}));

test("planting console shows fixed readings, camera stills, and a single blocked row", async () => {
  const user = userEvent.setup();
  render(<AgriculturePlantingExample />);
  const rows = within(screen.getByRole("list", { name: "16 planter rows" }));
  expect(rows.getAllByRole("listitem")).toHaveLength(16);
  expect(
    rows
      .getByRole("listitem", { name: "Row 7, blocked" })
      .querySelector(".lucide-triangle-alert"),
  ).toBeTruthy();
  expect(
    rows.getAllByRole("listitem", { name: /planting normally/ }),
  ).toHaveLength(15);
  expect(screen.queryByText("Row 7 blocked")).toBeNull();
  expect(
    screen.getByRole("img", {
      name: "FieldSAFE tractor-camera archive, mowing safety test",
    }),
  ).toBeTruthy();
  expect(
    screen.getByRole("img", {
      name: "Rear view from a tractor seat looking back at a red seed drill",
    }),
  ).toBeTruthy();
  const progress = screen.getByRole("progressbar", {
    name: "Field planting progress",
  });
  expect(progress.getAttribute("aria-valuenow")).toBe("62");
  const map = screen.getByLabelText("North field planting map");
  expect(within(map).getByRole("img", { name: "Compass, 2°" })).toBeTruthy();
  expect(within(map).getByText(/Heading 002°/)).toBeTruthy();
  expect(screen.queryByText(/Speed target/)).toBeNull();
  const fixedScene = map.innerHTML;
  await user.click(screen.getByRole("button", { name: "Zoom in" }));
  await user.click(screen.getByRole("button", { name: "Center on tractor" }));
  expect(map.innerHTML).toBe(fixedScene);
  expect(progress.getAttribute("aria-valuenow")).toBe("62");
});

test("map fills its canvas while identity and row status stay uncluttered", () => {
  const { container } = render(<AgriculturePlantingExample />);
  const scene = screen.getByRole("img", {
    name: "Field boundary, planting coverage, and tractor guidance",
  });
  expect(scene.getAttribute("preserveAspectRatio")).toBe("xMidYMid slice");
  expect(
    scene.querySelector("image")?.getAttribute("preserveAspectRatio"),
  ).toBe("xMidYMid slice");
  const header = screen.getByRole("group", { name: "Field and operator" });
  expect(
    within(header).getByText("10:42 AM").classList.contains("planting-clock"),
  ).toBe(true);
  expect(within(header).queryByText("Tractor 03")).toBeNull();
  expect(within(header).queryByRole("img")).toBeNull();
  expect(header.textContent).toContain("Cedar Creek Farm");
  expect(container.textContent).not.toMatch(
    /Operator Alex|Offline sample|Planned|Planted/,
  );
  expect(container.querySelector(".planting-footer")).toBeNull();
  const scale = screen.getByRole("img", { name: /Map scale/ });
  expect(scale.parentElement?.textContent).toMatch(/^\d+ ft$/);
  const rows = screen.getAllByRole("listitem");
  for (const row of rows) {
    expect(row.querySelectorAll("svg")).toHaveLength(1);
    expect(row.querySelector("svg rect, svg circle")).toBeNull();
    expect(row.querySelector("svg path")).toBeTruthy();
  }
});

test("planter row indicators match the compact health strip without repeated headings", () => {
  render(<AgriculturePlantingExample />);
  expect(screen.queryByRole("heading", { name: "Row units" })).toBeNull();
  expect(screen.queryByText("15 planting · 1 needs attention")).toBeNull();
  const planter = within(
    screen.getByRole("group", { name: "Physical planter row indicators" }),
  );
  expect(planter.getAllByRole("img")).toHaveLength(16);
  expect(
    planter.getByRole("img", { name: "Planter row 7, blocked" }),
  ).toBeTruthy();
  expect(
    planter.getAllByRole("img", { name: /planting normally/ }),
  ).toHaveLength(15);
  expect(screen.getByLabelText("Planter row health")).toBeTruthy();
});

test("the 3D tractor shares map alignment with the independent planter", () => {
  render(<AgriculturePlantingExample />);
  const tractor = screen.getByRole("img", {
    name: "3D tractor, top-down view",
  });
  expect(tractor.closest("foreignObject")?.getAttribute("width")).toBe("108");
  const equipment = screen.getByRole("img", {
    name: "Tractor and 16-row planter",
  });
  expect(equipment.contains(tractor)).toBe(true);
  expect(equipment.getAttribute("transform")).toBe("translate(538 345)");
  expect(tractor.closest("foreignObject")?.getAttribute("y")).toBe("-66");
  expect(tractor.closest("foreignObject")?.getAttribute("x")).toBe("-54");
  expect(equipment.querySelector(".planting-implement")).toBeTruthy();
  expect(
    equipment.querySelectorAll('[aria-label^="Planter row "]'),
  ).toHaveLength(16);
  expect(
    equipment
      .querySelector('[aria-label="Planter row 7, blocked"]')
      ?.getAttribute("y"),
  ).toBe("45");
  const cameras = screen.getByLabelText("Camera previews");
  expect(cameras.closest(".dn-base-ui-canvas-overlay")).toBeNull();
  const map = screen.getByLabelText("North field planting map");
  expect(map.contains(cameras)).toBe(false);
  expect(map.parentElement?.contains(cameras)).toBe(true);
  const scale = screen.getByRole("img", { name: /Map scale/ });
  expect(
    scale.closest(".dn-base-ui-canvas-overlay")?.getAttribute("data-surface"),
  ).toBe("transparent");
  const guidance = within(map).getByText("Guidance engaged");
  const speed = within(map).getByText("mph");
  const heading = within(map).getByText(/Heading 002°/);
  const offset = within(map).getByText("Right of line");
  const overlaySelector = ".dn-base-ui-canvas-overlay";
  expect(guidance.closest(overlaySelector)).toBe(
    speed.closest(overlaySelector),
  );
  expect(speed.compareDocumentPosition(guidance)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(offset.closest(overlaySelector)).toBe(
    heading.closest(overlaySelector),
  );
  expect(heading.compareDocumentPosition(offset)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
  expect(
    guidance
      .closest(".dn-base-ui-badge")
      ?.querySelector('.dn-base-ui-indicator[data-dn-color="success"]'),
  ).toBeTruthy();
});

test("field map layer tabs keep the planting view selected", async () => {
  const user = userEvent.setup();
  render(<AgriculturePlantingExample />);
  const map = screen.getByLabelText("North field planting map");
  const tabs = within(map).getByRole("tablist", { name: "Field map layers" });
  expect(
    tabs.closest(".dn-base-ui-canvas-overlay")?.getAttribute("data-position"),
  ).toBe("top-right");
  expect(tabs.getAttribute("data-dn-tabs-style")).toBe("button");
  expect(tabs.getAttribute("data-dn-size")).toBe("lg");
  const planting = within(tabs).getByRole("tab", { name: "Planting" });
  expect(planting.getAttribute("aria-selected")).toBe("true");
  for (const name of ["Texture", "Elevation", "Yield"]) {
    const tab = within(tabs).getByRole("tab", { name });
    await user.click(tab);
    expect(tab.getAttribute("aria-selected")).toBe("false");
    expect(planting.getAttribute("aria-selected")).toBe("true");
  }
});

test("all four splitters resize the intended adjacent panel and respect bounds", () => {
  render(<AgriculturePlantingExample />);
  const shell = screen.getByLabelText("Planting console example");
  for (const [name, orientation, before, after, key, property, value] of [
    [
      "Resize planting readings sidebar",
      "vertical",
      800,
      400,
      "ArrowLeft",
      "--planting-readings-width",
      "416px",
    ],
    [
      "Resize map and camera previews",
      "horizontal",
      400,
      160,
      "ArrowUp",
      "--planting-camera-height",
      "176px",
    ],
    [
      "Resize forward and rear cameras",
      "vertical",
      300,
      300,
      "ArrowRight",
      "--planting-forward-width",
      "316px",
    ],
    [
      "Resize planter row health strip",
      "horizontal",
      560,
      112,
      "ArrowUp",
      "--planting-row-strip-height",
      "128px",
    ],
  ] as const) {
    const rail = screen.getByRole("separator", { name });
    const dimension =
      orientation === "vertical" ? "offsetWidth" : "offsetHeight";
    expect(rail.getAttribute("aria-orientation")).toBe(orientation);
    expect(rail.tabIndex).toBe(0);
    expect(
      document.getElementById(rail.getAttribute("aria-controls")!),
    ).toBeTruthy();
    Object.defineProperty(rail.previousElementSibling, dimension, {
      value: before,
    });
    Object.defineProperty(rail.nextElementSibling, dimension, { value: after });
    fireEvent.keyDown(rail, { key });
    expect(shell.style.getPropertyValue(property)).toContain(value);
  }

  const sidebar = screen.getByRole("separator", {
    name: "Resize planting readings sidebar",
  });
  fireEvent.keyDown(sidebar, { key: "Home" });
  expect(shell.style.getPropertyValue("--planting-readings-width")).toContain(
    "352px",
  );
  fireEvent.keyDown(sidebar, { key: "End" });
  expect(shell.style.getPropertyValue("--planting-readings-width")).toContain(
    "560px",
  );
});

test("dragging a splitter accounts for the example preview scale", () => {
  render(<AgriculturePlantingExample />);
  const shell = screen.getByLabelText("Planting console example");
  const rail = screen.getByRole("separator", {
    name: "Resize forward and rear cameras",
  });
  Object.defineProperty(rail.parentElement, "offsetWidth", { value: 608 });
  Object.defineProperty(rail.previousElementSibling, "offsetWidth", {
    value: 300,
  });
  Object.defineProperty(rail.nextElementSibling, "offsetWidth", { value: 300 });
  vi.spyOn(rail.parentElement!, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 456, 100),
  );
  fireEvent.pointerDown(rail, { pointerId: 1, button: 0, clientX: 100 });
  fireEvent.pointerMove(rail, { pointerId: 1, clientX: 130 });
  expect(shell.style.getPropertyValue("--planting-forward-width")).toContain(
    "340px",
  );
  fireEvent.pointerCancel(rail, { pointerId: 1 });
  fireEvent.pointerMove(rail, { pointerId: 1, clientX: 200 });
  expect(shell.style.getPropertyValue("--planting-forward-width")).toContain(
    "340px",
  );
});

test("Rx opens the prescription panel and keeps the product, zone, and rates together", async () => {
  const user = userEvent.setup();
  render(<AgriculturePlantingExample />);
  const tabs = within(
    screen.getByRole("tablist", { name: "Planting sidebar" }),
  );
  const planting = tabs.getByRole("tab", { name: "Planting" });
  const rx = tabs.getByRole("tab", { name: "Rx" });
  expect(planting.getAttribute("data-dn-size")).toBe("xl");
  expect(rx.getAttribute("data-dn-size")).toBe("xl");
  expect(planting.getAttribute("aria-selected")).toBe("true");
  expect(rx.getAttribute("aria-selected")).toBe("false");
  expect(
    screen.queryByRole("group", { name: "Planting prescription" }),
  ).toBeNull();
  await user.click(rx);
  expect(rx.getAttribute("aria-selected")).toBe("true");
  expect(screen.queryByRole("heading", { name: "Planting" })).toBeNull();
  const prescription = within(
    within(screen.getByRole("tabpanel", { name: "Rx" })).getByRole("group", {
      name: "Planting prescription",
    }),
  );
  expect(prescription.getByText("Cedar CX-114")).toBeTruthy();
  expect(prescription.getByText("Fictional sample hybrid")).toBeTruthy();
  expect(
    prescription.getByRole("button", { name: "Open prescription" }),
  ).toBeTruthy();
  expect(prescription.getByText("Zone B · Loam")).toBeTruthy();
  expect(prescription.getByText("Prescribed")).toBeTruthy();
  expect(prescription.getByText("Actual")).toBeTruthy();
  expect(prescription.getAllByText("32,000")[0]).toBeTruthy();
  expect(prescription.getAllByText("30,000")[0]).toBeTruthy();
  expect(prescription.getByText("Next: Zone C · Lowland")).toBeTruthy();
  const rates = within(
    prescription.getByRole("group", { name: "Zone population rates" }),
  ).getByRole("table");
  expect(rates.querySelectorAll("tbody tr")).toHaveLength(3);
  const loam = within(rates).getByRole("cell", { name: "B · Loam · Active" });
  const activeBadge = within(loam)
    .getByText("Active")
    .closest(".dn-base-ui-badge");
  expect(activeBadge?.textContent).toBe("Active");
  expect(
    within(loam).getByText("B · Loam").closest(".dn-base-ui-badge"),
  ).toBeNull();
  const originalLocation = window.location.href;
  await user.click(
    prescription.getByRole("button", { name: "Open prescription" }),
  );
  expect(window.location.href).toBe(originalLocation);
  await user.click(planting);
  expect(screen.getByRole("tabpanel", { name: "Planting" })).toBeTruthy();
});

test("quality, contact, and seed groups add distinct fixed readings without repeating row tiles", () => {
  render(<AgriculturePlantingExample />);
  const quality = within(
    screen.getByRole("group", { name: "Placement quality" }),
  );
  expect(quality.getByText("99.4")).toBeTruthy();
  expect(quality.getByText("0.4")).toBeTruthy();
  expect(quality.getByText("0.2")).toBeTruthy();
  const contact = within(screen.getByRole("group", { name: "Ground contact" }));
  expect(contact.getByText("Applied downforce")).toBeTruthy();
  expect(contact.getByText("Measured margin")).toBeTruthy();
  expect(contact.getByText("Target margin 75 lb")).toBeTruthy();
  expect(
    contact
      .getByRole("meter", { name: "Gauge-wheel ground contact" })
      .getAttribute("aria-valuenow"),
  ).toBe("99.1");
  const seed = within(screen.getByRole("group", { name: "Seed system" }));
  expect(seed.getByText("Vacuum")).toBeTruthy();
  expect(seed.getByText("16.5")).toBeTruthy();
  expect(seed.getByText("68")).toBeTruthy();
  expect(screen.getAllByText("Seed remaining")).toHaveLength(1);
  expect(
    screen.getAllByRole("progressbar", { name: "Field planting progress" }),
  ).toHaveLength(1);
  expect(screen.getAllByRole("listitem")).toHaveLength(16);
});

test("planting readings stack bordered panels flush with spacing consistency second", () => {
  render(<AgriculturePlantingExample />);
  const sidebar = within(
    screen.getByRole("complementary", {
      name: "Planting readings and settings",
    }),
  );
  const titles = sidebar.getAllByRole("heading");
  expect(titles.map((title) => title.textContent)).toEqual([
    "Planting",
    "Spacing consistency",
    "Placement quality",
    "Ground contact",
    "Seed system",
  ]);
  const stack = sidebar.getByRole("group", { name: "Planting" }).parentElement;
  expect(stack?.closest(".dn-base-ui-scroll-area")).toBeTruthy();
  expect(
    sidebar
      .getByRole("tablist", { name: "Planting sidebar" })
      .closest(".dn-base-ui-scroll-area"),
  ).toBeNull();
  expect(stack?.getAttribute("data-dn-padding")).toBe("false");
  expect(stack?.getAttribute("data-dn-gap")).toBe("none");
  for (const title of titles) {
    const panel = sidebar.getByRole("group", { name: title.textContent! });
    expect(panel.contains(title)).toBe(true);
    expect(panel.parentElement).toBe(stack);
    expect(panel.getAttribute("data-dn-border")).toBe("border");
    expect(panel.getAttribute("data-dn-padding")).not.toBe("false");
  }
  const spacing = within(
    sidebar.getByRole("group", { name: "Spacing consistency" }),
  );
  expect(spacing.getByText("Mean seed spacing")).toBeTruthy();
  expect(
    spacing.getByRole("img", { name: "Recent seed spacing samples in inches" }),
  ).toBeTruthy();
});

test("large speed HUD lives on the map while field progress stays in the sidebar", () => {
  render(<AgriculturePlantingExample />);
  const map = screen.getByLabelText("North field planting map");
  const speed = within(map).getByText("5.2").closest('[data-dn-size="3xl"]');
  expect(speed?.textContent).toContain("mph");
  expect(
    speed?.closest(".dn-base-ui-canvas-overlay")?.getAttribute("data-position"),
  ).toBe("bottom-left");
  const sidebar = screen.getByRole("complementary", {
    name: "Planting readings and settings",
  });
  expect(within(sidebar).queryByText("Ground speed")).toBeNull();
  expect(
    within(sidebar)
      .getByRole("progressbar", { name: "Field planting progress" })
      .getAttribute("aria-valuenow"),
  ).toBe("62");
});

test("camera row shows two locally bundled tractor views", () => {
  render(<AgriculturePlantingExample />);
  const cameraRow = screen.getByLabelText("Camera previews");
  const archive = within(cameraRow).getByRole("img", {
    name: "FieldSAFE tractor-camera archive, mowing safety test",
  });
  expect(archive.getAttribute("src")).toMatch(
    /assets\/agriculture\/fieldsafe-camera-archive/,
  );
  expect(archive.getAttribute("src")).not.toMatch(/^https?:/);
  expect(within(cameraRow).getByText("Forward field")).toBeTruthy();
  expect(within(cameraRow).getByText("Rear planter")).toBeTruthy();
  expect(within(cameraRow).queryByText("Research archive")).toBeNull();
  expect(within(cameraRow).queryByText("Illustration")).toBeNull();
  const rear = within(cameraRow).getByRole("img", {
    name: "Rear view from a tractor seat looking back at a red seed drill",
  });
  expect(rear.getAttribute("src")).toMatch(
    /assets\/agriculture\/rear-planter-camera/,
  );
  expect(rear.getAttribute("src")).not.toMatch(/^https?:/);
});

test("spacing chart has 50 varied deterministic samples with mostly green authored categories", () => {
  render(<AgriculturePlantingExample />);
  const chart = screen.getByRole("img", {
    name: "Recent seed spacing samples in inches",
  });
  const samples = within(chart).getAllByRole("img");
  expect(samples).toHaveLength(50);
  expect(samples[0].getAttribute("aria-label")).toMatch(/^Sample 1 · green:/);
  expect(samples[49].getAttribute("aria-label")).toMatch(/^Sample 50 · green:/);
  for (const [color, count] of [
    ["green", 38],
    ["yellow", 6],
    ["orange", 4],
    ["red", 2],
  ] as const) {
    expect(
      samples.filter((sample) =>
        sample.getAttribute("aria-label")?.includes(`· ${color}:`),
      ),
    ).toHaveLength(count);
  }
  const values = samples.map((sample) =>
    Number(sample.getAttribute("aria-label")?.split(": ").at(-1)),
  );
  expect(new Set(values).size).toBeGreaterThan(15);
  expect(Math.max(...values) - Math.min(...values)).toBeGreaterThan(6);
});

test("each camera has a static expand affordance without changing its view", async () => {
  const user = userEvent.setup();
  render(<AgriculturePlantingExample />);
  const originalLocation = window.location.href;
  const archive = screen.getByAltText(
    "FieldSAFE tractor-camera archive, mowing safety test",
  );
  const imageSource = archive.getAttribute("src");
  for (const name of ["Expand forward field", "Expand rear planter"]) {
    const button = screen.getByRole("button", { name });
    expect(button.closest(".dn-base-ui-camera-preview-caption")).toBeTruthy();
    await user.click(button);
  }
  expect(archive.getAttribute("src")).toBe(imageSource);
  expect(window.location.href).toBe(originalLocation);
  expect(screen.queryByRole("dialog")).toBeNull();
});
