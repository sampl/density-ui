// @vitest-environment jsdom
import "../../src/react/test/setup";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";
import ExampleBrowser from "./ExampleBrowser";

vi.mock("./examples", () => ({
  allExamples: [
    {
      id: "code-editor-ide",
      title: "Code editor",
      defaultTheme: { themeId: "density-one-dark", colorMode: "dark" },
    },
    {
      id: "stock-trading-tool",
      title: "Trading terminal",
      defaultTheme: { themeId: "density-modern", colorMode: "dark" },
    },
    {
      id: "digital-audio-workstation",
      title: "Audio workstation",
      defaultTheme: { themeId: "density-dracula", colorMode: "dark" },
      secret: true,
    },
    {
      id: "company-wiki",
      title: "Company wiki",
      defaultTheme: { themeId: "density-solarized", colorMode: "light" },
    },
  ].map((example) => ({
    ...example,
    component: () => <p>{example.title} content</p>,
  })),
}));

async function chooseOption(
  user: ReturnType<typeof userEvent.setup>,
  trigger: HTMLElement,
  name: string,
) {
  await user.click(trigger);
  await user.click(await screen.findByRole("option", { name }));
}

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

test("changing zoom or size shows Reset and resetting restores both defaults", async () => {
  const user = userEvent.setup();
  const frame = renderPreview();
  const toolbar = within(
    screen.getByRole("toolbar", { name: "Example controls" }),
  );
  const scale = toolbar.getByRole<HTMLButtonElement>("combobox", {
    name: "Scale",
  });
  const resetName = { name: "Reset" };
  const handle = screen.getByTestId("preview-resize-width");
  const content = screen.getByText("Code editor content").parentElement;

  expect(scale).toBeInstanceOf(HTMLButtonElement);
  expect(screen.queryByText("Scale")).toBeNull();
  await user.click(scale);
  expect(
    (await screen.findAllByRole("option")).map((option) => option.textContent),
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
  await user.keyboard("{Escape}");
  expect(scale.textContent).toBe("66%");
  expect(content?.style.getPropertyValue("--preview-scale")).toBe("0.66");
  expect(screen.queryByRole("button", resetName)).toBeNull();

  fireEvent.pointerDown(handle, { button: 0, clientX: 100, clientY: 100 });
  fireEvent.pointerMove(handle, { clientX: 100, clientY: 140 });
  fireEvent.pointerUp(handle);
  expect(screen.queryByRole("button", resetName)).toBeNull();

  await chooseOption(user, scale, "50%");
  expect(content?.style.getPropertyValue("--preview-scale")).toBe("0.5");
  expect(frame.style.width).toBe("");
  expect(frame.style.height).toBe("");
  await user.click(toolbar.getByRole("button", resetName));
  expect(scale.textContent).toBe("66%");
  expect(content?.style.getPropertyValue("--preview-scale")).toBe("0.66");
  expect(screen.queryByRole("button", resetName)).toBeNull();

  await chooseOption(user, scale, "50%");
  await chooseOption(user, scale, "66%");
  expect(screen.queryByRole("button", resetName)).toBeNull();
  await chooseOption(user, scale, "50%");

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
  expect(scale.textContent).toBe("66%");
  expect(content?.style.getPropertyValue("--preview-scale")).toBe("0.66");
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

test("switching examples keeps preview dimensions, zoom, and debug mode", async () => {
  const user = userEvent.setup();
  renderPreview();
  const toolbar = within(
    screen.getByRole("toolbar", { name: "Example controls" }),
  );
  const sidebar = within(
    screen.getByRole("complementary", { name: "Examples" }),
  );
  const scale = toolbar.getByRole<HTMLButtonElement>("combobox", {
    name: "Scale",
  });
  const corner = screen.getByTestId("preview-resize-corner");

  await chooseOption(user, scale, "75%");
  await user.click(toolbar.getByRole("checkbox", { name: "Debug" }));
  fireEvent.pointerDown(corner, { button: 0, clientX: 100, clientY: 100 });
  fireEvent.pointerMove(corner, { clientX: 190, clientY: 160 });
  fireEvent.pointerUp(corner);

  const expectPreview = (title: string) => {
    const preview = within(screen.getByRole("region", { name: title }));
    const nextFrame = preview.getByTestId("example-frame");
    const content = within(nextFrame).getByText(`${title} content`);
    expect(nextFrame.style.width).toBe("890px");
    expect(nextFrame.style.height).toBe("510px");
    expect(toolbar.getByRole("combobox", { name: "Scale" }).textContent).toBe(
      "75%",
    );
    expect(
      content.parentElement?.style.getPropertyValue("--preview-scale"),
    ).toBe("0.75");
    expect(toolbar.getByRole("button", { name: "Reset" })).toBeTruthy();
    expect(document.body.hasAttribute("data-dn-debug-mode")).toBe(true);
  };

  await chooseOption(
    user,
    toolbar.getByRole("combobox", { name: "Example" }),
    "Audio workstation",
  );
  expectPreview("Audio workstation");

  await user.click(sidebar.getByRole("button", { name: "Trading terminal" }));
  expectPreview("Trading terminal");
});
