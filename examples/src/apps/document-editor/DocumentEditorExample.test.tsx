// @vitest-environment jsdom
import "../../../../src/react/test/setup";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import DocumentEditorExample from "./DocumentEditorExample";

test("format toggles update independently without changing the document", async () => {
  const user = userEvent.setup();
  render(<DocumentEditorExample />);
  const formatting = within(
    screen.getByRole("group", { name: "Text formatting" }),
  );
  const bold = formatting.getByRole("button", { name: "Bold" });
  const italic = formatting.getByRole("button", { name: "Italic" });
  const underline = formatting.getByRole("button", { name: "Underline" });
  expect(bold.getAttribute("aria-pressed")).toBe("true");
  expect(italic.getAttribute("aria-pressed")).toBe("false");
  await user.click(italic);
  await user.click(underline);
  await user.click(bold);
  expect(bold.getAttribute("aria-pressed")).toBe("false");
  expect(italic.getAttribute("aria-pressed")).toBe("true");
  expect(underline.getAttribute("aria-pressed")).toBe("true");
  expect(
    screen.getByRole("heading", { name: "A calmer workspace", level: 1 }),
  ).toBeTruthy();
});

test("alignment toggles keep exactly one selected value", async () => {
  const user = userEvent.setup();
  render(<DocumentEditorExample />);
  const alignment = within(
    screen.getByRole("group", { name: "Paragraph alignment" }),
  );
  const left = alignment.getByRole("button", { name: "Align left" });
  const center = alignment.getByRole("button", { name: "Align center" });
  const right = alignment.getByRole("button", { name: "Align right" });
  expect(left.getAttribute("aria-pressed")).toBe("true");
  await user.click(center);
  expect(left.getAttribute("aria-pressed")).toBe("false");
  expect(center.getAttribute("aria-pressed")).toBe("true");
  await user.click(right);
  await user.click(right);
  expect(left.getAttribute("aria-pressed")).toBe("false");
  expect(center.getAttribute("aria-pressed")).toBe("false");
  expect(right.getAttribute("aria-pressed")).toBe("true");
});

test("the document editor presents a compact editing toolbar above a sample document", () => {
  render(<DocumentEditorExample />);

  expect(
    screen.queryByRole("navigation", { name: "Document menu" }),
  ).toBeNull();
  const toolbar = within(
    screen.getByRole("group", { name: "Document editing toolbar" }),
  );
  const formattingTools = toolbar.getByRole("region", {
    name: "Formatting tools",
  });
  expect(
    within(formattingTools).getByRole("button", { name: "Undo" }),
  ).toBeTruthy();
  expect(
    within(formattingTools).getByRole("button", {
      name: "Show paragraph marks",
    }),
  ).toBeTruthy();
  expect(
    within(formattingTools).queryByRole("combobox", { name: "Document mode" }),
  ).toBeNull();
  expect(screen.getByRole("button", { name: "Share" })).toBeTruthy();
  expect(
    toolbar.getByRole("button", { name: "Print" }).previousElementSibling,
  ).toBe(toolbar.getByRole("button", { name: "Show paragraph marks" }));
  for (const name of ["Paragraph style", "Font family", "Font size"]) {
    expect(toolbar.getByRole("combobox", { name })).toBeTruthy();
  }
  for (const name of [
    "Undo",
    "Redo",
    "Print",
    "Clear formatting",
    "Cut",
    "Copy",
    "Paste",
    "Insert image",
    "Insert table",
    "Insert link",
    "Bold",
    "Italic",
    "Underline",
    "Align left",
    "Align center",
    "Align right",
    "Bulleted list",
    "Numbered list",
  ]) {
    expect(toolbar.getByRole("button", { name })).toBeTruthy();
  }
  const toolButtons = within(formattingTools).getAllByRole("button");
  for (const [before, after] of [
    ["Numbered list", "Undo"],
    ["Undo", "Redo"],
    ["Redo", "Insert image"],
  ]) {
    expect(
      toolButtons.indexOf(toolbar.getByRole("button", { name: before })),
    ).toBeLessThan(
      toolButtons.indexOf(toolbar.getByRole("button", { name: after })),
    );
  }
  expect(
    toolButtons.indexOf(toolbar.getByRole("button", { name: "Print" })),
  ).toBeLessThan(
    toolButtons.indexOf(
      toolbar.getByRole("button", { name: "Clear formatting" }),
    ),
  );
  expect(
    toolButtons.indexOf(toolbar.getByRole("button", { name: "Underline" })),
  ).toBeLessThan(
    toolButtons.indexOf(toolbar.getByRole("button", { name: "Cut" })),
  );
  expect(
    toolButtons.indexOf(toolbar.getByRole("button", { name: "Insert table" })),
  ).toBeLessThan(
    toolButtons.indexOf(
      toolbar.getByRole("button", { name: "Highlight color" }),
    ),
  );
  expect(toolbar.queryByRole("combobox", { name: "Text color" })).toBeNull();
  expect(
    toolButtons.indexOf(
      toolbar.getByRole("button", { name: "Highlight color" }),
    ),
  ).toBeLessThan(
    toolButtons.indexOf(toolbar.getByRole("button", { name: "Insert link" })),
  );
  const document = within(
    screen.getByRole("article", { name: "Client proposal - Feb 2027 FINAL" }),
  );
  expect(
    document.getByRole("heading", { name: "A calmer workspace", level: 1 }),
  ).toBeTruthy();
  expect(
    document.getByRole("heading", { name: "What we will deliver" }),
  ).toBeTruthy();
  for (const name of [
    "Research approach",
    "Working agreements",
    "Risks and constraints",
    "Open questions",
  ]) {
    expect(document.getByRole("heading", { name })).toBeTruthy();
  }
  expect(
    document.queryByRole("table", { name: "Project milestones" }),
  ).toBeNull();
  expect(document.queryByRole("heading", { name: "Milestones" })).toBeNull();
  expect(document.getAllByRole("listitem")).toHaveLength(3);
  expect(document.queryByText("NORTHSTAR")).toBeNull();
  expect(screen.queryByRole("textbox")).toBeNull();
});

