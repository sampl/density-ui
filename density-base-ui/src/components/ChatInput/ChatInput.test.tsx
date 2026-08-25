import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { densityPaddings } from "density-css/contract";
import { ChatInput } from "../../index";

describe("ChatInput", () => {
  it("uses md token padding by default", () => {
    const { container } = render(<ChatInput aria-label="Message" />);

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.hasAttribute("data-dn-typable")).toBe(true);
    expect(composer.getAttribute("data-dn-padding")).toBe("md");
    expect(composer.getAttribute("data-dn-radius")).toBe("sm");
    expect(composer.style.padding).toBe("var(--dn-size-padding)");
    expect(composer.style.gap).toBe("0");
    expect(
      screen.getByRole("button", { name: "Send message" }).parentElement?.style
        .gap,
    ).toBe("0.5rem");
  });

  it("passes emphasis to the composer wrapper", () => {
    const { container } = render(
      <ChatInput aria-label="Message" emphasis="ghost-primary" />,
    );

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.getAttribute("data-dn-emphasis")).toBe("ghost-primary");
    expect(composer.hasAttribute("data-dn-typable")).toBe(true);
    expect(composer.getAttribute("data-dn-padding")).toBe("md");
  });

  it("retains input presentation and padding with secondary emphasis", () => {
    const { container } = render(
      <ChatInput aria-label="Message" emphasis="secondary" />,
    );

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(composer.hasAttribute("data-dn-typable")).toBe(true);
    expect(composer.getAttribute("data-dn-padding")).toBe("md");
  });

  it("can render without a Density input wrapper", () => {
    const { container } = render(
      <ChatInput aria-label="Message" border={false} />,
    );

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.getAttribute("data-dn-typable")).toBeNull();
    expect(composer.getAttribute("data-dn-padding")).toBeNull();
    expect(composer.getAttribute("data-dn-radius")).toBeNull();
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

  it("matches the submit button size to an explicit input size", () => {
    render(<ChatInput aria-label="Message" size="sm" />);

    expect(
      screen
        .getByRole("button", { name: "Send message" })
        .getAttribute("data-dn-size"),
    ).toBe("sm");
  });

  it("uses the composer emphasis for the submit button by default", () => {
    render(<ChatInput aria-label="Message" emphasis="secondary" />);

    expect(
      screen
        .getByRole("button", { name: "Send message" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("secondary");
  });

  it("places control slots around legacy options before the submit button", () => {
    render(
      <ChatInput
        aria-label="Message"
        childrenEnd={<span>End control</span>}
        childrenStart={<span>Start control</span>}
        optionsContent={<span>Legacy option</span>}
      />,
    );

    const controls = screen.getByRole("button", {
      name: "Send message",
    }).parentElement;
    expect(controls?.textContent).toBe("Start controlLegacy optionEnd control");
    expect((controls?.firstElementChild as HTMLElement).style.flex).toBe(
      "0 1 auto",
    );
    expect((controls?.children[2] as HTMLElement).style.marginLeft).toBe(
      "auto",
    );
  });

  it("keeps optionsContent available for existing composers", () => {
    render(
      <ChatInput
        aria-label="Message"
        optionsContent={<button type="button">Draft</button>}
      />,
    );

    expect(screen.getByRole("button", { name: "Draft" })).not.toBeNull();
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
