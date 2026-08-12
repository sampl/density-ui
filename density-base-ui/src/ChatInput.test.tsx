import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { densityPaddings } from "density-css/contract";
import { ChatInput } from "./index";

describe("ChatInput", () => {
  it("uses md token padding by default", () => {
    const { container } = render(<ChatInput aria-label="Message" />);

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.getAttribute("data-dn-presentation")).toBe("input");
    expect(composer.getAttribute("data-dn-padding")).toBe("md");
    expect(composer.style.padding).toBe("var(--dn-size-control-pad)");
  });

  it("can render without a Density input wrapper", () => {
    const { container } = render(
      <ChatInput aria-label="Message" border={false} />,
    );

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.getAttribute("data-dn-presentation")).toBeNull();
    expect(composer.getAttribute("data-dn-padding")).toBeNull();
    expect(composer.style.padding).toBe("");
  });

  it("passes submit emphasis to the send button", () => {
    render(<ChatInput aria-label="Message" submitEmphasis="secondary" />);

    expect(
      screen
        .getByRole("button", { name: "Send message" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("secondary");
  });

  it("supports every explicit padding value", () => {
    render(
      <>
        {densityPaddings.map((padding) => (
          <ChatInput
            key={padding}
            aria-label={`Message ${padding}`}
            padding={padding}
          />
        ))}
      </>,
    );

    for (const padding of densityPaddings) {
      const composer = screen.getByLabelText(
        `Message ${padding}`,
      ).parentElement;
      expect(composer?.getAttribute("data-dn-padding")).toBe(padding);
    }
  });
});
