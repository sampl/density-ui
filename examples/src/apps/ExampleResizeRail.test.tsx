// @vitest-environment jsdom
import "../../../src/react/test/setup";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { ExampleResizeRail } from "./ExampleResizeRail";

test("a drag compensates for preview scaling and stops when cancelled", () => {
  const onResize = vi.fn();
  render(
    <div>
      <div id="first-pane" />
      <ExampleResizeRail
        label="Resize first pane"
        controls="first-pane"
        orientation="vertical"
        controlledSide="before"
        minRem={8}
        otherMinRem={8}
        onResize={onResize}
      />
      <div />
    </div>,
  );
  const rail = screen.getByRole("separator", { name: "Resize first pane" });
  Object.defineProperty(rail.parentElement, "offsetWidth", { value: 601 });
  Object.defineProperty(rail.previousElementSibling, "offsetWidth", {
    value: 300,
  });
  Object.defineProperty(rail.nextElementSibling, "offsetWidth", {
    value: 300,
  });
  vi.spyOn(rail.parentElement!, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 450.75, 100),
  );

  fireEvent.pointerDown(rail, { pointerId: 1, button: 0, clientX: 100 });
  fireEvent.pointerMove(rail, { pointerId: 1, clientX: 130 });
  expect(onResize).toHaveBeenCalledWith(340, 600);

  fireEvent.pointerCancel(rail, { pointerId: 1 });
  fireEvent.pointerMove(rail, { pointerId: 1, clientX: 200 });
  expect(onResize).toHaveBeenCalledTimes(1);
});
