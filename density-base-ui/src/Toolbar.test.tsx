import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Toolbar } from "./index";

describe("Toolbar", () => {
  it("renders Toolbar Density layout contracts", () => {
    render(
      <Toolbar childrenStart="Left tools" childrenEnd="Right tools">
        Middle tools
      </Toolbar>,
    );

    const toolbar = screen.getByText("Middle tools").closest("[data-dn-level]");
    expect(toolbar?.getAttribute("data-dn-level")).toBe("3");
    expect(toolbar?.getAttribute("data-dn-size")).toBe("lg");
    expect(screen.getByText("Left tools")).toBeTruthy();
    expect(screen.getByText("Right tools")).toBeTruthy();
  });
});
