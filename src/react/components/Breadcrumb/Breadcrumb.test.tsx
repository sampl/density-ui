import { readStylesForJsdom } from "../../test/readStyles";
import { render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Breadcrumb, setDensityDebugMode } from "../../index";
import { densitySizes } from "../../../core/index";

describe("Breadcrumb", () => {
  it("uses a compact item gap while retaining icon spacing and hovered link underlines", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Breadcrumb/Breadcrumb.css",
      "utf8",
    );
    document.head.append(style);
    try {
      const rules = Array.from(style.sheet!.cssRules).filter(
        (rule): rule is CSSStyleRule => rule instanceof CSSStyleRule,
      );
      const trail = rules.find(
        (rule) => rule.selectorText === ".dn-base-ui-breadcrumb",
      );
      expect(trail?.style.getPropertyValue("gap")).toBe("var(--dn-padding-2)");
      const icon = rules.find(
        (rule) => rule.selectorText === ".dn-base-ui-breadcrumb-start",
      );
      const hover = rules.find(
        (rule) =>
          rule.selectorText ===
          ".dn-base-ui-breadcrumb a.dn-base-ui-breadcrumb-label[href]:hover",
      );
      expect(icon?.style.getPropertyValue("margin-inline-end")).toBe(
        "var(--dn-size-current-gap)",
      );
      expect(hover?.style.getPropertyValue("text-decoration")).toBe(
        "underline",
      );
    } finally {
      style.remove();
    }
  });

  it("inherits the surrounding size when size is omitted", () => {
    render(
      <div data-dn-size="lg">
        <Breadcrumb items={[{ label: "Current" }]} />
      </div>,
    );

    expect(screen.getByRole("navigation").hasAttribute("data-dn-size")).toBe(
      false,
    );
  });

  it.each(densitySizes)(
    "applies the %s size to the breadcrumb scope",
    (size) => {
      render(
        <div data-dn-size="md">
          <Breadcrumb
            items={[{ href: "/", label: "Home" }, { label: "Current" }]}
            size={size}
          />
        </div>,
      );

      const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
      expect(breadcrumb.getAttribute("data-dn-size")).toBe(size);
      expect(breadcrumb.querySelectorAll("[data-dn-size]")).toHaveLength(0);
      expect(
        screen.getByRole("link", { name: "Home" }).getAttribute("href"),
      ).toBe("/");
      expect(screen.getByText("Current").getAttribute("aria-current")).toBe(
        "page",
      );
    },
  );

  it("renders links and labels with the shared breadcrumb typography", () => {
    const { container } = render(
      <Breadcrumb
        items={[
          { href: "/", label: "Home" },
          { href: "/library", label: "Library" },
          { label: "Current" },
        ]}
      />,
    );

    expect(screen.getByText("Current").getAttribute("aria-current")).toBe(
      "page",
    );

    expect(screen.getByRole("link", { name: "Home" }).className).toBe(
      "dn-base-ui-breadcrumb-label",
    );

    const chevrons = [...container.querySelectorAll("svg")];
    expect(chevrons).toHaveLength(2);
    expect(screen.getByRole("list").getAttribute("data-dn-emphasis")).toBe(
      "primary",
    );
    chevrons.forEach((chevron) => {
      expect(chevron.hasAttribute("data-dn-emphasis")).toBe(false);
    });
  });

  it("places optional decorative icons inside links and the current label", () => {
    render(
      <Breadcrumb
        items={[
          {
            href: "/",
            label: "Home",
            childrenStart: <svg aria-label="House" />,
          },
          { label: "Folder" },
          { label: "Current", childrenStart: <svg aria-label="File" /> },
        ]}
      />,
    );

    const home = screen.getByRole("link", { name: "Home" });
    const current = screen.getByText("Current");
    expect(home.querySelector('[aria-hidden="true"] > svg')).not.toBeNull();
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(current.querySelector('[aria-hidden="true"] > svg')).not.toBeNull();
    expect(screen.getByText("Folder").childElementCount).toBe(0);
  });

  it("renders slash separators only between items and hides them from assistive technology", () => {
    const { container } = render(
      <Breadcrumb
        separator="slash"
        items={[
          { href: "/", label: "Home" },
          { label: "Projects" },
          { label: "Current" },
        ]}
      />,
    );

    const items = screen.getAllByRole("listitem");
    expect(within(items[0]).queryByText("/")).toBeNull();
    for (const item of items.slice(1)) {
      expect(within(item).getByText("/").getAttribute("aria-hidden")).toBe(
        "true",
      );
    }
    expect(container.querySelector("svg")).toBeNull();
  });

  it("renders custom content directly inside an item under a named landmark", () => {
    render(
      <Breadcrumb
        aria-label="Database context"
        items={[
          { href: "/", label: "Home" },
          { content: <button type="button">Select database</button> },
        ]}
      />,
    );

    const trail = within(
      screen.getByRole("navigation", { name: "Database context" }),
    );
    const items = trail.getAllByRole("listitem");
    expect(
      trail.getByRole("button", { name: "Select database" }).parentElement,
    ).toBe(items[1]);
    expect(trail.getAllByRole("link")).toEqual([
      trail.getByRole("link", { name: "Home" }),
    ]);
  });

  it("sets the requested text emphasis on the trail", () => {
    render(<Breadcrumb items={[{ label: "Current" }]} emphasis="tertiary" />);
    expect(screen.getByRole("list").getAttribute("data-dn-emphasis")).toBe(
      "tertiary",
    );
  });

  it("sets Density typography and the inherited label foreground", () => {
    const breadcrumbStyles = readFileSync(
      "./src/react/components/Breadcrumb/Breadcrumb.css",
      "utf8",
    );

    expect(breadcrumbStyles).toMatch(
      /\.dn-base-ui-breadcrumb\s*\{[^}]*color:\s*var\(--dn-color-text-current\);[^}]*font-family:\s*var\(--dn-font-family\);[^}]*font-size:\s*var\(--dn-size-current-font\);[^}]*line-height:\s*var\(--dn-size-current-line\);/s,
    );
    expect(breadcrumbStyles).toMatch(
      /\.dn-base-ui-breadcrumb\s+\.dn-base-ui-breadcrumb-label\s*\{[^}]*color:\s*inherit;/s,
    );
    expect(breadcrumbStyles).toMatch(
      /\.dn-base-ui-breadcrumb__separator\s*\{[^}]*color:\s*var\(--dn-color-text-tertiary\);/s,
    );
  });

  it("keeps link foreground when later prose styles target anchors", () => {
    const breadcrumbStyles = readFileSync(
      "./src/react/components/Breadcrumb/Breadcrumb.css",
      "utf8",
    );
    const componentStyle = document.createElement("style");
    componentStyle.textContent = breadcrumbStyles;
    document.head.append(componentStyle);

    const competingStyle = document.createElement("style");
    competingStyle.textContent =
      ".prose[data-astro-cid-breadcrumb] a { color: var(--text); }";
    document.head.append(competingStyle);

    const { container } = render(
      <div className="prose" data-astro-cid-breadcrumb="">
        <Breadcrumb
          items={[{ href: "/", label: "Home" }, { label: "Current" }]}
        />
      </div>,
    );
    const link = screen.getByRole("link", { name: "Home" });
    const matchingRule = [...componentStyle.sheet!.cssRules].find(
      (rule): rule is CSSStyleRule =>
        rule instanceof CSSStyleRule &&
        rule.selectorText ===
          '.dn-base-ui-breadcrumb .dn-base-ui-breadcrumb-label:not([aria-current="page"])',
    );

    expect(matchingRule?.style.color).toBe("var(--dn-color-text-step-down)");
    expect(container.querySelector("a")).toBe(link);

    componentStyle.remove();
    competingStyle.remove();
  });

  it.each(["chevron", "slash"] as const)(
    "steps down earlier items and dims %s separators while keeping all foregrounds visible in debug mode",
    (separator) => {
      const style = document.createElement("style");
      style.textContent = [
        "src/react/components/Breadcrumb/Breadcrumb.css",
        "src/core/styles/debug.css",
      ]
        .map(readStylesForJsdom)
        .join("\n");
      document.head.append(style);

      try {
        const { container } = render(
          <Breadcrumb
            separator={separator}
            items={[
              { href: "/", label: "Home" },
              { label: "Library" },
              { href: "/current", label: "Current" },
            ]}
          />,
        );
        const list = screen.getByRole("list");
        const currentLabel = screen.getByText("Current");
        const steppedElements = [
          screen.getByRole("link", { name: "Home" }),
          screen.getByText("Library"),
        ];
        const separators = container.querySelectorAll(
          ".dn-base-ui-breadcrumb__separator",
        );
        expect(separators).toHaveLength(2);
        const stepDownColor = "--dn-color-text-step-down";
        const debugColor = "var(--dn-color-debug)";

        expect(getComputedStyle(list).color).toBe(
          "var(--dn-color-text-current)",
        );
        expect(getComputedStyle(currentLabel).color).toBe("inherit");
        for (const element of steppedElements) {
          expect(getComputedStyle(element).color).toBe(`var(${stepDownColor})`);
        }
        for (const element of separators) {
          expect(getComputedStyle(element).color).toBe(
            "var(--dn-color-text-tertiary)",
          );
        }

        setDensityDebugMode(true);
        expect(getComputedStyle(list).color).toBe(debugColor);
        expect(getComputedStyle(currentLabel).color).toBe("inherit");
        expect(getComputedStyle(currentLabel.parentElement!).color).toBe(
          debugColor,
        );
        for (const element of steppedElements) {
          expect(getComputedStyle(element).color).toBe(`var(${stepDownColor})`);
          expect(
            getComputedStyle(element).getPropertyValue(stepDownColor),
          ).toBe(debugColor);
        }
        for (const element of separators) {
          expect(getComputedStyle(element).color).toBe(debugColor);
        }
      } finally {
        setDensityDebugMode(false);
        style.remove();
      }
    },
  );
});
