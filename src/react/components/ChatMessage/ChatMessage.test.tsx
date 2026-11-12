import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChatMessage } from "../../index";

describe("ChatMessage", () => {
  it("keeps primary message foreground context and preserves a custom class", () => {
    render(
      <div data-dn-emphasis="secondary">
        <ChatMessage author="agent" className="custom-message" time="Now">
          Message
        </ChatMessage>
      </div>,
    );
    const message = screen.getByText("Message").closest("article");
    expect(message?.classList.contains("custom-message")).toBe(true);
    expect(message?.classList.contains("dn-base-ui-chat-message")).toBe(true);
    const styles = readFileSync(
      "./src/react/components/ChatMessage/ChatMessage.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-chat-message\s*\{[^}]*--dn-color-text-current: var\(--dn-color-text\);[^}]*--dn-color-text-step-down: var\(--dn-color-text-secondary\);/s,
    );
  });

  it("uses contextual lower-contrast supporting text without a nested emphasis scope", () => {
    const styles = readFileSync(
      "./src/react/components/ChatMessage/ChatMessage.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-chat-message-footer\s*\{[^}]*color: var\(--dn-color-text-step-down\);/s,
    );
  });

  it.each(["sm", "md"] as const)(
    "applies the same default user padding at %s size",
    (size) => {
      render(
        <>
          <ChatMessage author="agent">Agent reply</ChatMessage>
          <ChatMessage author="user" size={size}>
            User reply
          </ChatMessage>
        </>,
      );

      const agentMessage = screen.getByText("Agent reply").closest("article");
      const userMessage = screen.getByText("User reply").closest("article");

      expect(agentMessage?.getAttribute("data-dn-author")).toBe("agent");
      expect(agentMessage?.hasAttribute("data-dn-size")).toBe(false);
      const agentBubble = agentMessage?.querySelector<HTMLElement>(
        ".dn-base-ui-chat-message-bubble",
      );
      const userBubble = userMessage?.querySelector<HTMLElement>(
        ".dn-base-ui-chat-message-bubble",
      );

      expect(agentBubble?.hasAttribute("data-dn-padding")).toBe(false);
      expect(agentBubble?.style.padding).toBe("");
      expect(userMessage?.getAttribute("data-dn-author")).toBe("user");
      expect(userMessage?.getAttribute("data-dn-size")).toBe(size);
      expect(userBubble?.getAttribute("data-dn-padding")).toBeNull();
      expect(userBubble?.style.padding).toBe(
        "calc(0.5rem * var(--dn-padding-factor)) calc(0.75rem * var(--dn-padding-factor))",
      );
      expect(userMessage?.style.marginLeft).toBe("auto");
    },
  );

  it.each([true, false])(
    "rounds only filled user bubbles when padding is %s",
    (padding) => {
      render(
        <>
          <ChatMessage author="agent" padding={padding}>
            Agent reply
          </ChatMessage>
          <ChatMessage author="user" padding={padding}>
            User reply
          </ChatMessage>
        </>,
      );

      const userBubble = screen
        .getByText("User reply")
        .closest(".dn-base-ui-chat-message-bubble");
      const agentBubble = screen
        .getByText("Agent reply")
        .closest(".dn-base-ui-chat-message-bubble");

      expect(userBubble?.getAttribute("data-dn-radius")).toBe("sm");
      expect(agentBubble?.hasAttribute("data-dn-radius")).toBe(false);
    },
  );

  it("uses current typography for message content without adding a size scope", () => {
    const chatMessageStyles = readFileSync(
      "./src/react/components/ChatMessage/ChatMessage.css",
      "utf8",
    );

    const { container } = render(
      <ChatMessage author="agent">Agent reply</ChatMessage>,
    );

    const message = screen.getByText("Agent reply").closest("article");
    const content = container.querySelector(".dn-base-ui-chat-message-content");

    expect(message?.hasAttribute("data-dn-size")).toBe(false);
    expect(content?.textContent).toBe("Agent reply");
    expect(chatMessageStyles).toMatch(
      /\.dn-base-ui-chat-message-content\s*\{[^}]*font-family: var\(--dn-font-family\);[^}]*font-size: var\(--dn-size-current-font\);[^}]*line-height: var\(--dn-size-current-line\);/s,
    );
  });

  it("uses inherited step-down typography for footer metadata", () => {
    const chatMessageStyles = readFileSync(
      "./src/react/components/ChatMessage/ChatMessage.css",
      "utf8",
    );

    expect(chatMessageStyles).toMatch(
      /\.dn-base-ui-chat-message-footer\s*\{[^}]*font-size: var\(--dn-size-step-down-font\);[^}]*line-height: var\(--dn-size-step-down-line\);/s,
    );
    expect(chatMessageStyles).not.toMatch(
      /\.dn-base-ui-chat-message-footer\s*\{[^}]*--dn-size-xs-(?:font|line)/s,
    );
  });

  it("animates only opted-in string content from agent messages", () => {
    const { container } = render(
      <>
        <ChatMessage animate author="agent">
          Agent reply, with another part
        </ChatMessage>
        <ChatMessage animate author="user">
          User reply, with another part
        </ChatMessage>
      </>,
    );

    const agentContent = container.querySelector(
      '[data-dn-author="agent"] .dn-base-ui-chat-message-content',
    );
    const userContent = container.querySelector(
      '[data-dn-author="user"] .dn-base-ui-chat-message-content',
    );

    expect(
      agentContent?.querySelectorAll(".dn-base-ui-text > span"),
    ).toHaveLength(2);
    expect(userContent?.querySelectorAll("span")).toHaveLength(0);
  });

  it("forwards animationKey only to agent string content", () => {
    const { container, rerender } = render(
      <ChatMessage animate animationKey={0} author="agent">
        Agent reply, with another part
      </ChatMessage>,
    );

    const initialTextPart = container.querySelector(".dn-base-ui-text > span");

    rerender(
      <ChatMessage animate animationKey={1} author="agent">
        Agent reply, with another part
      </ChatMessage>,
    );

    expect(container.querySelector(".dn-base-ui-text > span")).not.toBe(
      initialTextPart,
    );

    rerender(
      <ChatMessage animate animationKey={2} author="user">
        User reply, with another part
      </ChatMessage>,
    );

    expect(container.querySelectorAll("span")).toHaveLength(0);
  });

  it("uses explicit small size only as a presentation scope", () => {
    render(
      <ChatMessage author="user" size="sm">
        User reply
      </ChatMessage>,
    );

    const message = screen.getByText("User reply").closest("article");

    expect(message?.getAttribute("data-dn-size")).toBe("sm");
    expect(message?.style.maxWidth).toBe("34rem");
    expect(message?.style.fontSize).toBe("");
    expect(message?.style.lineHeight).toBe("");
  });

  it("supports boolean padding on user bubbles", () => {
    render(
      <>
        {[true, false].map((padding) => (
          <ChatMessage key={String(padding)} author="user" padding={padding}>
            {String(padding)} user reply
          </ChatMessage>
        ))}
      </>,
    );

    for (const padding of [true, false]) {
      const userBubble = screen
        .getByText(`${String(padding)} user reply`)
        .closest<HTMLElement>(".dn-base-ui-chat-message-bubble");
      expect(userBubble?.getAttribute("data-dn-padding")).toBe(
        padding ? null : "false",
      );
      expect(userBubble?.style.padding).toBe(
        padding
          ? "calc(0.5rem * var(--dn-padding-factor)) calc(0.75rem * var(--dn-padding-factor))"
          : "0px",
      );
    }
  });

  it("renders optional time and actions underneath message content", () => {
    render(
      <ChatMessage
        actions={<button type="button">Copy</button>}
        author="agent"
        time="Just now"
      >
        Agent reply
      </ChatMessage>,
    );

    const message = screen.getByText("Agent reply").closest("article");
    const footer = screen.getByText("Just now").closest("footer");

    if (message == null || footer == null) {
      throw new Error("Expected the message footer to render");
    }

    expect(footer.className).toBe("dn-base-ui-chat-message-footer");
    expect(message.hasAttribute("data-dn-reveal")).toBe(true);
    expect(footer.getAttribute("data-dn-reveal-target")).toBe("hover");
    expect(footer.getAttribute("data-dn-reveal-layout")).toBe("reserve");
    expect(footer.textContent).toContain("Copy");
    expect(
      message.compareDocumentPosition(footer) &
        Node.DOCUMENT_POSITION_CONTAINED_BY,
    ).toBeTruthy();
  });

  it("keeps footer actions in the tab order without a separate message stop", async () => {
    const user = userEvent.setup();
    render(
      <ChatMessage actions={<button type="button">Copy</button>} author="agent">
        Agent reply
      </ChatMessage>,
    );

    await user.tab();

    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Copy" }),
    );
  });

  it("marks user footers for right-aligned metadata and actions", () => {
    render(
      <ChatMessage
        actions={<button type="button">Edit</button>}
        author="user"
        time="Just now"
      >
        User reply
      </ChatMessage>,
    );

    const message = screen.getByText("User reply").closest("article");
    const footer = screen.getByText("Just now").closest("footer");

    expect(message?.getAttribute("data-dn-author")).toBe("user");
    expect(footer?.textContent).toContain("Edit");
    expect(
      message
        ?.querySelector(".dn-base-ui-chat-message-bubble")
        ?.contains(footer ?? null),
    ).toBe(false);
  });
});
