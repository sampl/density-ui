// @vitest-environment jsdom
import { expect, test } from "vitest";
import { initializeComparisonSlider } from "./comparisonSlider";

function mountSlider(value = "50") {
  const slider = document.createElement("div");
  slider.innerHTML = `<input type="range" min="0" max="100" value="${value}">`;
  const range = slider.querySelector("input")!;

  initializeComparisonSlider(slider);

  return {
    get position() {
      return slider.style.getPropertyValue("--comparison-requested-position");
    },
    scrub(value: string) {
      range.value = value;
      range.dispatchEvent(new Event("input"));
    },
  };
}

test("starts halfway and requests both endpoints for the shared bounded position", () => {
  const slider = mountSlider();
  expect(slider.position).toBe("50%");

  slider.scrub("0");
  expect(slider.position).toBe("0%");
  slider.scrub("100");
  expect(slider.position).toBe("100%");
});

test("reads the initial input value and updates only its own comparison", () => {
  const first = mountSlider("25");
  const second = mountSlider();

  expect(first.position).toBe("25%");
  first.scrub("70");
  expect(first.position).toBe("70%");
  expect(second.position).toBe("50%");
});

test("hovering converts the pointer position to a clamped percentage", async () => {
  const { pointerPercent } = await import("./comparisonSlider");
  expect(pointerPercent(150, 100, 200)).toBe(25);
  expect(pointerPercent(50, 100, 200)).toBe(0);
  expect(pointerPercent(400, 100, 200)).toBe(100);
});
