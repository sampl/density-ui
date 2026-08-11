import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { densityPaddings } from "density-css/contract";
import { ChatInput } from "./index";

describe("ChatInput", () => {
  it("uses md token padding by default", () => {
    const { container } = render(<ChatInput aria-label="Message" />);

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.getAttribute("data-dn-padding")).toBe("md");
    expect(composer.style.padding).toBe("var(--dn-size-control-pad)");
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
