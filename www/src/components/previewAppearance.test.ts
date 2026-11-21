// @vitest-environment jsdom
import { expect, test } from "vitest";
import {
  getPreviewAppearance,
  initializePreviewAppearance,
  setPreviewTheme,
} from "./previewAppearance";

test("the initial toolbar matches the requested example appearance", () => {
  expect(getPreviewAppearance("density-modern", "light")).toMatchObject({
    theme: { id: "density-modern" },
    mode: "light",
    isDark: false,
    supportsDark: true,
    ariaLabel: "Switch to dark mode",
  });
  expect(getPreviewAppearance("density-modern", "dark")).toMatchObject({
    mode: "dark",
    isDark: true,
    ariaLabel: "Switch to light mode",
  });
  expect(getPreviewAppearance("density-redmond-95", "dark")).toMatchObject({
    mode: "light",
    isDark: false,
    supportsDark: false,
    tooltip: "Redmond 95 supports light mode only.",
  });
});

function previewFixture() {
  const shell = document.createElement("div");
  shell.innerHTML = `
    <button data-dn-color-mode-toggle><span data-dn-color-mode-toggle-label></span></button>
    <span data-dn-color-mode-hint hidden></span>
    <select data-dn-theme-picker>
      <option value="density-modern">Density Modern</option>
      <option value="density-redmond-95">Redmond 95</option>
    </select>
    <div data-dn-theme-preview data-dn-theme="density-modern" data-dn-color-mode="dark"></div>`;
  initializePreviewAppearance(shell);
  return {
    preview: shell.querySelector<HTMLElement>("[data-dn-theme-preview]")!,
    theme: shell.querySelector("select")!,
    toggle: shell.querySelector("button")!,
    hint: shell.querySelector<HTMLElement>("[data-dn-color-mode-hint]")!,
  };
}

test("light-only selection normalizes mode and disables dark until another theme is selected", () => {
  const { preview, theme, toggle, hint } = previewFixture();
  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  theme.value = "density-redmond-95";
  theme.dispatchEvent(new Event("change"));
  expect(preview.dataset.dnTheme).toBe("density-redmond-95");
  expect(preview.dataset.dnColorMode).toBe("light");
  expect(toggle.disabled).toBe(true);
  expect(toggle.getAttribute("aria-pressed")).toBe("false");
  expect(hint.hidden).toBe(false);
  expect(hint.textContent).toBe("Redmond 95 supports light mode only.");
  expect(toggle.dataset.exampleTooltip).toBe(
    "Redmond 95 supports light mode only.",
  );
  toggle.click();
  expect(preview.dataset.dnColorMode).toBe("light");
  theme.value = "density-modern";
  theme.dispatchEvent(new Event("change"));
  expect(toggle.disabled).toBe(false);
  expect(hint.hidden).toBe(true);
  expect(preview.dataset.dnColorMode).toBe("light");
  toggle.click();
  expect(preview.dataset.dnColorMode).toBe("dark");
});

test("each preview keeps independent theme and mode state", () => {
  const first = previewFixture();
  const second = previewFixture();
  first.theme.value = "density-redmond-95";
  first.theme.dispatchEvent(new Event("change"));
  expect(second.preview.dataset.dnTheme).toBe("density-modern");
  expect(second.preview.dataset.dnColorMode).toBe("dark");
  expect(second.toggle.disabled).toBe(false);
  expect(document.body.dataset.dnTheme).toBeUndefined();
});

test("external theme switches synchronize the existing appearance toolbar", () => {
  const { preview, toggle, hint } = previewFixture();
  setPreviewTheme(preview, "density-redmond-95", "dark");
  expect(preview.dataset.dnColorMode).toBe("light");
  expect(toggle.disabled).toBe(true);
  expect(hint.hidden).toBe(false);

  setPreviewTheme(preview, "density-acid", "dark");
  expect(toggle.disabled).toBe(false);
  expect(toggle.getAttribute("aria-label")).toBe("Switch to light mode");
  expect(hint.hidden).toBe(true);
});
