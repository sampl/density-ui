import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge, Content, Timeline } from "./index";

describe("Density primitives", () => {
  it("renders Badge presentation attributes", () => {
    render(
      <Badge appearance="outline" emphasis="primary" size="xs">
        Review
      </Badge>,
    );

    const badge = screen.getByText("Review");
    expect(badge.getAttribute("data-dn-appearance")).toBe("outline");
    expect(badge.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(badge.getAttribute("data-dn-size")).toBe("xs");
  });

  it("marks a badge as a hover reveal target only when configured", () => {
    const { rerender } = render(<Badge>Review</Badge>);

    expect(
      screen.getByText("Review").hasAttribute("data-dn-reveal-target"),
    ).toBe(false);

    rerender(<Badge hoverVisibility="not-hover">Review</Badge>);

    expect(
      screen.getByText("Review").getAttribute("data-dn-reveal-target"),
    ).toBe("not-hover");
  });

  it("renders Content as an article by default", () => {
    render(<Content aria-label="Default content">Preview</Content>);

    expect(screen.getByLabelText("Default content").tagName).toBe("ARTICLE");
  });

  it("renders Content with a custom element", () => {
    render(
      <Content as="article" aria-label="Preview" size="sm">
        <h2>Homepage refresh</h2>
      </Content>,
    );

    const content = screen.getByLabelText("Preview");
    expect(content.tagName).toBe("ARTICLE");
    expect(content.getAttribute("data-dn-size")).toBe("sm");
  });

  it("renders Timeline items as an ordered list", () => {
    render(
      <Timeline
        aria-label="Activity"
        items={[
          {
            id: "build",
            title: "Build completed",
            subtitle: "Types passed",
            meta: "10:24",
          },
        ]}
      />,
    );

    const timeline = screen.getByRole("list", { name: "Activity" });
    expect(timeline.tagName).toBe("OL");
    expect(screen.getByText("Build completed")).toBeTruthy();
    expect(screen.getByText("Types passed")).toBeTruthy();
    expect(screen.getByText("10:24")).toBeTruthy();
  });
});
