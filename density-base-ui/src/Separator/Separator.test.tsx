import { render, screen } from "@testing-library/react";
import * as React from "react";
import { describe, expect, it } from "vitest";
import { Separator } from "../index";

describe("Separator", () => {
  it("renders a horizontal separator with the separator presentation by default", () => {
    render(<Separator />);

    const separator = screen.getByRole("separator");
    expect(separator.getAttribute("aria-orientation")).toBe("horizontal");
    expect(separator.getAttribute("data-dn-presentation")).toBe("separator");
  });

  it("supports vertical separators", () => {
    render(<Separator orientation="vertical" />);

    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe(
      "vertical",
    );
  });

  it("forwards its ref and native div attributes", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Separator ref={ref} className="custom-separator" id="section-break" />,
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.classList.contains("custom-separator")).toBe(true);
    expect(ref.current?.getAttribute("id")).toBe("section-break");
  });
});
