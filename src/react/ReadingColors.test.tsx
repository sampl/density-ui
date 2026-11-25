import { readFileSync } from "node:fs";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MeterLinear, MeterRadial, Progress, Slider, Spinner } from "./index";

const styles = [
  "src/core/styles/emphasis.css",
  "src/theme/themes/density-modern-light.css",
  "src/theme/themes/density-modern-dark.css",
  "src/react/components/Progress/Progress.css",
  "src/react/components/Slider/Slider.css",
  "src/react/components/MeterLinear/MeterLinear.css",
  "src/react/components/Spinner/Spinner.css",
]
  .map((path) => readFileSync(path, "utf8"))
  .join("\n");

function variable(element: Element, name: string): string | undefined {
  for (
    let scope: Element | null = element;
    scope;
    scope = scope.parentElement
  ) {
    const value = getComputedStyle(scope).getPropertyValue(name).trim();
    if (value && value !== "initial") return value;
  }
  return undefined;
}

function resolveColor(element: Element, value: string): string {
  // JSDOM applies the real selectors but leaves custom properties unresolved.
  // Resolve only their values here; the component CSS still owns the cascade.
  while (value.includes("var(")) {
    const start = value.indexOf("var(");
    let end = start + 4;
    let depth = 1;
    let comma = -1;
    for (; depth > 0; end++) {
      if (value[end] === "(") depth++;
      else if (value[end] === ")") depth--;
      else if (value[end] === "," && depth === 1 && comma < 0) comma = end;
    }
    const name = value.slice(start + 4, comma < 0 ? end - 1 : comma).trim();
    const fallback = comma < 0 ? "" : value.slice(comma + 1, end - 1).trim();
    value =
      value.slice(0, start) +
      (variable(element, name) ?? fallback) +
      value.slice(end);
  }
  if (value.toLowerCase() === "currentcolor") {
    return resolveColor(element, getComputedStyle(element).color);
  }
  const probe = document.createElement("span");
  probe.style.color = value;
  return getComputedStyle(probe).color;
}

function spinnerTrack(element: Element): string {
  // jsdom does not expand a variable-bearing border-color shorthand.
  // Inspect matching authored declarations for that one track property.
  let value = "";
  for (const sheet of document.styleSheets) {
    for (const rule of sheet.cssRules) {
      if (rule instanceof CSSStyleRule && element.matches(rule.selectorText)) {
        value = rule.style.getPropertyValue("border-color") || value;
      }
    }
  }
  return value;
}

function readingColors(element: Element) {
  const style = getComputedStyle(element);
  const active = element.matches(".dn-base-ui-spinner-indicator")
    ? style.borderTopColor
    : element.matches("path")
      ? style.stroke
      : style.background || style.backgroundColor;
  return resolveColor(element, active);
}

const activeSelector = [
  ".dn-base-ui-progress-indicator",
  ".dn-base-ui-slider-indicator",
  ".dn-base-ui-slider-thumb",
  ".dn-base-ui-meter-fill",
  ".dn-base-ui-meter-ring-fill",
  ".dn-base-ui-spinner-indicator",
].join(",");

function Readings({
  emphasis,
}: {
  emphasis?: "primary" | "secondary" | "tertiary";
}) {
  return (
    <>
      <Progress value={50} emphasis={emphasis} />
      <Slider aria-label="Level" value={50} emphasis={emphasis} />
      <MeterLinear aria-label="Capacity" value={50} emphasis={emphasis} />
      <MeterRadial aria-label="Battery" value={50} emphasis={emphasis} />
      <Spinner emphasis={emphasis} />
    </>
  );
}

