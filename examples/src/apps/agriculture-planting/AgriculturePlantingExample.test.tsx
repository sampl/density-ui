// @vitest-environment jsdom
// cspell:ignore downforce
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import { readFileSync } from "node:fs";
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
  const rowList = screen.getByRole("list", { name: "16 planter rows" });
  expect(rowList.getAttribute("data-dn-gap")).toBe("xl");
  const rows = within(rowList);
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
      name: "View from a tractor cab looking across a furrowed field",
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
  expect(within(header).getByText("North field")).toBeTruthy();
  expect(within(header).getByText("80.0 ac · Corn")).toBeTruthy();
  expect(
    within(header).getByText("10:42 AM").closest('[data-dn-text-wrap="false"]'),
  ).toBeTruthy();
  expect(within(header).queryByText("Tractor 03")).toBeNull();
  expect(within(header).queryByRole("img")).toBeNull();
  expect(header.textContent).toContain("Cedar Creek Farm");
  expect(container.textContent).not.toMatch(
    /Operator Alex|Offline sample|Planned|Planted/,
  );
  expect(container.querySelector(".planting-footer")).toBeNull();
  expect(within(scene).queryByText("Next pass")).toBeNull();
  expect(within(scene).queryByText("North field")).toBeNull();
  expect(within(scene).queryByText("80.0 ac · Corn")).toBeNull();
  const scale = screen.getByRole("img", { name: /Map scale/ });
  expect(scale.parentElement?.textContent).toMatch(/^\d+ ft$/);
  expect(
    scale.closest(".dn-base-ui-canvas-overlay")?.getAttribute("data-position"),
  ).toBe("bottom");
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
  const strip = screen.getByLabelText("Planter row health");
  expect(strip.querySelector(".dn-base-ui-scroll-area")).toBeNull();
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
  const heading = within(map).getByText(/Heading 002°/);
  const overlaySelector = ".dn-base-ui-canvas-overlay";
  expect(
    heading.closest(overlaySelector)?.querySelector("svg circle"),
  ).toBeTruthy();
});

test("auto steer changes color in its own bottom-left map overlay", async () => {
  const user = userEvent.setup();
  render(<AgriculturePlantingExample />);
  const map = within(screen.getByLabelText("North field planting map"));
  const toggle = map.getByRole("button", { name: "Auto steer ON" });
  expect(
    toggle.querySelector('svg.lucide-navigation[aria-hidden="true"]'),
  ).toBeTruthy();
  const overlaySelector = ".dn-base-ui-canvas-overlay";
  const overlay = toggle.closest<HTMLElement>(overlaySelector)!;
  expect(overlay.getAttribute("data-position")).toBe("bottom-left");
  expect(overlay).not.toBe(map.getByText("mph").closest(overlaySelector));
  expect(overlay).not.toBe(
    map.getByText(/Heading 002°/).closest(overlaySelector),
  );
  const controls = within(overlay);
  expect(controls.queryByText("Guidance engaged")).toBeNull();
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(toggle.getAttribute("data-dn-color")).toBe("green");
  expect(toggle.getAttribute("data-dn-emphasis")).toBe("secondary");
  expect(toggle.getAttribute("data-dn-appearance")).toBe("filled");
  expect(toggle.textContent).toContain("Auto steer ON");
  expect(controls.getByText("Right of line")).toBeTruthy();
  expect(controls.getByText("0.8")).toBeTruthy();
  await user.click(toggle);
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(toggle.getAttribute("data-dn-color")).toBeNull();
  expect(toggle.getAttribute("data-dn-emphasis")).toBe("secondary");
  expect(toggle.getAttribute("data-dn-appearance")).toBe("outline");
  expect(toggle.textContent).toContain("Auto steer OFF");
  expect(controls.queryByText("Guidance disengaged")).toBeNull();
  expect(controls.getByText("Right of line")).toBeTruthy();
  await user.keyboard(" ");
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(toggle.getAttribute("data-dn-color")).toBe("green");
  expect(toggle.getAttribute("data-dn-emphasis")).toBe("secondary");
  expect(toggle.getAttribute("data-dn-appearance")).toBe("filled");
  expect(toggle.textContent).toContain("Auto steer ON");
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
  const inset = tabs.closest('[data-dn-layout][data-dn-padding="md"]');
  expect(inset?.getAttribute("data-dn-size")).toBe("lg");
  expect(
    tabs.closest(".dn-base-ui-canvas-overlay")?.getAttribute("data-dn-padding"),
  ).toBe("none");
  const planting = within(tabs).getByRole("tab", { name: "Planting" });
  expect(planting.getAttribute("data-dn-padding")).toBe("md");
  expect(planting.getAttribute("aria-selected")).toBe("true");
  for (const name of ["Texture", "Elevation", "Yield"]) {
    const tab = within(tabs).getByRole("tab", { name });
    await user.click(tab);
    expect(tab.getAttribute("aria-selected")).toBe("false");
    expect(planting.getAttribute("aria-selected")).toBe("true");
  }
});

