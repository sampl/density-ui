import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChatInput } from "../../index";

beforeAll(() => {
  const style = document.createElement("style");
  style.textContent = readFileSync(
    "src/react/components/ChatInput/ChatInput.css",
    "utf8",
  );
  document.head.append(style);
});

describe("ChatInput", () => {
  it.each([true, false])(
    "shows keyboard focus with border=%s",
    async (border) => {
      const user = userEvent.setup();
      const { container } = render(
        <ChatInput aria-label="Message" border={border} />,
      );

      await user.tab();

      expect(document.activeElement).toBe(screen.getByRole("textbox"));
      // jsdom caches ancestor :has styles across focus changes; match the live rules.
      const outlines = Array.from(document.styleSheets).flatMap((sheet) =>
        Array.from(sheet.cssRules).flatMap((rule) =>
          rule instanceof CSSStyleRule &&
          container.firstElementChild!.matches(rule.selectorText)
            ? [rule.style.getPropertyValue("outline")]
            : [],
        ),
      );
      expect(outlines).toContain("1px solid var(--dn-color-focus)");
    },
  );

  it("disables submission and the frame while keeping slot controls caller-owned", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    );
    render(
      <form onSubmit={onSubmit}>
        <ChatInput
          aria-label="Message"
          disabled
          childrenStart={<button type="button">Drafts</button>}
        />
      </form>,
    );

    const textarea = screen.getByRole("textbox") as HTMLTextAreaElement;
    const send = screen.getByRole("button", {
      name: "Send message",
    }) as HTMLButtonElement;
    expect(textarea.disabled).toBe(true);
    expect(send.disabled).toBe(true);
    expect(
      (screen.getByRole("button", { name: "Drafts" }) as HTMLButtonElement)
        .disabled,
    ).toBe(false);
    expect(getComputedStyle(textarea.parentElement!).opacity).toBe("0.7");
    await user.click(send);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits the associated form when the composer is outside it", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    );
    render(
      <>
        <form id="message-form" onSubmit={onSubmit} />
        <ChatInput aria-label="Message" form="message-form" />
      </>,
    );

    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  it("adds inset to the text area without moving the composer controls", () => {
    const { container } = render(<ChatInput aria-label="Message" />);

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.hasAttribute("data-dn-typable")).toBe(true);
    expect(composer.getAttribute("data-dn-padding")).toBeNull();
    expect(composer.getAttribute("data-dn-radius")).toBe("md");
    expect(composer.style.padding).toBe(
      "calc(var(--dn-size-current-height) * 0.25 * var(--dn-padding-factor))",
    );
    const textarea = screen.getByRole("textbox", { name: "Message" });
    expect(textarea.style.padding).toBe(
      "calc(var(--dn-size-current-height) * 0.125 * var(--dn-padding-factor))",
    );
    expect(textarea.style.boxSizing).toBe("border-box");
    expect(composer.style.gap).toBe("0");
    expect(
      screen.getByRole("button", { name: "Send message" }).parentElement?.style
        .gap,
    ).toBe("0.5rem");
  });

  it("passes appearance and emphasis to the composer wrapper", () => {
    const { container } = render(
      <ChatInput aria-label="Message" appearance="ghost" emphasis="primary" />,
    );

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.getAttribute("data-dn-emphasis")).toBe("primary");
    expect(composer.dataset.dnAppearance).toBe("ghost");
    expect(composer.hasAttribute("data-dn-typable")).toBe(true);
    expect(composer.getAttribute("data-dn-padding")).toBeNull();
  });

  it("retains input presentation and padding with secondary emphasis", () => {
    const { container } = render(
      <ChatInput aria-label="Message" emphasis="secondary" />,
    );

    const composer = container.firstElementChild as HTMLElement;
    expect(composer.getAttribute("data-dn-emphasis")).toBe("secondary");
    expect(composer.hasAttribute("data-dn-typable")).toBe(true);
    expect(composer.getAttribute("data-dn-padding")).toBeNull();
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
    expect(screen.getByRole("textbox", { name: "Message" }).style.padding).toBe(
      "0px",
    );
  });

  it("lets callers override the text area inset", () => {
    render(<ChatInput aria-label="Message" style={{ padding: 12 }} />);

    expect(screen.getByRole("textbox", { name: "Message" }).style.padding).toBe(
      "12px",
    );
  });

  it("passes submit appearance and emphasis to the send button", () => {
    render(
      <ChatInput
        aria-label="Message"
        appearance="outline"
        submitAppearance="ghost"
        submitEmphasis="secondary"
      />,
    );
    expect(
      screen.getByRole("button", { name: "Send message" }).dataset.dnAppearance,
    ).toBe("ghost");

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
});
