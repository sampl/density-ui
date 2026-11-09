// @vitest-environment jsdom
import "../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import ExampleBrowser from "./ExampleBrowser";

vi.mock("./examples", () => ({
  allExamples: [
    { id: "code-editor-ide", title: "Code editor" },
    { id: "stock-trading-tool", title: "Trading terminal" },
    {
      id: "digital-audio-workstation",
      title: "Audio workstation",
      secret: true,
    },
    { id: "company-wiki", title: "Company wiki" },
  ].map((example) => ({
    ...example,
    component: () => <p>{example.title} content</p>,
  })),
}));

function renderPreview() {
  window.history.replaceState(null, "", "/");
  render(<ExampleBrowser />);
  const frame = screen.getByTestId("example-frame");
  vi.spyOn(frame, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 800, 450),
  );
  return frame;
}

test.each([
  ["width", 890, 450],
  ["height", 800, 510],
  ["corner", 890, 510],
])(
  "dragging the %s handle changes only its dimensions",
  (edge, width, height) => {
    const frame = renderPreview();
    const handle = screen.getByTestId(`preview-resize-${edge}`);

    fireEvent.pointerDown(handle, { button: 0, clientX: 100, clientY: 100 });
    fireEvent.pointerMove(handle, { clientX: 190, clientY: 160 });
    fireEvent.pointerUp(handle);
    fireEvent.pointerMove(handle, { clientX: 250, clientY: 250 });

    expect(frame.style.width).toBe(`${width}px`);
    expect(frame.style.height).toBe(`${height}px`);
  },
);

test("zoom changes the virtual canvas and reset stays hidden until an actual resize", async () => {
  const user = userEvent.setup();
  const frame = renderPreview();
  const toolbar = within(
    screen.getByRole("toolbar", { name: "Example controls" }),
  );
  const scale = toolbar.getByRole<HTMLSelectElement>("combobox", {
    name: "Scale",
  });
  const resetName = { name: "Reset" };
  const handle = screen.getByTestId("preview-resize-width");
  const content = screen.getByText("Code editor content").parentElement;

  expect(scale).toBeInstanceOf(HTMLSelectElement);
  expect(screen.queryByText("Scale")).toBeNull();
  expect(
    within(scale)
      .getAllByRole("option")
      .map((option) => option.textContent),
  ).toEqual([
    "25%",
    "33%",
    "50%",
    "66%",
    "75%",
    "90%",
    "100%",
    "110%",
    "125%",
    "150%",
    "175%",
    "200%",
  ]);
  expect(scale.value).toBe("100");
  expect(content?.style.getPropertyValue("--preview-scale")).toBe("1");
  expect(screen.queryByRole("button", resetName)).toBeNull();

  fireEvent.pointerDown(handle, { button: 0, clientX: 100, clientY: 100 });
  fireEvent.pointerMove(handle, { clientX: 100, clientY: 140 });
  fireEvent.pointerUp(handle);
  expect(screen.queryByRole("button", resetName)).toBeNull();

  await user.selectOptions(scale, "50");
  expect(content?.style.getPropertyValue("--preview-scale")).toBe("0.5");
  expect(frame.style.width).toBe("");
  expect(frame.style.height).toBe("");
  expect(screen.queryByRole("button", resetName)).toBeNull();

  handle.focus();
  await user.keyboard("{ArrowRight}");
  const reset = toolbar.getByRole("button", resetName);
  expect(reset).toBeInstanceOf(HTMLButtonElement);
  expect(reset.parentElement?.contains(scale)).toBe(true);
  expect(frame.style.width).toBe("816px");
  expect(frame.style.height).toBe("450px");

  await user.click(reset);
  expect(screen.queryByRole("button", resetName)).toBeNull();
  expect(document.activeElement).toBe(scale);
  expect(scale.value).toBe("100");
  expect(content?.style.getPropertyValue("--preview-scale")).toBe("1");
  expect(frame.style.width).toBe("");
  expect(frame.style.height).toBe("");
});

test("keyboard resizing is independent and reset restores the fitted frame", async () => {
  const user = userEvent.setup();
  const frame = renderPreview();
  const width = screen.getByRole("separator", { name: "Resize preview width" });
  const height = screen.getByRole("separator", {
    name: "Resize preview height",
  });

  expect(frame.style.width).toBe("");
  expect(frame.style.height).toBe("");

  width.focus();
  await user.keyboard("{ArrowRight}");
  expect(frame.style.width).toBe("816px");
  expect(frame.style.height).toBe("450px");

  height.focus();
  await user.keyboard("{ArrowUp}");
  expect(frame.style.width).toBe("816px");
  expect(frame.style.height).toBe("434px");

  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(frame.style.width).toBe("");
  expect(frame.style.height).toBe("");
  expect(screen.getByText("Code editor content")).toBeTruthy();
});

test("public and secret examples all get a fitted frame and reset on selection", async () => {
  const user = userEvent.setup();
  window.history.replaceState(null, "", "/");
  render(<ExampleBrowser />);
  const toolbar = within(
    screen.getByRole("toolbar", { name: "Example controls" }),
  );
  const sidebar = within(
    screen.getByRole("complementary", { name: "Examples" }),
  );

  for (const title of [
    "Code editor",
    "Trading terminal",
    "Audio workstation",
    "Company wiki",
  ]) {
    await user.click(sidebar.getByRole("button", { name: title }));
    const preview = within(screen.getByRole("region", { name: title }));
    const frame = preview.getByTestId("example-frame");
    expect(within(frame).getByText(`${title} content`)).toBeTruthy();
    expect(frame.style.width).toBe("");
    expect(frame.style.height).toBe("");
    expect(
      toolbar.getByRole<HTMLSelectElement>("combobox", { name: "Scale" }).value,
    ).toBe("100");
    expect(toolbar.queryByRole("button", { name: "Reset" })).toBeNull();
    preview.getByRole("separator", { name: "Resize preview width" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(frame.style.width).toBe("16px");
  }
});
