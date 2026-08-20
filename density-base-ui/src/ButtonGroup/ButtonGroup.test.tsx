import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ButtonGroup } from "../index";

describe("ButtonGroup", () => {
  it("exports the public component", () => expect(ButtonGroup).toBeDefined());

  it("applies its component-local grouping class", () => {
    render(<ButtonGroup aria-label="Related actions" />);

    expect(screen.getByRole("group").className).toContain(
      "dn-base-ui-button-group",
    );
  });
});
