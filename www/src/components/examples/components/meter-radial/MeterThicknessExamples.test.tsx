// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import MeterRadialThicknessExample from "./MeterRadialThicknessExample";
import MeterLinearThicknessExample from "../meter-linear/MeterLinearThicknessExample";
import ProgressThicknessExample from "../progress/ProgressThicknessExample";
import SliderThicknessExample from "../slider/SliderThicknessExample";

describe("independent thickness documentation", () => {
  it.each([
    ["MeterRadial", MeterRadialThicknessExample],
    ["MeterLinear", MeterLinearThicknessExample],
    ["Progress", ProgressThicknessExample],
    ["Slider", SliderThicknessExample],
  ] as const)(
    "shows ascending thicknesses without setting size for %s",
    (_name, Example) => {
      const document = new DOMParser().parseFromString(
        renderToStaticMarkup(<Example />),
        "text/html",
      );
      const specimens = [...document.querySelectorAll("[data-dn-thickness]")];
      expect(
        specimens.map((node) => node.getAttribute("data-dn-thickness")),
      ).toEqual(["sm", "md", "lg"]);
      expect(
        specimens.every((node) => !node.hasAttribute("data-dn-size")),
      ).toBe(true);
    },
  );
});
