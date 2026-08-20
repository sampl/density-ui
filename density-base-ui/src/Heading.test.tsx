import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { densitySizes } from "density-css/contract";
import { Heading } from "./index";

describe("Heading", () => {
  it("renders title, subtitle, and start and end slots", () => {
    const { container } = render(
      <Heading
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
        .querySelector(".dn-base-ui-heading")
        ?.getAttribute("data-dn-padding"),
    ).toBe("md");
  });

  it("fills its available width and keeps its main and end content separated", () => {
    const headingStyles = readFileSync("./src/Heading.css", "utf8");

    expect(headingStyles).toContain("width: 100%");
    expect(headingStyles).toContain(
      "column-gap: var(--dn-size-current-gap)",
    );
  });

  it.each(densitySizes)("renders explicit %s size", (size) => {
    const { container } = render(
      <Heading size={size} subtitle={`${size} subtitle`} title={size} />,
    );

    const heading = container.querySelector(".dn-base-ui-heading");
    const title = screen.getByText(size);
    const subtitle = screen.getByText(`${size} subtitle`);

    expect(heading?.getAttribute("data-dn-size")).toBe(size);
    expect(title.getAttribute("data-dn-presentation")).toBe("label");
    expect(subtitle.getAttribute("data-dn-presentation")).toBe("label");
  });

  it("uses current label typography for titles and step-down typography for subtitles", () => {
    const headingStyles = readFileSync("./src/Heading.css", "utf8");

    expect(headingStyles).not.toContain("font: inherit");
    expect(headingStyles).toMatch(
      /\.dn-base-ui-heading-subtitle\s*\{[^}]*font-size: var\(--dn-size-step-down-font\);[^}]*line-height: var\(--dn-size-step-down-line\);/s,
    );
    expect(headingStyles).toContain("font-weight: 500");
    expect(headingStyles).toContain(
      ".dn-base-ui-heading-title > :where(h1, h2, h3, h4, h5, h6)",
    );
    expect(headingStyles).toContain(
      ".dn-base-ui-heading-subtitle > p",
    );
  });
});
