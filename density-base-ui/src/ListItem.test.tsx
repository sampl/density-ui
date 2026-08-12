import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ListItem } from "./index";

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
    expect(
      screen.getByText("Database cluster").getAttribute("data-dn-presentation"),
    ).toBe("label");
    expect(
      screen.getByText("Database cluster").getAttribute("data-dn-size"),
    ).toBe("lg");
    expect(
      screen.getByText("Primary region").getAttribute("data-dn-presentation"),
    ).toBe("label");
    expect(
      screen.getByText("Primary region").getAttribute("data-dn-size"),
    ).toBe("md");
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
        screen.getByText(`${size} title`).getAttribute("data-dn-size"),
      ).toBe(size);
      expect(
        screen.getByText(`${size} subtitle`).getAttribute("data-dn-size"),
      ).toBe(expectedSubtitleSize);
    }
  });
});
