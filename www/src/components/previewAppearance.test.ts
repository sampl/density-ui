// @vitest-environment jsdom
import { expect, test } from "vitest";
import {
  initializePreviewAppearance,
  setPreviewTheme,
} from "./previewAppearance";

function previewFixture() {
  const shell = document.createElement("div");
  shell.innerHTML = `
    <select data-dn-theme-picker>
      <optgroup label="Light"><option value="density-modern-light">Density Modern light</option><option value="density-redmond-95">Redmond 95</option></optgroup>
      <optgroup label="Dark"><option value="density-modern-dark">Density Modern dark</option></optgroup>
    </select>
    <div data-dn-theme-preview data-dn-theme="density-modern-dark"></div>`;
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
