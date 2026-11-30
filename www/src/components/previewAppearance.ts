const themeChangeEvent = "density:preview-theme-change";

export function setPreviewTheme(preview: HTMLElement, themeId: string) {
  preview.dataset.dnTheme = themeId;
  preview.dispatchEvent(new Event(themeChangeEvent));
}

export function initializePreviewAppearance(shell: HTMLElement) {
  const preview = shell.querySelector<HTMLElement>("[data-dn-theme-preview]");
  const select = shell.querySelector<HTMLSelectElement>(
    "[data-dn-theme-picker]",
  );
  if (!preview || !select) return;
  const selectTheme = initializeNativeThemePicker(
    select,
    preview.dataset.dnTheme ?? select.value,
  );

  const update = () => {
    selectTheme(preview.dataset.dnTheme ?? select.value);
  };
  preview.addEventListener(themeChangeEvent, update);
  select.addEventListener("change", () => {
    setPreviewTheme(preview, select.value);
  });
  update();
}
import { initializeNativeThemePicker } from "./themePickerVisibility";
