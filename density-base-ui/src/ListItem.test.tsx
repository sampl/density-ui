import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ListItem } from "./index";

const listItemStyles = readFileSync("./src/ListItem.css", "utf8");
const labelPresentationStyles = readFileSync(
  "../density-css/src/presentation-label.css",
  "utf8",
);

describe("ListItem", () => {
  it("renders ListItem with title, subtitle, slots, and Density attributes", () => {
    render(
      <ListItem
        title="Database cluster"
        subtitle="Primary region"
        childrenStart={<span aria-label="Start slot">S</span>}
        childrenEnd={<span aria-label="End slot">E</span>}
        active
        size="lg"
      />,
    );

    const item = screen.getByRole("button", {
      name: "Start slot Database cluster Primary region End slot",
    });
    expect(item.getAttribute("data-dn-presentation")).toBe("button");
    expect(item.getAttribute("data-dn-emphasis")).toBe("ghost");
    expect(item.getAttribute("data-dn-active")).toBe("");
    expect(item.getAttribute("data-dn-size")).toBe("lg");
    expect(item.classList.contains("dn-base-ui-list-item-has-subtitle")).toBe(
      true,
    );
    const title = screen.getByText("Database cluster");
    const subtitle = screen.getByText("Primary region");
    expect(title.getAttribute("data-dn-presentation")).toBe("label");
    expect(title.hasAttribute("data-dn-size")).toBe(false);
    expect(subtitle.classList.contains("dn-base-ui-list-item-subtitle")).toBe(
      true,
    );
    expect(subtitle.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(subtitle.getAttribute("data-dn-presentation")).toBe("label");
    expect(subtitle.getAttribute("data-dn-size")).toBe("md");
    expect(labelPresentationStyles).toMatch(
      /\[data-dn-presentation="label"\]\[data-dn-emphasis="secondary"\][\s\S]*--dn-emphasis-label-color: var\(--dn-color-text-secondary\)/,
    );
  });

  it("renders ListItem subtitle one Density size smaller than the ListItem size", () => {
    const expectedSubtitleSizeBySize = {
      "2xs": "2xs",
      xs: "2xs",
      sm: "xs",
      md: "sm",
      lg: "md",
      xl: "lg",
      "2xl": "xl",
      "3xl": "2xl",
    } as const;

    render(
      <>
        {Object.keys(expectedSubtitleSizeBySize).map((size) => (
          <ListItem
            key={size}
            title={`${size} title`}
            subtitle={`${size} subtitle`}
            size={size as keyof typeof expectedSubtitleSizeBySize}
          />
        ))}
      </>,
    );

    for (const [size, expectedSubtitleSize] of Object.entries(
      expectedSubtitleSizeBySize,
    )) {
      expect(
        screen.getByText(`${size} title`).hasAttribute("data-dn-size"),
      ).toBe(false);
      expect(
        screen.getByText(`${size} subtitle`).getAttribute("data-dn-size"),
      ).toBe(expectedSubtitleSize);
    }
  });

  it("lets explicit ListItem emphasis override the ghost default", () => {
    render(<ListItem title="Explicit" data-dn-emphasis="secondary" />);

    expect(
      screen
        .getByRole("button", { name: "Explicit" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("secondary");
  });

  it("uses a full-width grid row by default", () => {
    render(<ListItem title="Full-width row" />);

    const item = screen.getByRole("button", { name: "Full-width row" });

    expect(item.classList.contains("dn-base-ui-list-item")).toBe(true);
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item\s*\{[^}]*display:\s*grid;[^}]*width:\s*100%;[^}]*max-width:\s*100%;/s,
    );
    expect(listItemStyles).toMatch(
      /\.dn-base-ui-list-item-end\s*\{[^}]*grid-column:\s*3;/s,
    );
  });
});
