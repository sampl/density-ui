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
});
