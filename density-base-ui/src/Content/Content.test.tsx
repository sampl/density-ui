import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Content } from "../index";

describe("Content", () => {
  it("exports the public component", () => expect(Content).toBeDefined());

  it("marks its prose root for component-owned typography", () => {
    render(<Content>Read me</Content>);

    expect(
      screen.getByText("Read me").classList.contains("dn-base-ui-content"),
    ).toBe(true);
  });
});
