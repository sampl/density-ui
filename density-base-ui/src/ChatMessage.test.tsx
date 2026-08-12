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

    const agentMessage = screen.getByText("Agent reply");
    const userMessage = screen.getByText("User reply");

    expect(agentMessage.getAttribute("data-dn-author")).toBe("agent");
    expect(agentMessage.hasAttribute("data-dn-size")).toBe(false);
    expect(agentMessage.getAttribute("data-dn-padding")).toBeNull();
    expect(agentMessage.style.padding).toBe("");
    expect(userMessage.getAttribute("data-dn-author")).toBe("user");
    expect(userMessage.getAttribute("data-dn-size")).toBe("sm");
    expect(userMessage.getAttribute("data-dn-padding")).toBe("md");
    expect(userMessage.style.padding).toBe("var(--dn-size-control-pad)");
    expect(userMessage.style.marginLeft).toBe("auto");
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
      const userMessage = screen.getByText(`${padding} user reply`);
      expect(userMessage.getAttribute("data-dn-padding")).toBe(padding);
      expect(userMessage.style.padding).toBe("var(--dn-size-control-pad)");
    }
  });
});