test("the editor omits ribbon navigation and category captions", () => {
  render(<DocumentEditorExample />);

  expect(screen.queryByRole("tablist")).toBeNull();
  expect(screen.queryByRole("tabpanel")).toBeNull();
  for (const caption of [
    "Clipboard",
    "Font",
    "Paragraph",
    "Styles",
    "Page setup",
    "Proofing",
    "Collaboration",
  ]) {
    expect(screen.queryByText(caption, { exact: true })).toBeNull();
  }
  expect(screen.queryByRole("button", { name: "Margins" })).toBeNull();
  expect(screen.queryByRole("button", { name: "Track changes" })).toBeNull();
  expect(screen.queryByText("Northstar / Product / Planning")).toBeNull();
  expect(screen.queryByText(/Document preview/)).toBeNull();
});

test("the canvas has horizontal and vertical document rulers", () => {
  render(<DocumentEditorExample />);

  const horizontal = screen.getByRole("group", {
    name: "Horizontal canvas ruler",
  });
  const vertical = screen.getByRole("group", {
    name: "Vertical canvas ruler",
  });
  expect(horizontal.getAttribute("data-orientation")).toBe("horizontal");
  expect(vertical.getAttribute("data-orientation")).toBe("vertical");
  expect(horizontal.closest('[aria-label="Document canvas"]')).toBeTruthy();
  expect(vertical.closest('[aria-label="Document canvas"]')).toBeTruthy();
});

test("Mac chrome stays outside the shared document and annotation scroller", async () => {
  const user = userEvent.setup();
  render(<DocumentEditorExample />);

  const app = screen.getByLabelText("Document editor example");
  expect(app.getAttribute("data-dn-window-os-controls")).toBe("mac");
  const windowBar = screen
    .getByText("Client proposal - Feb 2027 FINAL")
    .closest(".dn-base-ui-window-header") as HTMLElement;
  expect(windowBar).toBeTruthy();
  const filename = within(windowBar).getByRole("button", {
    name: "Client proposal - Feb 2027 FINAL",
  });
  expect(filename.getAttribute("aria-haspopup")).toBeNull();
  await user.click(filename);
  expect(screen.queryByRole("menu")).toBeNull();
  expect(screen.queryByRole("listbox")).toBeNull();
  const controls = within(
    screen.getByRole("group", { name: "Window controls" }),
  );
  for (const name of ["Minimize", "Zoom", "Close"]) {
    expect(controls.getByRole("button", { name })).toBeTruthy();
  }
  expect(app.querySelector(".dn-base-ui-window-controls-mac")).toBeTruthy();
  const scroller = screen.getByRole("region", { name: "Document scroll area" });
  expect(scroller.getAttribute("data-dn-depth")).toBe("-2");
  expect(
    scroller.querySelectorAll(".dn-base-ui-view-scroll-area"),
  ).toHaveLength(1);
  expect(
    within(scroller).getByRole("article", {
      name: "Client proposal - Feb 2027 FINAL",
    }),
  ).toBeTruthy();
  expect(scroller.getAttribute("data-dn-view-height")).toBeNull();
  expect(scroller.contains(windowBar)).toBe(false);
  const comments = screen.getByRole("complementary", {
    name: "Document annotations",
  });
  for (const [name, timestamp] of [
    ["Jordan Lee", "9:42 am"],
    ["Mira Chen", "Just now"],
    ["Alex Park", "Yesterday"],
  ]) {
    expect(within(comments).getByText(name).nextElementSibling).toBe(
      within(comments).getByText(timestamp),
    );
  }
  expect(
    within(comments).queryByRole("heading", { name: "Comments" }),
  ).toBeNull();
  expect(
    within(comments).getByText(
      "Could we include the support team in the first round of interviews?",
    ),
  ).toBeTruthy();
  expect(scroller.contains(comments)).toBe(true);
  expect(comments.querySelector(".dn-base-ui-scroll-area-viewport")).toBeNull();
  expect(within(comments).getByText("“A calmer workspace”")).toBeTruthy();
  expect(
    within(comments).getByText("“How we will know it helps”"),
  ).toBeTruthy();
  const reply = within(comments).getByRole("group", {
    name: "Reply from Mira Chen",
  });
  expect(within(reply).getByText("Mira Chen")).toBeTruthy();
  expect(
    within(reply).getByText(
      "Yes. I have added two support sessions to the research plan.",
    ),
  ).toBeTruthy();
  expect(within(reply).queryByText("Jordan Lee")).toBeNull();
  expect(screen.getByRole("button", { name: /^Comments$/ })).toBeTruthy();
});

