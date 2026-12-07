// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import AiChatAppExample from "./AiChatAppExample";
import { readFileSync } from "node:fs";

// jsdom lacks the Web Animations API that ScrollArea checks after scrolling.
if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => [];
}

const paneStorageKey = "density-ui:example-pane-sizes:v1:ai-chat-app";
afterEach(() => localStorage.removeItem(paneStorageKey));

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
  expect(header.queryByRole("separator")).toBeNull();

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

test("the fading conversation history ends before the normal-flow composer", () => {
  render(<AiChatAppExample />);

  const history = screen.getByRole("region", { name: "Conversation history" });
  const composer = screen
    .getByRole("textbox", { name: "Message" })
    .closest("form")!;
  const body = history.parentElement!;
  const composerContainer = composer.parentElement!;

  const header = screen.getByLabelText("Chat header");
  const transcriptContainer = history.querySelector(
    ".dn-base-ui-scroll-area-content",
  )!.firstElementChild!;
  for (const wrapper of [
    body.parentElement!,
    body,
    header.parentElement!,
    transcriptContainer,
    composerContainer,
  ]) {
    expect(wrapper.getAttribute("data-dn-gap")).toBe("none");
  }
  expect(body.getAttribute("data-dn-layout")).toBe("grid");
  expect(body.style.getPropertyValue("--dn-view-grid-rows")).toBe(
    "minmax(0, 1fr) auto",
  );
  expect(history.nextElementSibling).toBe(composerContainer);
  expect(composerContainer.parentElement).toBe(body);
  expect(history.contains(composer)).toBe(false);
  expect(composer.closest(".dn-base-ui-fade")).toBeNull();
  const fades = history.querySelectorAll(".dn-base-ui-scroll-area-fade");
  expect(
    [...fades].map((fade) => fade.getAttribute("data-dn-fade-direction")),
  ).toEqual(["fade-out-top", "fade-out-bottom"]);
  for (const fade of fades) {
    expect(
      (fade as HTMLElement).style.getPropertyValue("--dn-fade-color"),
    ).toBe("var(--dn-color-depth-0)");
  }
});

test("the conversation keeps its return-to-bottom action above the composer", async () => {
  const user = userEvent.setup();
  render(<AiChatAppExample />);
  const history = screen.getByRole("region", { name: "Conversation history" });
  const viewport = history.querySelector<HTMLElement>(
    ".dn-base-ui-scroll-area-viewport",
  )!;
  Object.defineProperties(viewport, {
    scrollHeight: { configurable: true, value: 1000 },
    clientHeight: { configurable: true, value: 300 },
    scrollTop: { configurable: true, writable: true, value: 0 },
  });

  await waitFor(() => expect(viewport.scrollTop).toBe(1000));
  viewport.scrollTop = 300;
  fireEvent.scroll(viewport);
  const returnAction = await within(history).findByRole("button", {
    name: "Return to bottom",
  });
  await user.click(returnAction);

  expect(viewport.scrollTop).toBe(1000);
  expect(
    within(history).queryByRole("button", { name: "Return to bottom" }),
  ).toBeNull();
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
  const microphone = within(composer).getByRole("button", {
    name: "Start voice input",
  });
  expect(
    meter.compareDocumentPosition(microphone) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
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
  expect(tabs.hasAttribute("data-dn-tabs-equal-width")).toBe(false);
  for (const tab of within(tabs).getAllByRole("tab")) {
    expect(tab.getAttribute("data-dn-padding")).toBe("md");
  }
  expect(
    within(tabs).getByRole("tab", { name: "Launch plan", selected: true }),
  ).toBeTruthy();
  expect(preview.getByRole("button", { name: "New tab" })).toBeTruthy();
  expect(preview.queryByRole("button", { name: "Edit" })).toBeNull();
  expect(
    within(tabs)
      .getAllByRole("tab")
      .map((tab) => tab.textContent),
  ).toEqual(["Launch plan", "Notes", "Files"]);
  expect(within(tabs).getAllByRole("tab", { selected: true })).toHaveLength(1);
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

test("the notebook offers seven stacked view actions in place of handoff prose", () => {
  render(<AiChatAppExample />);
  const notebook = within(
    screen.getByRole("complementary", { name: "Notebook preview" }),
  );
  expect(notebook.queryByText("Private alpha handoff")).toBeNull();
  const views = notebook.getByRole("list", { name: "Add view" });
  expect(
    within(views)
      .getAllByRole("button")
      .map((button) => button.textContent),
  ).toEqual([
    "Browser tab",
    "Terminal",
    "Side chat",
    "Page",
    "Artifact",
    "Files",
    "Slides",
  ]);
  expect(views.getAttribute("data-dn-orientation")).not.toBe("horizontal");
});

test("the default chat and notebook share space while resized notebook widths restore", () => {
  const { unmount } = render(<AiChatAppExample />);
  const workspace = screen.getByLabelText("AI chat example");
  expect(
    workspace.style.gridTemplateColumns.match(/minmax\(20rem, 1fr\)/g),
  ).toHaveLength(2);
  const rail = screen.getByRole("separator", {
    name: "Resize notebook preview",
  });
  Object.defineProperty(rail.previousElementSibling, "offsetWidth", {
    value: 450,
  });
  Object.defineProperty(rail.nextElementSibling, "offsetWidth", { value: 450 });
  fireEvent.keyDown(rail, { key: "ArrowLeft" });
  expect(JSON.parse(localStorage.getItem(paneStorageKey)!).notebook).toBe(466);
  unmount();
  render(<AiChatAppExample />);
  expect(
    screen.getByLabelText("AI chat example").style.gridTemplateColumns,
  ).toContain("466px");
});

test("add-view options use raised rounded Views and a centered bounded stack", () => {
  const style = document.createElement("style");
  style.textContent = readFileSync(
    "src/apps/ai-chat-app/ai-chat-app.css",
    "utf8",
  );
  document.head.append(style);
  try {
    render(<AiChatAppExample />);
    const stack = screen.getByRole("list", { name: "Add view" });
    expect(getComputedStyle(stack).maxWidth).toBe("24rem");
    expect(getComputedStyle(stack).marginBlock).toBe("auto");
    expect(stack.parentElement?.getAttribute("data-dn-align")).toBe("center");
    const cards = within(stack).getAllByRole("listitem");
    expect(cards).toHaveLength(7);
    for (const card of cards) {
      expect(card.getAttribute("data-dn-layout")).toBe("flex");
      expect(card.getAttribute("data-dn-depth")).toBe("1");
      expect(card.getAttribute("data-dn-radius")).toBe("md");
      const button = within(card).getByRole("button");
      expect(
        button
          .querySelector("svg")
          ?.closest("[data-dn-emphasis]")
          ?.getAttribute("data-dn-emphasis"),
      ).toBe("secondary");
    }
  } finally {
    style.remove();
  }
});
