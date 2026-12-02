// cspell:ignore labelledby
import { afterEach, describe, expect, it } from "vitest";
import { within } from "@testing-library/react";
import {
  densityAlignments,
  densityAppearances,
  densityBorderEdges,
  densityBorders,
  densityColors,
  densityDepths,
  densityEmphases,
  densityFlexModes,
  densityFontFamilies,
  densityGaps,
  densityHoverVisibilities,
  densityJustifications,
  densityPaddings,
  densityLayouts,
  densityOrientations,
  densityRadii,
  densityShadows,
  densitySizes,
} from "density-ui/core";
import { catalogSections, mountCoreCatalog } from "./catalog";

afterEach(() => document.body.replaceChildren());

function mount() {
  const host = document.createElement("div");
  document.body.append(host);
  return { host, dispose: mountCoreCatalog(host) };
}

describe("native Core catalog", () => {
  it("renders all 81 clickable combinations exactly once with matching Core attributes", () => {
    const { host } = mount();
    const expected: string[] = [];
    for (const color of [undefined, ...densityColors]) {
      for (const emphasis of densityEmphases) {
        for (const appearance of densityAppearances) {
          const tuple = `clickable:${color ?? "unset"}:${emphasis}:${appearance}`;
          expected.push(tuple);
          const specimen = host.querySelector(
            `[data-catalog-combination="${tuple}"]`,
          );
          expect(specimen?.hasAttribute("data-dn-clickable")).toBe(true);
          expect(specimen?.getAttribute("data-dn-color")).toBe(color ?? null);
          expect(specimen?.getAttribute("data-dn-emphasis")).toBe(emphasis);
          expect(specimen?.getAttribute("data-dn-appearance")).toBe(appearance);
        }
      }
    }
    expect(
      [...host.querySelectorAll("#clickable [data-catalog-combination]")]
        .map((node) => node.getAttribute("data-catalog-combination"))
        .sort(),
    ).toEqual(expected.sort());
    expect(expected).toHaveLength(81);
    for (const table of host.querySelectorAll(
      '[data-catalog-matrix="clickable"]',
    )) {
      expect(
        within(table as HTMLElement).getAllByRole("columnheader"),
      ).toHaveLength(4);
      expect(
        within(table as HTMLElement).getAllByRole("rowheader"),
      ).toHaveLength(9);
    }
  });

  it("compares nine typable emphasis and appearance combinations with one color diagnostic", () => {
    const { host } = mount();
    const section = host.querySelector<HTMLElement>("#typable")!;
    const catalog = within(section);
    expect(catalog.getAllByText("Color has no effect")).toHaveLength(1);
    expect(catalog.getAllByRole("table")).toHaveLength(3);
    expect(section.querySelectorAll("[data-catalog-combination]")).toHaveLength(
      9,
    );
    expect(section.querySelector("[data-dn-color]")).toBeNull();
    const combinations: string[] = [];
    for (const appearance of densityAppearances) {
      const table = catalog.getByRole("table", {
        name: `Typable data-dn-appearance="${appearance}"`,
      });
      expect(within(table).getAllByRole("row")).toHaveLength(2);
      expect(
        within(table)
          .getAllByRole("columnheader")
          .map((heading) => heading.textContent),
      ).toEqual(["primary", "secondary", "tertiary"]);
      expect(within(table).queryByRole("rowheader")).toBeNull();
      expect(within(table).getAllByRole("cell")).toHaveLength(3);
      for (const emphasis of densityEmphases) {
        const input = within(table).getByRole("textbox", {
          name: `${emphasis} ${appearance}`,
        });
        expect(input.getAttribute("data-dn-emphasis")).toBe(emphasis);
        expect(input.getAttribute("data-dn-appearance")).toBe(appearance);
        expect(input.hasAttribute("data-dn-typable")).toBe(true);
        combinations.push(input.getAttribute("data-catalog-combination")!);
      }
    }
    expect(new Set(combinations).size).toBe(9);
  });

  it("uses consistent native buttons for all Reveal targets in both layout variants", () => {
    const { host } = mount();
    const revealHosts = host.querySelectorAll<HTMLElement>(
      "#reveal [data-dn-reveal]",
    );
    expect(revealHosts).toHaveLength(2);
    for (const revealHost of revealHosts) {
      const buttons = within(revealHost).getAllByRole("button");
      expect(buttons).toHaveLength(3);
      expect(buttons.map((button) => button.textContent)).toEqual([
        "always",
        "not-hover",
        "hover / focus",
      ]);
      expect(
        buttons.map((button) => button.getAttribute("data-dn-reveal-target")),
      ).toEqual(["always", "not-hover", "hover"]);
      for (const button of buttons) {
        expect(button.getAttribute("type")).toBe("button");
        expect(button.hasAttribute("data-dn-clickable")).toBe(true);
        expect(button.classList.contains("core-fixture-control")).toBe(true);
        button.focus();
        expect(document.activeElement).toBe(button);
      }
    }
    expect(
      revealHosts[0]
        .querySelector('[data-dn-reveal-target="hover"]')
        ?.getAttribute("data-dn-reveal-layout"),
    ).toBeNull();
    expect(
      revealHosts[1]
        .querySelector('[data-dn-reveal-target="hover"]')
        ?.getAttribute("data-dn-reveal-layout"),
    ).toBe("reserve");
  });

  it("covers all public finite style and layout values", () => {
    const { host } = mount();
    const groups = [
      ["size", densitySizes],
      ["font-family", densityFontFamilies],
      ["depth", densityDepths],
      ["border", [...densityBorders, ...densityBorderEdges]],
      ["radius", densityRadii],
      ["shadow", densityShadows],
      ["layout", densityLayouts],
      ["orientation", densityOrientations],
      ["flex", densityFlexModes],
      ["justify", densityJustifications],
      ["align", densityAlignments],
      ["gap", densityGaps],
      ["padding", densityPaddings],
      ["reveal-target", densityHoverVisibilities],
    ] as const;
    for (const [attribute, values] of groups) {
      for (const value of values) {
        expect(
          host.querySelector(`[data-dn-${attribute}="${value}"]`),
          `${attribute}=${value}`,
        ).not.toBeNull();
      }
    }
    expect(
      host.querySelector('[data-dn-reveal-layout="reserve"]'),
    ).not.toBeNull();
  });

  it("shows all shared padding lengths beside the Size comparison", () => {
    const { host } = mount();
    const size = host.querySelector<HTMLElement>("#sizes-states")!;
    expect(
      within(size).getByRole("heading", { name: "Padding lengths", level: 2 })
        .id,
    ).toBe("size-padding-lengths-heading");
    const samples = size.querySelectorAll<HTMLElement>(
      "[data-catalog-padding-step]",
    );
    expect(samples).toHaveLength(8);
    for (const [index, sample] of [...samples].entries()) {
      expect(sample.getAttribute("data-catalog-padding-step")).toBe(
        String(index + 1),
      );
      expect(sample.getAttribute("data-dn-padding")).toBe("md");
      expect(sample.style.padding).toBe(
        `calc(var(--dn-padding-${index + 1}) * var(--dn-padding-scale))`,
      );
    }
    expect(size.querySelectorAll('[data-dn-padding="false"]')).toHaveLength(0);
  });

  it("demonstrates local theme padding factors without changing the size pairs", () => {
    const { host } = mount();
    const samples = host.querySelectorAll<HTMLElement>(
      "#sizes-states [data-catalog-padding-factor]",
    );
    expect(samples).toHaveLength(3);
    for (const [index, sample] of [...samples].entries()) {
      const factor = [0.5, 1, 2][index];
      expect(sample.style.getPropertyValue("--dn-padding-factor")).toBe(
        String(factor),
      );
      expect(sample.style.padding).toBe(
        "calc(var(--dn-padding-4) * var(--dn-padding-scale))",
      );
      expect(sample.getAttribute("data-dn-padding")).toBe("md");
    }
    for (const pair of host.querySelectorAll<HTMLElement>(
      ".core-fixture-size-pair",
    )) {
      expect(pair.style.getPropertyValue("--dn-padding-factor")).toBe("");
      expect(pair.getAttribute("data-dn-padding")).toBe("none");
    }
  });

  it("compares the eight size pairs and groups states with each primitive", () => {
    const { host } = mount();
    const size = host.querySelector<HTMLElement>("#sizes-states")!;
    expect(
      within(size).getByRole("heading", { level: 1, name: "Size" }),
    ).not.toBeNull();
    expect(
      within(host).queryByRole("heading", { name: "Sizes and states" }),
    ).toBeNull();
    expect(size.querySelectorAll(".core-fixture-size-pair")).toHaveLength(8);
    for (const pair of size.querySelectorAll(".core-fixture-size-pair")) {
      expect([...pair.children].map((child) => child.tagName)).toEqual([
        "INPUT",
        "BUTTON",
      ]);
      const input = pair.children[0] as HTMLInputElement;
      expect(input.value).toBe("");
      expect(input.placeholder).toBe("Search…");
      expect(input.getAttribute("aria-label")).toBe(
        pair.getAttribute("data-dn-size"),
      );
      expect(pair.children[1].textContent).toBe("Search");
    }
    expect(within(size).getAllByRole("button")).toHaveLength(8);
    expect(within(size).getAllByRole("textbox")).toHaveLength(8);
    expect(
      size.querySelector(
        "[disabled], [data-disabled], [data-selected], [data-pressed], textarea",
      ),
    ).toBeNull();
    const clickable = host.querySelector<HTMLElement>("#clickable")!;
    const typable = host.querySelector<HTMLElement>("#typable")!;
    expect(
      within(clickable).getByRole("heading", {
        level: 2,
        name: "States data-dn-clickable",
      }).id,
    ).toBe("clickable-states-heading");
    expect(
      within(typable).getByRole("heading", {
        level: 2,
        name: "States data-dn-typable",
      }).id,
    ).toBe("typable-states-heading");
    for (const attribute of [
      "disabled",
      "data-disabled",
      "data-selected",
      "data-pressed",
    ])
      expect(clickable.querySelector(`button[${attribute}]`)).not.toBeNull();
    expect(
      within(typable).getByRole("textbox", { name: "Prefilled" }),
    ).not.toBeNull();
    expect(
      within(typable).getByRole("textbox", { name: "Placeholder" }),
    ).not.toBeNull();
    expect(
      within(typable).getByRole("textbox", { name: "Empty" }),
    ).not.toBeNull();
    expect(
      within(typable).getByRole("textbox", { name: "Native textarea" }),
    ).not.toBeNull();
    expect(
      typable.querySelector<HTMLInputElement>("input[disabled]")?.disabled,
    ).toBe(true);
    expect(
      typable.querySelector<HTMLInputElement>("input[data-disabled]")?.readOnly,
    ).toBe(true);
    for (const [section, kind] of [
      [clickable, "button"],
      [typable, "input"],
    ] as const) {
      const defaults = within(section).getByText(
        "unset emphasis / appearance",
      ).parentElement!;
      expect(defaults.querySelectorAll("button,input")).toHaveLength(1);
      expect(defaults.querySelector(kind)).not.toBeNull();
    }
  });

  it("provides accessible section destinations and native-only specimens", () => {
    const { host } = mount();
    expect(host.querySelectorAll("section")).toHaveLength(
      catalogSections.length,
    );
    for (const { id, title } of catalogSections) {
      const section = host.querySelector(`#${id}`);
      expect(section?.getAttribute("aria-labelledby")).toBe(`${id}-heading`);
      expect(section?.querySelector("h1")?.textContent).toBe(title);
    }
    for (const node of host.querySelectorAll("*")) {
      expect(node.className.toString()).not.toMatch(
        /dn-base-ui-|dn-supporting-|dn-overlay-/,
      );
      expect(
        [...node.attributes].map(({ name }) => name).join(" "),
      ).not.toMatch(/data-dn-view-|data-dn-choice-card/);
      expect(node.matches("[data-dn-clickable][data-dn-typable]")).toBe(false);
    }
  });

  it("uses larger section headings and named matrix subheadings without resizing specimens", () => {
    const { host } = mount();
    const catalog = within(host);
    for (const { title } of catalogSections) {
      expect(
        catalog
          .getByRole("heading", { name: title, level: 1 })
          .getAttribute("data-dn-size"),
      ).toBe("3xl");
    }
    expect(host.querySelectorAll("[data-catalog-matrix]")).toHaveLength(6);
    expect(host.querySelector("caption")).toBeNull();
    for (const [id, title, detail] of [
      [
        "clickable-filled-heading",
        "Appearance filled",
        'data-dn-appearance="filled"',
      ],
      ["layout-wrap-heading", "Wrap", "data-dn-wrap"],
    ]) {
      const heading = host.querySelector(`#${id}`)!;
      expect(heading.hasAttribute("data-dn-title-pair")).toBe(true);
      expect(heading.getAttribute("data-dn-orientation")).toBe("horizontal");
      expect(
        heading.querySelector("[data-dn-title-pair-title]")?.textContent,
      ).toBe(title);
      expect(
        heading.querySelector("[data-dn-title-pair-subtitle]")?.textContent,
      ).toBe(detail);
    }
    for (const kind of ["clickable", "typable"]) {
      for (const appearance of densityAppearances) {
        const heading = host.querySelector(`#${kind}-${appearance}-heading`)!;
        expect(heading.tagName).toBe("H2");
        expect(heading.getAttribute("data-dn-size")).toBe("xl");
        const table = catalog.getByRole("table", {
          name: `${kind === "clickable" ? "Clickable" : "Typable"} ${heading.textContent}`,
        });
        expect(table.parentElement?.previousElementSibling).toBe(heading);
        expect(table.closest("[data-dn-size]")).toBeNull();
      }
    }
  });

  it("compares plain typography separately from dedicated title and subtitle layouts", () => {
    const { host } = mount();
    const sizes = host.querySelector(
      "#typography-size-heading",
    )!.nextElementSibling!;
    const emphases = host.querySelector(
      "#typography-emphasis-heading",
    )!.nextElementSibling!;
    for (const [group, count] of [
      [sizes, 8],
      [emphases, 3],
    ] as const) {
      expect(
        group.querySelector(
          "[data-dn-title-pair], [data-dn-title-pair-title], [data-dn-title-pair-subtitle]",
        ),
      ).toBeNull();
      expect(group.querySelectorAll(".core-fixture-sample")).toHaveLength(
        count,
      );
      expect(
        [...group.querySelectorAll(".core-fixture-sample")].map(
          (sample) => sample.textContent,
        ),
      ).toEqual(Array(count).fill("Density 0123456789"));
    }
    const pairs = host.querySelector(
      "#typography-title-pair-heading",
    )!.nextElementSibling!;
    const compositions = [...pairs.querySelectorAll("[data-dn-title-pair]")];
    expect(compositions).toHaveLength(4);
    expect(
      compositions.map((pair) => [
        pair.querySelector("[data-dn-title-pair-title]") !== null,
        pair.querySelector("[data-dn-title-pair-subtitle]") !== null,
      ]),
    ).toEqual([
      [true, false],
      [false, true],
      [true, true],
      [true, true],
    ]);
    for (const orientation of densityOrientations) {
      const pair = pairs.querySelector(
        `[data-dn-title-pair][data-dn-orientation="${orientation}"]`,
      );
      expect(
        pair?.querySelector("[data-dn-title-pair-title]")?.textContent,
      ).toBe("Title");
      expect(
        pair?.querySelector("[data-dn-title-pair-subtitle]")?.textContent,
      ).toBe("Subtitle");
    }
    const titleOnly = host.querySelector("#typography-title-only-heading")!;
    expect(pairs.contains(titleOnly)).toBe(true);
    expect(titleOnly.tagName).toBe("DIV");
    expect(
      titleOnly.querySelector("[data-dn-title-pair-title]")?.textContent,
    ).toBe("Title only");
    expect(titleOnly.querySelector("[data-dn-title-pair-subtitle]")).toBeNull();
  });

  it("retains native field editing, focus and disabled semantics", () => {
    const { host } = mount();
    const field = host.querySelector<HTMLInputElement>(
      "input[data-dn-typable]:not([disabled])",
    )!;
    field.value = "Edited value";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.focus();
    expect(document.activeElement).toBe(field);
    expect(field.value).toBe("Edited value");
    expect(
      host.querySelector<HTMLButtonElement>("button[disabled]")?.disabled,
    ).toBe(true);
    expect(
      host.querySelector<HTMLInputElement>("input[disabled]")?.disabled,
    ).toBe(true);
    expect(
      host.querySelector<HTMLTextAreaElement>("textarea[data-dn-typable]")
        ?.value,
    ).toBe("Editable text");
  });

  it("disposes only owned nodes and supports remounting without duplicate sections", () => {
    const host = document.createElement("div");
    const existing = document.createElement("p");
    host.append(existing);
    const dispose = mountCoreCatalog(host);
    dispose();
    dispose();
    expect([...host.childNodes]).toEqual([existing]);
    const disposeAgain = mountCoreCatalog(host);
    expect(host.querySelectorAll("section")).toHaveLength(
      catalogSections.length,
    );
    disposeAgain();
    expect([...host.childNodes]).toEqual([existing]);
  });
});