test("paragraph styles keep the selected label without changing the document", async () => {
  const user = userEvent.setup();
  render(<DocumentEditorExample />);
  const style = screen.getByRole("combobox", { name: "Paragraph style" });
  expect(within(style).getByText("Normal")).toBeTruthy();
  await user.click(style);
  for (const name of [
    "Normal",
    "Heading 1",
    "Heading 2",
    "Heading 3",
    "Quote",
    "Small text",
  ]) {
    expect(await screen.findByRole("option", { name })).toBeTruthy();
  }
  await user.click(screen.getByRole("option", { name: "Heading 2" }));
  expect(within(style).getByText("Heading 2")).toBeTruthy();
  expect(
    screen.getByRole("heading", { name: "A calmer workspace", level: 1 }),
  ).toBeTruthy();
});

test("font size offers standard values and keeps the selected label", async () => {
  const user = userEvent.setup();
  render(<DocumentEditorExample />);
  const size = screen.getByRole("combobox", { name: "Font size" });
  expect(within(size).getByText("11")).toBeTruthy();
  await user.click(size);
  expect(
    screen.getAllByRole("option").map((option) => option.textContent),
  ).toEqual([
    "8",
    "9",
    "10",
    "11",
    "12",
    "14",
    "16",
    "18",
    "20",
    "22",
    "24",
    "26",
    "28",
    "36",
    "48",
    "72",
  ]);
  await user.click(screen.getByRole("option", { name: "24" }));
  expect(within(size).getByText("24")).toBeTruthy();
  expect(
    screen.getByRole("heading", { name: "A calmer workspace", level: 1 }),
  ).toBeTruthy();
});

test("font selection offers real font families without changing the sample document", async () => {
  const user = userEvent.setup();
  render(<DocumentEditorExample />);
  const font = screen.getByRole("combobox", { name: "Font family" });
  expect(within(font).getByText("Arial")).toBeTruthy();
  await user.click(font);
  for (const name of ["Arial", "Georgia", "Times New Roman", "Courier New"]) {
    expect(await screen.findByRole("option", { name })).toBeTruthy();
  }
  await user.click(screen.getByRole("option", { name: "Georgia" }));
  expect(within(font).getByText("Georgia")).toBeTruthy();
  expect(
    screen.getByRole("heading", { name: "A calmer workspace", level: 1 }),
  ).toBeTruthy();
});

test("footer zoom keeps local state and modes leave the document as a visual preview", async () => {
  const user = userEvent.setup();
  render(<DocumentEditorExample />);

  const zoomControls = within(
    screen.getByRole("group", { name: "Document zoom controls" }),
  );
  const slider = screen.getByRole("slider", { name: "Document zoom range" });
  expect(slider.getAttribute("aria-valuenow")).toBe("100");
  slider.focus();
  await user.keyboard("{ArrowRight}");
  expect(zoomControls.getByText("125%")).toBeTruthy();
  expect(screen.queryByRole("combobox", { name: "Document zoom" })).toBeNull();
  await user.keyboard("{ArrowLeft}{ArrowLeft}");
  expect(slider.getAttribute("aria-valuenow")).toBe("75");
  expect(zoomControls.getByText("75%")).toBeTruthy();

  const mode = screen.getByRole("combobox", { name: "Document mode" });
  expect(mode.closest('[aria-label="Document editing toolbar"]')).toBeTruthy();
  expect(mode.getAttribute("data-dn-appearance")).toBe("outline");
  expect(mode.getAttribute("data-dn-emphasis")).toBe("secondary");
  expect(within(mode).getByText("Editing")).toBeTruthy();
  expect(mode.querySelector(".lucide-pencil")).toBeTruthy();
  await user.click(mode);
  for (const [name, icon] of [
    ["Editing", "pencil"],
    ["Suggesting", "message-square"],
    ["Viewing", "eye"],
  ]) {
    const option = await screen.findByRole("option", { name });
    expect(option.querySelector(`.lucide-${icon}`)).toBeTruthy();
  }
  await user.click(await screen.findByRole("option", { name: "Viewing" }));
  expect(within(mode).getByText("Viewing")).toBeTruthy();
  expect(mode.querySelector(".lucide-eye")).toBeTruthy();
  expect(
    screen.getByRole("heading", { name: "A calmer workspace", level: 1 }),
  ).toBeTruthy();
  expect(screen.queryByRole("textbox")).toBeNull();
});

