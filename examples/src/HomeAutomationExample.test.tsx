// @vitest-environment jsdom
import "../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import HomeAutomationExample from "./HomeAutomationExample";

test("floor plan zoom keeps room labels and occupants in the same scaled scene", async () => {
  const user = userEvent.setup();
  render(<HomeAutomationExample />);

  const floor = within(
    screen.getByRole("group", { name: "Floor plan room map" }),
  );
  const drawing = floor.getByRole("group", {
    name: "Architectural floor plan",
  });
  const scene = drawing.parentElement;
  const zoom = floor.getByRole("status", { name: "Floor plan zoom" });
  const zoomIn = floor.getByRole("button", { name: "Zoom into floor plan" });
  const zoomOut = floor.getByRole("button", { name: "Zoom out of floor plan" });

  expect(within(drawing).getByText("Bedroom")).toBeTruthy();
  expect(
    scene?.contains(floor.getByRole("img", { name: "Dog in Living room" })),
  ).toBe(true);
  expect(zoom.textContent).toBe("100%");

  await user.click(zoomIn);
  await user.click(zoomIn);
  expect(zoom.textContent).toBe("140%");
  expect(scene?.dataset.zoom).toBe("140");
  expect(zoomIn.hasAttribute("disabled")).toBe(true);

  await user.click(zoomOut);
  await user.click(zoomOut);
  await user.click(zoomOut);
  expect(zoom.textContent).toBe("80%");
  expect(scene?.dataset.zoom).toBe("80");
  expect(zoomOut.hasAttribute("disabled")).toBe(true);
});