test("the console keeps its pane layout without resize rails", () => {
  render(<AgriculturePlantingExample />);
  const shell = screen.getByLabelText("Planting console example");
  const map = within(shell).getByLabelText("North field planting map");
  const cameras = within(shell).getByLabelText("Camera previews");
  const readings = within(shell).getByRole("complementary", {
    name: "Planting readings and settings",
  });
  const strip = within(shell).getByLabelText("Planter row health");

  expect(shell.querySelector("[data-dn-resize-rail-orientation]")).toBeNull();
  expect(map.nextElementSibling).toBe(cameras);
  expect(map.parentElement?.nextElementSibling).toBe(readings);
  expect(readings.parentElement?.nextElementSibling).toBe(strip);
});

test("Rx opens the prescription panel and keeps the product, zone, and rates together", async () => {
  const user = userEvent.setup();
  render(<AgriculturePlantingExample />);
  const tablist = screen.getByRole("tablist", { name: "Planting sidebar" });
  expect(tablist.getAttribute("data-dn-tabs-style")).toBe("button");
  const inset = tablist.closest('[data-dn-layout][data-dn-padding="md"]');
  expect(inset?.getAttribute("data-dn-size")).toBe("xl");
  const tabs = within(tablist);
  const planting = tabs.getByRole("tab", { name: "Planting" });
  expect(planting.getAttribute("data-dn-padding")).toBe("md");
  expect(
    inset?.contains(screen.getByRole("tabpanel", { name: "Planting" })),
  ).toBe(false);
  const rx = tabs.getByRole("tab", { name: "Rx" });
  expect(planting.getAttribute("data-dn-size")).toBe("xl");
  expect(rx.getAttribute("data-dn-size")).toBe("xl");
  expect(planting.getAttribute("aria-selected")).toBe("true");
  expect(rx.getAttribute("aria-selected")).toBe("false");
  const readings = within(screen.getByRole("tabpanel", { name: "Planting" }));
  expect(readings.queryByRole("heading", { name: "Planting" })).toBeNull();
  expect(readings.queryByText("Corn")).toBeNull();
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
    "Spacing consistency",
    "Placement quality",
    "Ground contact",
    "Seed system",
  ]);
  const fieldProgress = sidebar.getByRole("group", { name: "Field progress" });
  const stack = fieldProgress.parentElement;
  expect(stack?.firstElementChild).toBe(fieldProgress);
  expect(stack?.closest(".dn-base-ui-scroll-area")).toBeTruthy();
  expect(
    sidebar
      .getByRole("tablist", { name: "Planting sidebar" })
      .closest(".dn-base-ui-scroll-area-horizontal"),
  ).not.toBeNull();
  expect(stack?.getAttribute("data-dn-padding")).toBe("none");
  expect(stack?.getAttribute("data-dn-gap")).toBe("none");
  for (const title of titles) {
    const panel = sidebar.getByRole("group", { name: title.textContent! });
    expect(panel.contains(title)).toBe(true);
    expect(panel.parentElement).toBe(stack);
    expect(panel.getAttribute("data-dn-border")).toBe("border");
    expect(panel.getAttribute("data-dn-padding")).toBe("md");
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

test("camera row shows three locally bundled tractor views", () => {
  render(<AgriculturePlantingExample />);
  const cameraRow = screen.getByLabelText("Camera previews");
  expect(within(cameraRow).getAllByRole("img")).toHaveLength(3);
  const forward = within(cameraRow).getByRole("img", {
    name: "View from a tractor cab looking across a furrowed field",
  });
  expect(forward.getAttribute("src")).toMatch(
    /agriculture-planting\/assets\/forward-field-camera/,
  );
  expect(forward.getAttribute("src")).not.toMatch(/^https?:/);
  expect(within(cameraRow).getByText("Forward field")).toBeTruthy();
  expect(within(cameraRow).getByText("Rear planter")).toBeTruthy();
  expect(within(cameraRow).queryByText("Research archive")).toBeNull();
  expect(within(cameraRow).queryByText("Illustration")).toBeNull();
  const rear = within(cameraRow).getByRole("img", {
    name: "Rear view from a tractor seat looking back at a red seed drill",
  });
  expect(rear.getAttribute("src")).toMatch(
    /agriculture-planting\/assets\/rear-planter-camera/,
  );
  expect(rear.getAttribute("src")).not.toMatch(/^https?:/);
  expect(within(cameraRow).getByText("Side planter")).toBeTruthy();
  const side = within(cameraRow).getByRole("img", {
    name: "Side view of red planter row units beside a furrowed field",
  });
  expect(side.getAttribute("src")).toMatch(
    /agriculture-planting\/assets\/side-planter-camera/,
  );
  expect(side.getAttribute("src")).not.toMatch(/^https?:/);
});

test("spacing chart has 50 varied deterministic samples with mostly successful authored samples", () => {
  render(<AgriculturePlantingExample />);
  const chart = screen.getByRole("img", {
    name: "Recent seed spacing samples in inches",
  });
  const samples = within(chart).getAllByRole("img");
  expect(samples).toHaveLength(50);
  expect(samples[0].getAttribute("aria-label")).toMatch(/^Sample 1 · success:/);
  expect(samples[49].getAttribute("aria-label")).toMatch(
    /^Sample 50 · success:/,
  );
  for (const [status, color, count] of [
    ["success", "success", 38],
    ["warning", "warning", 10],
    ["error", "destructive", 2],
  ] as const) {
    const statusSamples = samples.filter((sample) =>
      sample.getAttribute("aria-label")?.includes(`· ${status}:`),
    );
    expect(statusSamples).toHaveLength(count);
    expect(
      statusSamples.map((sample) => sample.getAttribute("data-dn-chart-color")),
    ).toEqual(Array(count).fill(color));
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
  const forward = screen.getByAltText(
    "View from a tractor cab looking across a furrowed field",
  );
  const imageSource = forward.getAttribute("src");
  for (const name of [
    "Expand forward field",
    "Expand rear planter",
    "Expand side planter",
  ]) {
    const button = screen.getByRole("button", { name });
    expect(button.closest(".dn-base-ui-camera-preview-caption")).toBeTruthy();
    await user.click(button);
  }
  expect(forward.getAttribute("src")).toBe(imageSource);
  expect(window.location.href).toBe(originalLocation);
  expect(screen.queryByRole("dialog")).toBeNull();
});

test("zoom controls omit the redundant layer action and RTK uses a green fill", () => {
  render(<AgriculturePlantingExample />);
  const map = within(screen.getByLabelText("North field planting map"));
  expect(map.queryByRole("button", { name: "Map layers" })).toBeNull();
  const zoom = map.getByRole("group", { name: "Zoom controls" });
  expect(
    zoom.closest(".dn-base-ui-canvas-overlay")?.getAttribute("data-dn-padding"),
  ).toBe("md");
  expect(map.getByRole("button", { name: "Center on tractor" })).toBeTruthy();
  const rtk = screen.getByText("RTK fixed");
  expect(rtk.getAttribute("data-dn-color")).toBe("green");
  expect(rtk.getAttribute("data-dn-appearance")).toBe("filled");
});

test("RTK status has no border and uses a small green indicator", () => {
  const style = document.createElement("style");
  style.textContent =
    readFileSync("../src/react/components/Badge/Badge.css", "utf8") +
    readFileSync(
      "src/apps/agriculture-planting/agriculture-planting.css",
      "utf8",
    );
  document.head.append(style);
  try {
    render(<AgriculturePlantingExample />);
    const badge = screen.getByText("RTK fixed");
    expect(getComputedStyle(badge).borderWidth).toBe("0px");
    expect(badge.querySelector(".lucide-satellite")).toBeNull();
    const indicator = badge.querySelector(".dn-base-ui-indicator")!;
    expect(indicator.getAttribute("data-dn-color")).toBe("green");
    expect(indicator.getAttribute("data-dn-size")).toBe("sm");
    expect(indicator.getAttribute("data-dn-indicator-style")).toBe("dot");
  } finally {
    style.remove();
  }
});

test("the pass heading icon uses tertiary emphasis without dimming its title", () => {
  const { container } = render(<AgriculturePlantingExample />);
  const icon = container.querySelector(".lucide-circle-arrow-up")!;
  expect(
    icon.closest("[data-dn-emphasis]")?.getAttribute("data-dn-emphasis"),
  ).toBe("tertiary");
  expect(
    screen.getByText("Pass 09 / 16").closest('[data-dn-emphasis="tertiary"]'),
  ).toBeNull();
});
