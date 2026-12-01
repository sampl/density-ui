// @vitest-environment jsdom
// cspell:ignore Jezero jezero Navcam Hazcam WATSON topbar LMST Mbps MSSS unhover
import "../../../../src/react/test/setup";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import MarsRoverExample from "./MarsRoverExample";

test("drive telemetry is a three-row table below the drive inputs", () => {
  render(<MarsRoverExample />);
  const drive = within(screen.getByRole("group", { name: "Drive controls" }));
  const telemetry = drive.getByRole("table", { name: "Drive telemetry" });

  expect(
    within(telemetry)
      .getAllByRole("row")
      .map((row) => [
        within(row).getByRole("rowheader").textContent,
        ...within(row)
          .getAllByRole("cell")
          .map((cell) => cell.textContent),
      ]),
  ).toEqual([
    ["Ground speed", "0.042", "m/s"],
    ["Steering", "+12.4", "°"],
    ["Wheel slip", "3.2", "%"],
  ]);

  for (const input of [
    drive.getByRole("textbox", { name: "Speed limit" }),
    drive.getByRole("combobox", { name: "Obstacle avoidance" }),
  ]) {
    expect(input.compareDocumentPosition(telemetry)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  }
});

test("Mars console keeps route, real imagery, drive and arm visible together", () => {
  render(<MarsRoverExample />);
  const console = within(
    screen.getByRole("group", { name: "Mars rover example" }),
  );
  expect(
    console
      .getByRole("img", { name: /NASA photograph of Perseverance/ })
      .getAttribute("src"),
  ).toContain("rover-scene.jpg");
  const cameras = within(
    console.getByRole("group", { name: "Rover camera views" }),
  );
  const cameraImages = cameras.getAllByRole("img");
  expect(cameraImages).toHaveLength(3);
  expect(
    new Set(cameraImages.map((image) => image.getAttribute("src"))).size,
  ).toBe(3);
  for (const [title, subtitle] of [
    ["Navcam", "Tracks"],
    ["Hazcam", "First drive"],
    ["WATSON", "Rock detail"],
  ]) {
    expect(cameras.getByText(title)).toBeTruthy();
    expect(cameras.getByText(subtitle)).toBeTruthy();
    expect(
      cameras
        .getByRole("button", { name: `${title} camera options` })
        .closest(".dn-base-ui-camera-preview-caption"),
    ).toBeTruthy();
  }
  expect(cameras.queryByText("Archive still")).toBeNull();
  expect(cameras.queryByRole("button", { name: /Expand/ })).toBeNull();
  expect(
    cameras.getByRole("img", { name: /Navigation camera archive still/ }),
  ).toBeTruthy();
  expect(
    cameras.getByRole("img", { name: /Hazard camera archive still/ }),
  ).toBeTruthy();
  expect(
    cameras.getByRole("img", { name: /WATSON archive still/ }),
  ).toBeTruthy();
  const sidebar = console.getByRole("complementary", {
    name: "Mission plan, rover controls and health",
  });
  const externalView = console.getByLabelText("Rover external view");
  const visualWorkspace = console.getByLabelText("Rover visual workspace");
  const viewport = externalView.closest(".dn-base-ui-scroll-area-viewport");
  expect(viewport).toBeTruthy();
  expect(visualWorkspace.contains(viewport)).toBe(true);
  expect(
    viewport?.contains(
      cameras.getByRole("img", { name: /WATSON archive still/ }),
    ),
  ).toBe(true);
  const map = console.getByLabelText("Jezero traverse map");
  expect(viewport?.contains(map)).toBe(true);
  expect(
    within(map).getByRole("img", { name: /Traverse map compass/ }),
  ).toBeTruthy();
  expect(
    within(externalView).queryByRole("img", { name: /Rover heading/ }),
  ).toBeNull();
  const legend = within(map).getByRole("group", { name: "Route legend" });
  expect(legend.closest(".dn-base-ui-canvas-overlay")).toBeTruthy();
  expect(within(legend).getByText("Completed")).toBeTruthy();
  expect(within(legend).getByText("Planned")).toBeTruthy();
  expect(
    within(map).queryByRole("button", { name: "Center map on rover" }),
  ).toBeNull();
  expect(
    within(externalView).queryByText(/Delta approach|Basalt outcrop/),
  ).toBeNull();
  for (const name of [
    "Landing site",
    "01 · Landing overlook",
    "02 · Ripple crossing",
    "03 · Delta approach",
    "04 · Little ridge",
    "05 · Core site alpha",
    "06 · Evening waypoint",
    "Basalt outcrop",
  ]) {
    expect(
      within(map).getByRole("img", { name }).closest(".dn-base-ui-map-marker"),
    ).toBeTruthy();
  }
  const landingSite = within(map)
    .getByRole("img", { name: "Landing site" })
    .closest("foreignObject");
  expect(landingSite?.getAttribute("x")).toBe("65");
  expect(landingSite?.getAttribute("y")).toBe("161");
  expect(console.queryByText("Traverse map", { exact: true })).toBeNull();
  expect(within(visualWorkspace).queryByRole("tablist")).toBeNull();
  expect(within(visualWorkspace).queryByText("Illustrative feed")).toBeNull();
  const drive = within(externalView).getByRole("group", {
    name: "Drive controls",
  });
  expect(
    drive.closest(".dn-base-ui-canvas-overlay")?.getAttribute("data-position"),
  ).toBe("bottom-left");
  expect(
    within(externalView)
      .getByText("Speed")
      .closest(".dn-base-ui-canvas-overlay")
      ?.getAttribute("data-position"),
  ).toBe("bottom-right");
  expect(
    within(drive).getByRole("button", { name: "Drive forward" }),
  ).toBeTruthy();
  expect(within(drive).queryByText("Drive", { exact: true })).toBeNull();
  expect(within(drive).queryByText("Traversing")).toBeNull();
  for (const name of [
    "Drive forward",
    "Drive backward",
    "Steer left",
    "Steer right",
  ]) {
    const pad = within(drive)
      .getByRole("button", { name })
      .closest(".mars-direction-pad");
    expect(pad?.getAttribute("data-dn-size")).toBe("lg");
    expect(pad?.hasAttribute("data-dn-depth")).toBe(false);
  }
  expect(
    within(drive).queryByRole("button", { name: "Hold position" }),
  ).toBeNull();
  expect(
    within(drive).queryByRole("button", { name: "Pause traverse" }),
  ).toBeNull();
  expect(
    within(sidebar).queryByRole("group", { name: "Drive controls" }),
  ).toBeNull();
  expect(
    within(sidebar).getByRole("group", { name: "Robotic arm controls" }),
  ).toBeTruthy();
  expect(
    within(sidebar).getByRole("list", {
      name: "Planned route and collection stops",
    }),
  ).toBeTruthy();
  expect(console.queryByLabelText("Route and science plan")).toBeNull();
  const payload = console.getByRole("region", { name: "Science payload" });
  expect(sidebar.contains(payload)).toBe(true);
  expect(payload.closest(".mars-camera")).toBeNull();
  expect(
    within(payload)
      .getByLabelText("Science payload readings")
      .classList.contains("mars-payload-scroll"),
  ).toBe(true);
  const header = console.getByText("PERSEVERANCE").closest(".mars-topbar");
  const logo = console.getByRole("img", { name: "NASA" });
  expect(logo.getAttribute("src")).toContain("nasa-logo.svg");
  expect(logo.closest(".mars-topbar")).toBe(header);
  const status = header?.lastElementChild;
  expect(status?.textContent).toContain("SOL 1,248 · 10:42:18 LMST");
  expect(status?.textContent).toContain("UHF linked");
  const statusRow = console.getByRole("group", { name: "Mars rover status" });
  expect(statusRow.hasAttribute("data-dn-wrap")).toBe(false);
  const footer = within(statusRow);
  expect(footer.getByText("All subsystems nominal")).toBeTruthy();
  expect(footer.getByText("Orbiter relay · 2.1 Mbps")).toBeTruthy();
  expect(footer.getByText("Earth delay 12m 24s")).toBeTruthy();
  expect(
    footer.getByText("Static mission showcase · NASA/JPL-Caltech/MSSS"),
  ).toBeTruthy();
  expect(footer.getByText("SEQ 01248.07")).toBeTruthy();
  expect(console.queryByText("ROVER 01")).toBeNull();
  expect(
    console.queryByRole("button", { name: "Console settings" }),
  ).toBeNull();
  const arm = within(
    console.getByRole("group", { name: "Robotic arm controls" }),
  );
  const armPose = arm.getByRole("combobox", { name: "Arm pose" });
  expect(armPose.textContent).toContain("Travel / stowed");
  expect(armPose.getAttribute("data-dn-appearance")).toBe("filled");
  expect(armPose.getAttribute("data-dn-emphasis")).toBe("secondary");
  expect(armPose.closest(".dn-base-ui-heading")).toBe(
    arm.getByText("Robotic arm").closest(".dn-base-ui-heading"),
  );
  expect(arm.queryByText("Stowed", { exact: true })).toBeNull();
  expect(
    arm
      .getByRole("button", { name: "Collect sample" })
      .hasAttribute("disabled"),
  ).toBe(true);
  const stops = console.getByRole("list", {
    name: "Planned route and collection stops",
  });
  expect(stops.textContent).toContain("Traverse complete");
  expect(stops.textContent).toContain("Collect rock core");
  expect(
    console
      .getByRole("progressbar", { name: "Traverse progress" })
      .getAttribute("aria-valuenow"),
  ).toBe("64");
  for (const image of console.getAllByRole("img")) {
    const source =
      image.getAttribute("src") ?? image.getAttribute("href") ?? "";
    expect(source).not.toMatch(/^https?:/);
  }
  expect(map.querySelector("image")?.getAttribute("href")).toContain(
    "jezero-orbital.jpg",
  );
  expect(within(map).getByRole("img", { name: "Rover location" })).toBeTruthy();
});

test("obstacle avoidance and speed limit can be edited locally", async () => {
  const user = userEvent.setup();
  render(<MarsRoverExample />);
  const drive = within(screen.getByRole("group", { name: "Drive controls" }));
  const avoidance = drive.getByRole("combobox", { name: "Obstacle avoidance" });
  expect(avoidance.textContent).toContain("Enabled");
  expect(
    avoidance.querySelector('.dn-base-ui-indicator[data-dn-color="success"]'),
  ).toBeTruthy();
  await user.click(avoidance);
  await user.click(await screen.findByRole("option", { name: "Disabled" }));
  expect(avoidance.textContent).toContain("Disabled");

  const speedLimit = drive.getByRole<HTMLInputElement>("textbox", {
    name: "Speed limit",
  });
  expect(speedLimit.value).toBe("0.06");
  expect(speedLimit.nextElementSibling?.textContent).toBe("m/s");
  expect(drive.queryByRole("slider")).toBeNull();
  await user.click(speedLimit);
  await user.keyboard("{ArrowUp}");
  expect(speedLimit.value).toBe("0.07");
});

test.each([
  [
    "About science payload",
    "Sample tube capacity, camera readiness, and ground radar status.",
  ],
  [
    "About rover heading",
    "Heading shows the rover's direction; pitch and roll show its tilt.",
  ],
  [
    "About power and thermal readings",
    "Battery charge and voltage, power output, and electronics and ambient temperatures.",
  ],
])(
  "%s explains visible telemetry on hover and keyboard focus",
  async (label, description) => {
    const user = userEvent.setup();
    render(<MarsRoverExample />);
    const trigger = screen.getByRole("button", { name: label });
    await user.hover(trigger);
    expect((await screen.findByRole("tooltip")).textContent).toContain(
      description,
    );
    await user.keyboard("{Escape}");
    await user.unhover(trigger);
    await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
    act(() => trigger.focus());
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip.textContent).toContain(description);
    expect(trigger.getAttribute("aria-describedby")).toBe(tooltip.id);
  },
);