describe.each([
  [
    "light",
    ["rgb(17, 24, 39)", "rgb(75, 85, 99)", "rgb(107, 114, 128)"],
    "rgb(243, 244, 246)",
  ],
  [
    "dark",
    ["rgb(247, 247, 248)", "rgb(209, 213, 219)", "rgb(156, 163, 175)"],
    "rgb(52, 58, 65)",
  ],
] as const)(
  "shared reading colors in Modern %s",
  (mode, foregrounds, track) => {
    it.each([undefined, "primary", "secondary", "tertiary"] as const)(
      "uses the same active color and item track for %s emphasis",
      (emphasis) => {
        const style = document.createElement("style");
        style.textContent = styles;
        document.head.append(style);
        try {
          const { container } = render(
            <div data-dn-theme={`density-modern-${mode}`}>
              <Readings emphasis={emphasis} />
            </div>,
          );
          const expected =
            foregrounds[
              emphasis === "secondary" ? 1 : emphasis === "tertiary" ? 2 : 0
            ];
          const active = container.querySelectorAll(activeSelector);
          expect(active).toHaveLength(6);
          for (const element of active)
            expect(readingColors(element)).toBe(expected);
          const tracks = container.querySelectorAll(
            ".dn-base-ui-progress-track,.dn-base-ui-slider-track,.dn-base-ui-meter-block,.dn-base-ui-meter-ring-track,.dn-base-ui-spinner-indicator",
          );
          expect(tracks).toHaveLength(5);
          for (const element of tracks) {
            const css = getComputedStyle(element);
            const value = element.matches(".dn-base-ui-spinner-indicator")
              ? spinnerTrack(element)
              : element.matches("path")
                ? css.stroke
                : css.background || css.backgroundColor;
            expect(resolveColor(element, value)).toBe(track);
          }
        } finally {
          style.remove();
        }
      },
    );

    it.each(["primary", "secondary", "tertiary"] as const)(
      "inherits %s emphasis and permits an explicit override",
      (emphasis) => {
        const style = document.createElement("style");
        style.textContent = styles;
        document.head.append(style);
        try {
          const { container, rerender } = render(
            <div
              data-dn-theme={`density-modern-${mode}`}
              data-dn-emphasis={emphasis}
            >
              <Readings />
            </div>,
          );
          const expected =
            foregrounds[
              emphasis === "secondary" ? 1 : emphasis === "tertiary" ? 2 : 0
            ];
          for (const element of container.querySelectorAll(activeSelector))
            expect(readingColors(element)).toBe(expected);
          rerender(
            <div
              data-dn-theme={`density-modern-${mode}`}
              data-dn-emphasis={emphasis}
            >
              <Readings emphasis="primary" />
            </div>,
          );
          for (const element of container.querySelectorAll(activeSelector))
            expect(readingColors(element)).toBe(foregrounds[0]);
        } finally {
          style.remove();
        }
      },
    );

    it("retains inherited semantic colors and explicit meter colors", () => {
      const style = document.createElement("style");
      style.textContent = styles;
      document.head.append(style);
      try {
        const { container } = render(
          <div
            data-dn-theme={`density-modern-${mode}`}
            style={
              {
                "--dn-color-current-foreground": "#16803c",
              } as React.CSSProperties
            }
          >
            <Readings emphasis="tertiary" />
            <MeterLinear aria-label="Status" value={50} color="warning" />
            <MeterRadial
              aria-label="Categories"
              items={[
                { label: "A", value: 25, color: "red" },
                { label: "B", value: 25, color: "blue" },
              ]}
            />
          </div>,
        );
        for (const element of Array.from(
          container.querySelectorAll(activeSelector),
        ).slice(0, 6))
          expect(readingColors(element)).toBe("rgb(22, 128, 60)");
        const explicit = container.querySelectorAll<HTMLElement | SVGElement>(
          "[data-dn-meter-fill]",
        );
        expect(
          Array.from(explicit)
            .slice(2)
            .map((el) => el.style.background || el.style.stroke),
        ).toEqual([
          "var(--dn-color-warning)",
          "var(--dn-color-red)",
          "var(--dn-color-blue)",
        ]);
      } finally {
        style.remove();
      }
    });
  },
);
