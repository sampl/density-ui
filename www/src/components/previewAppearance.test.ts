// @vitest-environment jsdom
// cspell:ignore menuitemradio
import { expect, test } from "vitest";
import {
  initializePreviewAppearance,
  setPreviewTheme,
} from "./previewAppearance";

function previewFixture(themeId = "density-modern-dark") {
  const shell = document.createElement("div");
  shell.innerHTML = `
    <div role="menu" aria-label="Theme">
      <button role="menuitemradio" aria-disabled="true" data-current-theme hidden><span data-current-theme-label></span></button>
      <div role="group" aria-label="Dark">
        <button data-dn-theme-picker="density-modern-dark" role="menuitemradio">Density Modern</button>
        <button data-dn-theme-picker="density-acid-dark" role="menuitemradio">Acid</button>
      </div>
      <div role="group" aria-label="Light">
        <button data-dn-theme-picker="density-modern-light" role="menuitemradio">Density Modern light</button>
      </div>
    </div>
    <div data-dn-theme-preview data-dn-theme="${themeId}"></div>`;
  initializePreviewAppearance(shell);
  return {
    shell,
    preview: shell.querySelector<HTMLElement>("[data-dn-theme-preview]")!,
    option: (id: string) =>
      shell.querySelector<HTMLButtonElement>(`[data-dn-theme-picker="${id}"]`)!,
    checked: () =>
      shell.querySelectorAll<HTMLButtonElement>(
        '[role="menuitemradio"][aria-checked="true"]',
      ),
  };
}

test("a theme choice switches its preview and updates the checked option", () => {
  const { preview, option, checked } = previewFixture();
  expect([...checked()]).toEqual([option("density-modern-dark")]);
  option("density-acid-dark").click();
  expect([...checked()]).toEqual([option("density-acid-dark")]);
  expect(preview.dataset.dnTheme).toBe("density-acid-dark");
  expect(preview.hasAttribute("data-dn-color-mode")).toBe(false);
});

test("each preview keeps an independent palette", () => {
  const first = previewFixture();
  const second = previewFixture();
  first.option("density-acid-dark").click();
  expect(second.preview.dataset.dnTheme).toBe("density-modern-dark");
  expect(document.body.dataset.dnTheme).toBeUndefined();
});

test("external palette switches synchronize the checked option", () => {
  const { preview, option, checked } = previewFixture();
  setPreviewTheme(preview, "density-modern-light");
  expect([...checked()]).toEqual([option("density-modern-light")]);
});

test.each([
  ["density-sculpted-dark", "[DRAFT] Sculpted"],
  ["density-nord-light", "Nord light"],
])("preserves an unavailable theme %s as the current choice", (id, label) => {
  const { shell, preview, option, checked } = previewFixture(id);
  const current = shell.querySelector<HTMLButtonElement>(
    "[data-current-theme]",
  )!;
  expect(preview.dataset.dnTheme).toBe(id);
  expect([...checked()]).toEqual([current]);
  expect(current.hidden).toBe(false);
  expect(current.textContent).toBe(label);
  expect(current.getAttribute("aria-disabled")).toBe("true");
  option("density-modern-light").click();
  expect([...checked()]).toEqual([option("density-modern-light")]);
  expect(current.hidden).toBe(true);
});
