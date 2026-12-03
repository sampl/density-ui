// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { densityThemes, getDensityThemePickerThemes } from "density-ui/theme";
import { useState } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";
import ThemePicker from "./ThemePicker";

const modern = densityThemes.find(({ id }) => id === "density-modern-light")!;
const acid = densityThemes.find(({ id }) => id === "density-acid-dark")!;
const oneDark = densityThemes.find(({ id }) => id === "density-one-dark-dark")!;

function mountPicker(initialThemeId = modern.id) {
  const onCommit = vi.fn();
  function Picker() {
    const [selectedThemeId, setSelectedThemeId] = useState(initialThemeId);
    const [previewThemeId, setPreviewThemeId] = useState(initialThemeId);

    return (
      <>
        <ThemePicker
          selectedThemeId={selectedThemeId}
          onPreview={setPreviewThemeId}
          onCommit={(id) => {
            setSelectedThemeId(id);
            onCommit(id);
          }}
        />
        <div data-testid="preview" data-theme={previewThemeId} />
      </>
    );
  }

  render(<Picker />);
  return { preview: screen.getByTestId("preview"), onCommit };
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  // cspell:ignore unstub
  vi.unstubAllGlobals();
});

test("the supplied theme stays selected until the visitor chooses another", () => {
  vi.useFakeTimers();
  const { preview, onCommit } = mountPicker(acid.id);
  const acidButton = screen.getByRole("button", { name: acid.name });
  const modernButton = screen.getByRole("button", { name: modern.name });

  expect(screen.getAllByRole("button")).toHaveLength(
    getDensityThemePickerThemes("").length,
  );
  expect(acidButton.getAttribute("aria-current")).toBe("true");
  act(() => vi.advanceTimersByTime(12_000));
  expect(preview.dataset.theme).toBe(acid.id);
  expect(onCommit).not.toHaveBeenCalled();

  fireEvent.click(modernButton);
  expect(modernButton.getAttribute("aria-current")).toBe("true");
  expect(onCommit).toHaveBeenCalledWith(modern.id);
  act(() => vi.advanceTimersByTime(12_000));
  expect(preview.dataset.theme).toBe(modern.id);
});

test("reveals the selected option inside the horizontal picker", () => {
  mountPicker();
  const options = screen.getByRole("group", { name: "Themes" });
  const offscreenOption = screen.getByRole("button", { name: acid.name });
  Object.defineProperties(options, {
    clientWidth: { value: 300 },
    scrollWidth: { value: 900 },
  });
  vi.spyOn(options, "getBoundingClientRect").mockReturnValue(
    new DOMRect(20, 0, 300, 36),
  );
  vi.spyOn(offscreenOption, "getBoundingClientRect").mockReturnValue(
    new DOMRect(320, 0, 100, 36),
  );

  fireEvent(offscreenOption, new MouseEvent("pointerover", { bubbles: true }));
  expect(options.scrollLeft).toBe(0);
  fireEvent.click(offscreenOption);
  expect(options.scrollLeft).toBe(100);
});

test("hover previews temporarily and restores the selection on pointer exit", () => {
  const { preview, onCommit } = mountPicker();
  const acidButton = screen.getByRole("button", { name: acid.name });
  fireEvent.click(acidButton);

  const oneDarkButton = screen.getByRole("button", { name: oneDark.name });
  fireEvent(oneDarkButton, new MouseEvent("pointerover", { bubbles: true }));
  expect(preview.dataset.theme).toBe(oneDark.id);
  expect(onCommit).toHaveBeenCalledTimes(1);
  fireEvent(oneDarkButton, new MouseEvent("pointerout", { bubbles: true }));
  expect(preview.dataset.theme).toBe(acid.id);
});

test("online pickers hide drafts without changing an explicitly selected draft", () => {
  vi.stubGlobal("location", new URL("https://densityui.com/themes/"));
  const { preview, onCommit } = mountPicker("density-sculpted-dark");
  for (const { name } of densityThemes.filter(({ draft }) => draft))
    expect(screen.queryByRole("button", { name })).toBeNull();
  expect(preview.dataset.theme).toBe("density-sculpted-dark");
  fireEvent.click(screen.getByRole("button", { name: "Density Modern" }));
  expect(preview.dataset.theme).toBe("density-modern-dark");
  expect(onCommit).toHaveBeenCalledWith("density-modern-dark");
});

test("localhost website pickers also omit draft themes", () => {
  vi.stubGlobal("location", new URL("http://localhost:7210/themes/"));
  mountPicker();
  for (const { name } of densityThemes.filter(({ draft }) => draft))
    expect(screen.queryByRole("button", { name })).toBeNull();
});

test("an explicit local draft remains rendered without becoming a choice", () => {
  vi.stubGlobal("location", new URL("http://localhost:7210/themes/"));
  const { preview } = mountPicker("density-sculpted-dark");
  expect(preview.dataset.theme).toBe("density-sculpted-dark");
  for (const { name } of densityThemes.filter(({ draft }) => draft))
    expect(screen.queryByRole("button", { name })).toBeNull();
});

test.each(["densityui.com", "localhost"])(
  "%s hydrates a public-only server list without a mismatch",
  (hostname) => {
    vi.stubGlobal("location", new URL(`http://${hostname}/themes/`));
    const picker = (
      <ThemePicker
        selectedThemeId={modern.id}
        onPreview={vi.fn()}
        onCommit={vi.fn()}
      />
    );
    const container = document.createElement("div");
    container.innerHTML = renderToString(picker);
    expect(container.querySelectorAll("button")).toHaveLength(
      getDensityThemePickerThemes("").length,
    );
    const recoverableError = vi.fn();
    render(picker, {
      container,
      hydrate: true,
      onRecoverableError: recoverableError,
    });
    expect(container.querySelectorAll("button")).toHaveLength(
      getDensityThemePickerThemes("").length,
    );
    expect(recoverableError).not.toHaveBeenCalled();
  },
);

test("dark choices precede the sole published light theme", () => {
  mountPicker();
  const buttons = screen.getAllByRole("button");
  const themes = getDensityThemePickerThemes("");
  expect(buttons.map((button) => button.textContent)).toEqual(
    ["dark", "light"].flatMap((mode) =>
      themes
        .filter(({ colorMode }) => colorMode === mode)
        .map(({ name }) => name),
    ),
  );
  expect(buttons.at(-1)?.textContent).toBe("Density Modern light");
});
