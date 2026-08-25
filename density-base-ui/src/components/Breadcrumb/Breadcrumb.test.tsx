import { render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { Breadcrumb } from "../../index";

describe("Breadcrumb", () => {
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
    chevrons.forEach((chevron) => {
      expect(chevron.getAttribute("data-dn-emphasis")).toBe("secondary");
    });
  });

  it("sets Density typography and foreground before links inherit it", () => {
    const breadcrumbStyles = readFileSync(
      "./src/components/Breadcrumb/Breadcrumb.css",
      "utf8",
    );

    expect(breadcrumbStyles).toMatch(
      /\.dn-base-ui-breadcrumb\s*\{[^}]*color:\s*var\(--dn-color-text\);[^}]*font-family:\s*var\(--dn-font-family\);[^}]*font-size:\s*var\(--dn-size-current-font\);[^}]*line-height:\s*var\(--dn-size-current-line\);/s,
    );
    expect(breadcrumbStyles).toMatch(
      /\.dn-base-ui-breadcrumb\s+\.dn-base-ui-breadcrumb-label\s*\{[^}]*color:\s*var\(--dn-color-text\);/s,
    );
  });

  it("keeps link foreground when later prose styles target anchors", () => {
    const breadcrumbStyles = readFileSync(
      "./src/components/Breadcrumb/Breadcrumb.css",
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
        <Breadcrumb items={[{ href: "/", label: "Home" }]} />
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
    expect(getComputedStyle(link).color).not.toBe("var(--text)");
    expect(container.querySelector("a")).toBe(link);

    componentStyle.remove();
    competingStyle.remove();
  });
});
