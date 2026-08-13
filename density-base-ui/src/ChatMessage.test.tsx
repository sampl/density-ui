import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { densityPaddings } from "density-css/contract";
import { ChatMessage } from "./index";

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
    expect(agentMessage?.getAttribute("data-dn-padding")).toBeNull();
    expect(agentMessage?.style.padding).toBe("");
    expect(userMessage?.getAttribute("data-dn-author")).toBe("user");
    expect(userMessage?.getAttribute("data-dn-size")).toBe("sm");
    expect(userMessage?.getAttribute("data-dn-padding")).toBe("md");
    expect(userMessage?.style.padding).toBe("var(--dn-size-control-pad)");
    expect(userMessage?.style.marginLeft).toBe("auto");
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
      const userMessage = screen
        .getByText(`${padding} user reply`)
        .closest("article");
      expect(userMessage?.getAttribute("data-dn-padding")).toBe(padding);
      expect(userMessage?.style.padding).toBe("var(--dn-size-control-pad)");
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
  });
});
