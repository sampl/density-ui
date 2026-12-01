import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it } from "vitest";
import { densitySizes } from "../../../core/index";
import { Heading } from "../../index";

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = readFileSync("src/core/styles/layout.css", "utf8");
  document.head.append(style);
});

describe("Heading", () => {
  it("steps down standalone icons in both slots", () => {
    const styles = readFileSync(
      "./src/react/components/Heading/Heading.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-heading-start > svg,\s*\.dn-base-ui-heading-end > svg\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it("uses contextual lower-contrast supporting text without a nested emphasis scope", () => {
    const styles = readFileSync(
      "./src/react/components/Heading/Heading.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-heading-subtitle\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it.each([
    { start: false, end: false },
    { start: true, end: false },
    { start: false, end: true },
    { start: true, end: true },
  ])(
    "renders optional slots without empty placeholders: %j",
    ({ start, end }) => {
      const { container } = render(
        <Heading
          title={<h2>Weekly visitors</h2>}
          subtitle="Compared with last week"
          childrenStart={start ? "Start" : undefined}
          childrenEnd={end ? <button>More</button> : undefined}
        />,
      );

      expect(
        screen.getByRole("heading", { name: "Weekly visitors", level: 2 }),
      ).toBeTruthy();
      expect(screen.getByText("Compared with last week")).toBeTruthy();
      expect(screen.queryByText("Start") != null).toBe(start);
      expect(screen.queryByRole("button", { name: "More" }) != null).toBe(end);
      expect(container.firstElementChild?.children.length).toBe(
        1 + Number(start) + Number(end),
      );
    },
  );

  it("renders title, subtitle, and start and end slots", () => {
    const { container } = render(
      <Heading
        title="Weekly visitors"
        subtitle="Compared with last week"
        childrenStart="Start"
        childrenEnd="End"
      />,
    );
    expect(screen.getByText("Start")).toBeTruthy();
    expect(screen.getByText("End")).toBeTruthy();
    expect(
      container
        .querySelector(".dn-base-ui-heading")
        ?.getAttribute("data-dn-padding"),
    ).toBeNull();
  });

  it("fills its available width and keeps its main and end content separated", () => {
    const headingStyles = readFileSync(
      "./src/react/components/Heading/Heading.css",
      "utf8",
    );

    expect(headingStyles).toContain("width: 100%");
    const { container } = render(<Heading title="Project" />);
    const styles = getComputedStyle(container.firstElementChild!);
    expect(styles.display).toBe("flex");
    expect(styles.alignItems).toBe("flex-start");
    expect(styles.gap).toBe("var(--dn-size-current-gap)");
  });

  it("uses explicit padding when provided", () => {
    const { container } = render(<Heading padding={false} title="Flush" />);

    expect(
      container
        .querySelector(".dn-base-ui-heading")
        ?.getAttribute("data-dn-padding"),
    ).toBe("false");
    expect(getComputedStyle(container.firstElementChild!).padding).toBe("0px");
  });

  it.each(densitySizes)("renders explicit %s size", (size) => {
    const { container } = render(
      <Heading size={size} subtitle={`${size} subtitle`} title={size} />,
    );

    const heading = container.querySelector(".dn-base-ui-heading");
    expect(heading?.getAttribute("data-dn-size")).toBe(size);
  });

  it("uses current label typography for titles and step-down typography for subtitles", () => {
    const headingStyles = readFileSync(
      "./src/react/components/Heading/Heading.css",
      "utf8",
    );

    expect(headingStyles).not.toContain("font: inherit");
    const pairStyles = readFileSync("src/core/styles/title-pair.css", "utf8");
    expect(pairStyles).toContain("font-size: var(--dn-size-step-down-font)");
    expect(pairStyles).toContain(
      "line-height: var(--dn-size-current-title-line)",
    );
    expect(headingStyles).toContain("font-weight: 500");
    expect(headingStyles).toContain(
      ".dn-base-ui-heading-title > :where(h1, h2, h3, h4, h5, h6)",
    );
    expect(headingStyles).toContain(".dn-base-ui-heading-subtitle > p");
  });
});
