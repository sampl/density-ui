// @vitest-environment jsdom
import "../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import AiChatAppExample from "./AiChatAppExample";

// jsdom lacks the Web Animations API that ScrollArea checks after scrolling.
if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

test("composer starts locally and orders attachment before environment, branch, and model", () => {
  render(<AiChatAppExample />);
  const composer = screen
    .getByRole("textbox", { name: "Message" })
    .closest("form");
  if (!composer) throw new Error("Expected the message composer");

  const attachment = within(composer).getByRole("button", {
    name: "Add attachment",
  });
  const environment = within(composer).getByRole("combobox", {
    name: "Environment",
  });
  const branch = within(composer).getByRole("combobox", { name: "Branch" });
  const model = within(composer).getByRole("combobox", { name: "Model" });

  expect(environment.textContent).toContain("Local");
  expect(model.textContent).toContain("Claude Sonnet 5.5");
  expect(environment.querySelector(".lucide-laptop")).toBeTruthy();
  expect(
    attachment.compareDocumentPosition(environment) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    environment.compareDocumentPosition(branch) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  expect(
    branch.compareDocumentPosition(model) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
  for (const picker of [environment, branch, model]) {
    expect(picker.getAttribute("data-dn-emphasis")).toBe("ghost-tertiary");
  }
});

test("environment selection updates the composer label and icon", async () => {
  const user = userEvent.setup();
  render(<AiChatAppExample />);
  const environment = screen.getByRole("combobox", { name: "Environment" });

  await user.click(environment);
  await user.click(await screen.findByRole("option", { name: "Cloud" }));

  expect(environment.textContent).toContain("Cloud");
  expect(environment.querySelector(".lucide-cloud")).toBeTruthy();
  expect(environment.querySelector(".lucide-laptop")).toBeNull();

  await user.click(environment);
  await user.click(await screen.findByRole("option", { name: "Local" }));

  expect(environment.textContent).toContain("Local");
  expect(environment.querySelector(".lucide-laptop")).toBeTruthy();
  expect(environment.querySelector(".lucide-cloud")).toBeNull();
});
