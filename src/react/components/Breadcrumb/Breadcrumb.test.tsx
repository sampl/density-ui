import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Breadcrumb } from "../../index";
import { densitySizes } from "../../../core/index";

describe("Breadcrumb", () => {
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

  it("sets Density typography and foreground before links inherit it", () => {
    const breadcrumbStyles = readFileSync(
      "./src/react/components/Breadcrumb/Breadcrumb.css",
      "utf8",
    );

    expect(breadcrumbStyles).toMatch(
      /\.dn-base-ui-breadcrumb\s*\{[^}]*color:\s*var\(--dn-color-text\);[^}]*font-family:\s*var\(--dn-font-family\);[^}]*font-size:\s*var\(--dn-size-current-font\);[^}]*line-height:\s*var\(--dn-size-current-line\);/s,
    );
    expect(breadcrumbStyles).toMatch(
      /\.dn-base-ui-breadcrumb\s+\.dn-base-ui-breadcrumb-label\s*\{[^}]*color:\s*var\(--dn-color-text\);/s,
    );
    expect(breadcrumbStyles).toMatch(
      /\.dn-base-ui-breadcrumb__separator\s*\{[^}]*color:\s*var\(--dn-color-text-step-down\);/s,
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
          ".dn-base-ui-breadcrumb .dn-base-ui-breadcrumb-label",
    );

    expect(matchingRule?.style.color).toBe("var(--dn-color-text)");
    expect(container.querySelector("a")).toBe(link);

    componentStyle.remove();
    competingStyle.remove();
  });
});
