import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { densityPaddings } from "density-css/contract";
import { ChatMessage } from "../../index";

describe("ChatMessage", () => {
  it("applies default token padding only to user bubbles", () => {
    render(
      <>
        <ChatMessage author="agent">Agent reply</ChatMessage>
        <ChatMessage author="user" size="sm">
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
    expect(userMessage?.getAttribute("data-dn-size")).toBe("sm");
    expect(userBubble?.getAttribute("data-dn-padding")).toBe("md");
    expect(userBubble?.style.padding).toBe("var(--dn-size-padding)");
    expect(userMessage?.style.marginLeft).toBe("auto");
  });

  it("uses current typography for message content without adding a size scope", () => {
    const chatMessageStyles = readFileSync(
      "./src/components/ChatMessage/ChatMessage.css",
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
      "./src/components/ChatMessage/ChatMessage.css",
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

    expect(agentContent?.querySelectorAll("span")).toHaveLength(2);
    expect(userContent?.querySelectorAll("span")).toHaveLength(0);
  });

  it("forwards animationKey only to agent string content", () => {
    const { container, rerender } = render(
      <ChatMessage animate animationKey={0} author="agent">
        Agent reply, with another part
      </ChatMessage>,
    );

    const initialTextPart = container.querySelector("span");

    rerender(
      <ChatMessage animate animationKey={1} author="agent">
        Agent reply, with another part
      </ChatMessage>,
    );

    expect(container.querySelector("span")).not.toBe(initialTextPart);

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

  it("supports every explicit padding value on user bubbles", () => {
    render(
      <>
        {densityPaddings.map((padding) => (
          <ChatMessage key={padding} author="user" padding={padding}>
            {padding} user reply
          </ChatMessage>
        ))}
      </>,
    );

    for (const padding of densityPaddings) {
      const userBubble = screen
        .getByText(`${padding} user reply`)
        .closest<HTMLElement>(".dn-base-ui-chat-message-bubble");
      expect(userBubble?.getAttribute("data-dn-padding")).toBe(padding);
      expect(userBubble?.style.padding).toBe("var(--dn-size-padding)");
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
    expect(footer.textContent).toContain("Copy");
    expect(
      message.compareDocumentPosition(footer) &
        Node.DOCUMENT_POSITION_CONTAINED_BY,
    ).toBeTruthy();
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
