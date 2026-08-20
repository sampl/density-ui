import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "../index";

describe("Badge", () => {
  it("exports the public component", () => expect(Badge).toBeDefined());

  it("applies its component-local anatomy class", () => {
    render(<Badge>Preview</Badge>);

    expect(screen.getByText("Preview").className).toContain("dn-base-ui-badge");
  });
});
