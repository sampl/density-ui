import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Dot } from "../../index";

describe("Dot", () => {
  it("sets its explicit size while remaining decorative", () => {
    const { container } = render(<Dot color="success" size="2xl" />);
    const dot = container.querySelector(".dn-base-ui-dot");

    expect(dot?.getAttribute("aria-hidden")).toBe("true");
    expect(dot?.getAttribute("data-dn-color")).toBe("success");
    expect(dot?.getAttribute("data-dn-size")).toBe("2xl");
  });
});
