// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import {
  initializePreviewAppearance,
  setPreviewTheme,
} from "./previewAppearance";

afterEach(() => {
  // cspell:ignore unstub
  vi.unstubAllGlobals();
});

function previewFixture(themeId = "density-modern-dark") {
  const shell = document.createElement("div");
  shell.innerHTML = `
    <select data-dn-theme-picker>
      <optgroup label="Light"><option value="density-modern-light">Density Modern light</option><option value="density-redmond-95">Redmond 95</option></optgroup>
      <optgroup label="Dark"><option value="density-modern-dark">Density Modern dark</option></optgroup>
    </select>
    <div data-dn-theme-preview data-dn-theme="${themeId}"></div>`;
  initializePreviewAppearance(shell);
  return {
    preview: shell.querySelector<HTMLElement>("[data-dn-theme-preview]")!,
    theme: shell.querySelector("select")!,
  };
}

test("the grouped picker adopts the initial palette and changes only the theme ID", () => {
  const { preview, theme } = previewFixture();
  expect(theme.value).toBe("density-modern-dark");
  expect(
    [...theme.querySelectorAll("optgroup")].map(({ label }) => label),
  ).toEqual(["Light", "Dark"]);
  theme.value = "density-redmond-95";
  theme.dispatchEvent(new Event("change"));
  expect(preview.dataset.dnTheme).toBe("density-redmond-95");
  expect(preview.hasAttribute("data-dn-color-mode")).toBe(false);
});

test("each preview keeps an independent palette", () => {
  const first = previewFixture();
  const second = previewFixture();
  first.theme.value = "density-redmond-95";
  first.theme.dispatchEvent(new Event("change"));
  expect(second.preview.dataset.dnTheme).toBe("density-modern-dark");
  expect(document.body.dataset.dnTheme).toBeUndefined();
});

test("external palette switches synchronize the picker", () => {
  const { preview, theme } = previewFixture();
  setPreviewTheme(preview, "density-modern-light");
  expect(preview.dataset.dnTheme).toBe("density-modern-light");
  expect(theme.value).toBe("density-modern-light");
});

test.each(["https://densityui.com/", "http://localhost:7210/"])(
  "%s retains a marked draft default until a published theme is selected",
  (url) => {
    vi.stubGlobal("location", new URL(url));
    const { preview, theme } = previewFixture("density-sculpted-dark");
    expect(preview.dataset.dnTheme).toBe("density-sculpted-dark");
    expect(theme.selectedOptions[0].textContent).toBe("[DRAFT] Sculpted dark");
    expect(theme.selectedOptions[0].hidden).toBe(true);
    expect(theme.selectedOptions[0].disabled).toBe(true);
    expect(
      theme.querySelector(
        'option[value="density-sculpted-dark"]:not([hidden])',
      ),
    ).toBeNull();
    theme.value = "density-modern-light";
    theme.dispatchEvent(new Event("change"));
    expect(preview.dataset.dnTheme).toBe("density-modern-light");
    expect(theme.querySelector("[data-current-theme]")).toBeNull();
  },
);