test("document controls and comment emphasis match the visual workspace", () => {
  render(<DocumentEditorExample />);
  const mode = screen.getByRole("combobox", { name: "Document mode" });
  expect(mode.querySelector(".dn-base-ui-select-caret")).toBeNull();
  expect(
    mode
      .querySelector(".lucide-pencil")!
      .closest('[data-dn-emphasis="secondary"]'),
  ).not.toBe(mode);
  const controls = mode.parentElement!;
  expect(
    within(controls)
      .getAllByRole("button")
      .map((button) => button.getAttribute("aria-label") || button.textContent),
  ).toEqual(["Version history", "Comments", "Share"]);
  for (const name of ["Version history", "Comments", "Share"]) {
    const button = within(controls).getByRole("button", { name });
    expect(button.getAttribute("data-dn-appearance")).toBe("ghost");
    expect(button.getAttribute("data-dn-emphasis")).toBe("tertiary");
    expect(button.getAttribute("data-dn-button-square")).not.toBeNull();
  }
  expect(
    within(controls)
      .getByRole("button", { name: "Share" })
      .getAttribute("data-dn-appearance"),
  ).toBe("ghost");
  expect(mode.previousElementSibling).toBe(
    within(controls).getByRole("button", { name: "Share" }),
  );
  expect(screen.queryByRole("button", { name: "AI assistance" })).toBeNull();
  const filename = screen.getByRole("button", {
    name: "Client proposal - Feb 2027 FINAL",
  });
  expect(filename.querySelector(".lucide-star")).toBeTruthy();
  expect(
    within(controls)
      .getByRole("button", { name: "Share" })
      .querySelector(".lucide-share-2"),
  ).toBeTruthy();
  for (const name of ["Jordan Lee", "Mira Chen", "Alex Park"]) {
    expect(screen.getByText(name).getAttribute("data-dn-emphasis")).toBe(
      "secondary",
    );
  }
  for (const time of ["9:42 am", "Just now", "Yesterday"]) {
    expect(screen.getByText(time).getAttribute("data-dn-emphasis")).toBe(
      "tertiary",
    );
  }
  for (const text of [
    "Could we include the support team in the first round of interviews?",
    "Yes. I have added two support sessions to the research plan.",
    "Let’s capture how long each task takes so we can compare the next prototype.",
  ])
    expect(screen.getByText(text).getAttribute("data-dn-emphasis")).toBe(
      "primary",
    );
  expect(
    screen.getByText("Page 1 of 1 · English (US) · US letter"),
  ).toBeTruthy();
  const zoom = screen.getByRole("group", { name: "Document zoom controls" });
  expect(zoom.firstElementChild!.textContent).toBe("Saved 2 minutes ago ·");
});

test("formatting actions use primary emphasis without changing the leading pickers", () => {
  render(<DocumentEditorExample />);
  const formatting = within(
    screen.getByRole("region", { name: "Formatting tools" }),
  );
  for (const name of [
    "Bold",
    "Italic",
    "Underline",
    "Cut",
    "Copy",
    "Paste",
    "Align left",
    "Align center",
    "Align right",
    "Bulleted list",
    "Numbered list",
    "Undo",
    "Redo",
    "Insert image",
    "Insert table",
    "Highlight color",
    "Insert link",
    "Show paragraph marks",
    "Print",
    "Clear formatting",
  ]) {
    expect(
      formatting.getByRole("button", { name }).getAttribute("data-dn-emphasis"),
    ).toBe("primary");
  }
  for (const name of ["Paragraph style", "Font family", "Font size"]) {
    expect(
      formatting
        .getByRole("combobox", { name })
        .getAttribute("data-dn-emphasis"),
    ).toBe("primary");
  }
});
