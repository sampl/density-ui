import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "../index";

describe("Badge", () => {
  it("exports the public component", () => expect(Badge).toBeDefined());

  it("applies its component-local anatomy class", () => {
    render(<Badge>Preview</Badge>);

    expect(screen.getByText("Preview").className).toContain("dn-base-ui-badge");
  });

  it("renders a semantic status color", () => {
    render(<Badge color="warning">Needs review</Badge>);

    expect(screen.getByText("Needs review").getAttribute("data-dn-color")).toBe(
      "warning",
    );
  });
});
