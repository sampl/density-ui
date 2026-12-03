// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import AiChatAppExample from "./AiChatAppExample";

// jsdom lacks the Web Animations API that ScrollArea checks after scrolling.
if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

test("sidebar actions and settings stay outside the scrolling chat groups", () => {
  render(<AiChatAppExample />);
  const navigation = screen.getByLabelText("Chat navigation");
  const sidebar = within(navigation);
  const scrollViewport = ".dn-base-ui-scroll-area-viewport";
  const header = within(
    sidebar.getByRole("group", { name: "Chat sidebar header" }),
  );
  expect(sidebar.queryByRole("textbox", { name: "Search chats" })).toBeNull();
  const newChat = header.getByRole("button", { name: "New chat" });
  expect(newChat.closest(scrollViewport)).toBeNull();
  expect(navigation.getAttribute("data-dn-gap")).toBe("none");
  expect(
    header.getByRole("separator").getAttribute("data-dn-separator-gap"),
  ).toBe("none");

  const work = sidebar.getByRole("button", { name: "Work" });
  const personal = sidebar.getByRole("button", { name: "Personal" });
  const body = work.closest(scrollViewport);
  expect(body).toBeTruthy();
  expect(personal.closest(scrollViewport)).toBe(body);
  expect(within(body as HTMLElement).getAllByRole("button")).toHaveLength(19);

  const footer = within(
    sidebar.getByRole("group", { name: "Chat sidebar footer" }),
  );
  const settings = footer.getByRole("button", { name: "Karl Lagerfeld" });
  expect(settings.closest(scrollViewport)).toBeNull();
  expect(settings.querySelector(".lucide-settings")).toBeTruthy();
  expect(sidebar.queryByText("Pro workspace")).toBeNull();
});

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
    expect(picker.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(picker.getAttribute("data-dn-appearance")).toBe("ghost");
  }
});

test("the central conversation shows 24 messages in its scroll area", () => {
  render(<AiChatAppExample />);

  const firstMessage = screen.getByText(
    "Draft a concise launch checklist for the private alpha.",
  );
  const transcript = firstMessage.closest<HTMLElement>(
    ".dn-base-ui-scroll-area-viewport",
  );
  expect(transcript).toBeTruthy();
  expect(within(transcript!).getAllByRole("article")).toHaveLength(24);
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

test("composer text and selections stay editable independently", async () => {
  const user = userEvent.setup();
  render(<AiChatAppExample />);
  const message = screen.getByRole("textbox", { name: "Message" });
  const branch = screen.getByRole("combobox", { name: "Branch" });
  const model = screen.getByRole("combobox", { name: "Model" });

  await user.clear(message);
  await user.type(message, "Draft a checklist");
  await user.click(branch);
  await user.click(await screen.findByRole("option", { name: "docs-refresh" }));
  await user.click(model);
  await user.click(
    await screen.findByRole("option", { name: "Claude Opus 5.5" }),
  );

  expect((message as HTMLTextAreaElement).value).toBe("Draft a checklist");
  expect(branch.textContent).toContain("docs-refresh");
  expect(model.textContent).toContain("Claude Opus 5.5");
});

test("shows context window usage on hover beside the send action", async () => {
  const user = userEvent.setup();
  render(<AiChatAppExample />);

  const meter = screen.getByRole("meter", { name: "Context window usage" });
  const composer = meter.closest("form")!;
  const send = within(composer).getByRole("button", { name: "Send message" });
  expect(meter.getAttribute("aria-valuenow")).toBe("68");
  expect(meter.getAttribute("aria-valuetext")).toBe("68%");
  expect(
    meter.closest('[data-dn-size="2xs"][data-dn-emphasis="tertiary"]'),
  ).toBeTruthy();
  expect(
    meter.compareDocumentPosition(send) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();

  await user.hover(meter);
  expect(await screen.findByText("68% of context window used")).toBeTruthy();
});

test("the chat header shares the conversation and the preview shows a document tab", () => {
  render(<AiChatAppExample />);
  const tools = within(screen.getByLabelText("Chat tools"));
  const search = tools.getByRole("button", { name: "Search" });
  const notebook = tools.getByRole("button", { name: "Toggle notebook" });
  const share = tools.getByRole("button", { name: "Share" });
  expect(tools.getAllByRole("button")).toEqual([search, notebook, share]);
  expect(
    screen.getByRole("button", { name: "Launch plan options" }),
  ).toBeTruthy();
  expect(share.textContent).toBe("");
  expect(share.getAttribute("data-dn-emphasis")).toBe(
    search.getAttribute("data-dn-emphasis"),
  );

  const preview = within(
    screen.getByRole("complementary", { name: "Notebook preview" }),
  );
  const tabs = preview.getByRole("tablist", { name: "Document tabs" });
  expect(tabs.getAttribute("data-dn-tabs-style")).toBe("button");
  expect(
    within(tabs).getByRole("tab", { name: "Launch plan", selected: true }),
  ).toBeTruthy();
  expect(preview.getByRole("button", { name: "New tab" })).toBeTruthy();
  expect(preview.queryByRole("button", { name: "Edit" })).toBeNull();
  expect(preview.getByRole("article")).toBeTruthy();
});

test("the notebook tab strip meets the document without a border or gap", () => {
  render(<AiChatAppExample />);
  const strip = screen
    .getByRole("tablist", { name: "Document tabs" })
    .closest(".document-tab-strip");
  expect(strip?.getAttribute("data-dn-border")).toBe("none");
  expect(strip?.getAttribute("data-dn-depth")).toBe("0");
  expect(strip?.parentElement?.getAttribute("data-dn-gap")).toBe("none");
  expect(strip?.nextElementSibling?.getAttribute("data-dn-depth")).toBe("0");
});
