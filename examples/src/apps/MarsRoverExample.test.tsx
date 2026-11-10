// @vitest-environment jsdom
// cspell:ignore Jezero jezero Navcam Hazcam WATSON topbar LMST Mbps MSSS
import "../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import MarsRoverExample from "./MarsRoverExample";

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
    within(map).getByRole("button", { name: "Center map on rover" }),
  ).toBeTruthy();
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
    "Hold position",
  ]) {
    const pad = within(drive)
      .getByRole("button", { name })
      .closest(".mars-direction-pad");
    expect(pad?.getAttribute("data-dn-size")).toBe("sm");
    expect(pad?.hasAttribute("data-dn-depth")).toBe(false);
  }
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
  expect(
    console.getByRole("img", { name: "NASA" }).getAttribute("src"),
  ).toContain("nasa-logo.svg");
  const header = console.getByText("PERSEVERANCE").closest(".mars-topbar");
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

test("obstacle avoidance and wheel slip can be edited locally", async () => {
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

  const slip = drive.getByRole<HTMLInputElement>("textbox", {
    name: "Wheel slip",
  });
  expect(slip.value).toBe("3.2");
  expect(slip.nextElementSibling?.textContent).toBe("%");
  await user.click(slip);
  await user.keyboard("{ArrowUp}");
  expect(slip.value).toBe("3.3");
});
