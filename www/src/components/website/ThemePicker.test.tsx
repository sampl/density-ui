// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { densityThemes } from "density-ui/theme";
import { useState } from "react";
import { afterEach, expect, test, vi } from "vitest";
import ThemePicker from "./ThemePicker";

const [modern, acid, oneDark] = densityThemes;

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
});

test("the supplied theme stays selected until the visitor chooses another", () => {
  vi.useFakeTimers();
  const { preview, onCommit } = mountPicker(acid.id);
  const acidButton = screen.getByRole("button", { name: acid.name });
  const modernButton = screen.getByRole("button", { name: modern.name });

  expect(screen.getAllByRole("button")).toHaveLength(densityThemes.length);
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
