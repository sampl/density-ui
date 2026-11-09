// @vitest-environment jsdom
// cspell:ignore Jezero jezero Hazcam WATSON
import "../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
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
  expect(cameras.getAllByText("Archive still")).toHaveLength(3);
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
  expect(
    viewport?.contains(console.getByLabelText("Jezero traverse map")),
  ).toBe(true);
  expect(within(visualWorkspace).queryByRole("tablist")).toBeNull();
  expect(within(visualWorkspace).queryByText("Illustrative feed")).toBeNull();
  const drive = within(externalView).getByRole("group", {
    name: "Drive controls",
  });
  expect(
    drive.closest(".dn-base-ui-canvas-overlay")?.getAttribute("data-position"),
  ).toBe("bottom-right");
  expect(
    within(drive).getByRole("button", { name: "Drive forward" }),
  ).toBeTruthy();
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
  const map = console.getByLabelText("Jezero traverse map");
  expect(map.querySelector("image")?.getAttribute("href")).toContain(
    "jezero-orbital.jpg",
  );
  expect(within(map).getByRole("img", { name: "Rover location" })).toBeTruthy();
});
