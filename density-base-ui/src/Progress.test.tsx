import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "./index";

describe("Progress", () => {
  it("renders Density emphasis and size attributes on the root", () => {
    render(
      <Progress emphasis="primary" label="Uploading" size="lg" value={42} />,
    );

    const progress = screen.getByRole("progressbar");
    expect(progress.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(progress.getAttribute("data-dn-size")).toBe("lg");
    expect(progress.hasAttribute("data-density-emphasis")).toBe(false);
    expect(progress.hasAttribute("data-density-size")).toBe(false);
  });
});
