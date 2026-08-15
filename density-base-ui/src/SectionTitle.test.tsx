import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { densitySizes } from "density-css/contract";
import { SectionTitle } from "./index";

describe("SectionTitle", () => {
  it("renders title, subtitle, and start and end slots", () => {
    const { container } = render(
      <SectionTitle
        title="Weekly visitors"
        subtitle="Compared with last week"
        childrenStart="Start"
        childrenEnd="End"
      />,
    );

    expect(
      screen.getByText("Weekly visitors").getAttribute("data-dn-presentation"),
    ).toBe("label");
    expect(
      screen
        .getByText("Compared with last week")
        .getAttribute("data-dn-presentation"),
    ).toBe("label");
    expect(screen.getByText("Start")).toBeTruthy();
    expect(screen.getByText("End")).toBeTruthy();
    expect(
      container
        .querySelector(".dn-base-ui-section-title")
        ?.getAttribute("data-dn-padding"),
    ).toBe("md");
  });

  it("fills its available width and keeps its main and end content separated", () => {
    const sectionTitleStyles = readFileSync("./src/SectionTitle.css", "utf8");

    expect(sectionTitleStyles).toContain("width: 100%");
    expect(sectionTitleStyles).toContain(
      "column-gap: var(--dn-size-current-gap)",
    );
  });

  it.each(densitySizes)("renders explicit %s size", (size) => {
    const { container } = render(
      <SectionTitle size={size} subtitle={`${size} subtitle`} title={size} />,
    );

    const sectionTitle = container.querySelector(".dn-base-ui-section-title");
    const title = screen.getByText(size);
    const subtitle = screen.getByText(`${size} subtitle`);

    expect(sectionTitle?.getAttribute("data-dn-size")).toBe(size);
    expect(title.getAttribute("data-dn-presentation")).toBe("label");
    expect(subtitle.getAttribute("data-dn-presentation")).toBe("label");
  });

  it("uses current label typography for titles and step-down typography for subtitles", () => {
    const sectionTitleStyles = readFileSync("./src/SectionTitle.css", "utf8");

    expect(sectionTitleStyles).not.toContain("font: inherit");
    expect(sectionTitleStyles).toMatch(
      /\.dn-base-ui-section-title-subtitle\s*\{[^}]*font-size: var\(--dn-size-step-down-font\);[^}]*line-height: var\(--dn-size-step-down-line\);/s,
    );
    expect(sectionTitleStyles).toContain("font-weight: 500");
    expect(sectionTitleStyles).toContain(
      ".dn-base-ui-section-title-title > :where(h1, h2, h3, h4, h5, h6)",
    );
    expect(sectionTitleStyles).toContain(
      ".dn-base-ui-section-title-subtitle > p",
    );
  });
});
