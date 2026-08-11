import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ChatMessage } from "./index";

describe("ChatMessage", () => {
  it("keeps author and size attributes while using token padding for user bubbles", () => {
    render(
      <>
        <ChatMessage author="agent">Agent reply</ChatMessage>
        <ChatMessage author="user" size="sm">
          User reply
        </ChatMessage>
      </>,
    );

    const agentMessage = screen.getByText("Agent reply");
    const userMessage = screen.getByText("User reply");

    expect(agentMessage.getAttribute("data-dn-author")).toBe("agent");
    expect(agentMessage.getAttribute("data-dn-size")).toBe("md");
    expect(agentMessage.style.padding).toBe("");
    expect(userMessage.getAttribute("data-dn-author")).toBe("user");
    expect(userMessage.getAttribute("data-dn-size")).toBe("sm");
    expect(userMessage.style.padding).toContain("--dn-size-control-gap");
    expect(userMessage.style.marginLeft).toBe("auto");
  });
});
