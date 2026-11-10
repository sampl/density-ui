import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button, ButtonGroup } from "../../index";

describe("ButtonGroup", () => {
  it("exports the public component", () => expect(ButtonGroup).toBeDefined());

  it("applies its component-local grouping class", () => {
    render(<ButtonGroup aria-label="Related actions" />);

    expect(screen.getByRole("group").className).toContain(
      "dn-base-ui-button-group",
    );
  });

  it("scopes a status color to grouped button items", () => {
    render(
      <ButtonGroup aria-label="Dangerous actions" color="destructive">
        <Button>Archive</Button>
        <Button>Delete</Button>
      </ButtonGroup>,
    );

    expect(screen.getByRole("group").getAttribute("data-dn-color")).toBe(
      "destructive",
    );
    expect(
      screen
        .getByRole("button", { name: "Delete" })
        .hasAttribute("data-dn-color"),
    ).toBe(false);
  });

  it("spaces adjacent buttons and joins explicit outline pairs", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/ButtonGroup/ButtonGroup.css",
      "utf8",
    );
    document.head.append(style);
    try {
      render(
        <ButtonGroup>
          <Button emphasis="primary">First</Button>
          <Button emphasis="primary">Second</Button>
          <Button appearance="outline" emphasis="primary">
            Third
          </Button>
          <Button appearance="outline" emphasis="primary">
            Fourth
          </Button>
        </ButtonGroup>,
      );

      const marginBefore = (name: string) =>
        getComputedStyle(screen.getByRole("button", { name }))
          .marginInlineStart;
      expect(marginBefore("Second")).toBe("1px");
      expect(marginBefore("Third")).toBe("1px");
      expect(marginBefore("Fourth")).toBe("-1px");
    } finally {
      style.remove();
    }
  });
});
