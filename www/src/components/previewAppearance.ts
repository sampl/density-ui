import { densityThemes } from "density-ui/theme";

const themeChangeEvent = "density:preview-theme-change";

export function setPreviewTheme(preview: HTMLElement, themeId: string) {
  preview.dataset.dnTheme = themeId;
  preview.dispatchEvent(new Event(themeChangeEvent));
}

export function initializePreviewAppearance(shell: HTMLElement) {
  const preview = shell.querySelector<HTMLElement>("[data-dn-theme-preview]");
  const options = [
    ...shell.querySelectorAll<HTMLButtonElement>("[data-dn-theme-picker]"),
  ];
  if (!preview || !options.length) return;

  const current = shell.querySelector<HTMLButtonElement>(
    "[data-current-theme]",
  );
  const currentLabel = current?.querySelector("[data-current-theme-label]");
  const update = () => {
    const id = preview.dataset.dnTheme;
    const isListed = options.some(
      (option) => option.dataset.dnThemePicker === id,
    );
    for (const option of options) {
      option.setAttribute(
        "aria-checked",
        String(option.dataset.dnThemePicker === id),
      );
    }
    if (current && currentLabel) {
      current.hidden = !id || isListed;
      current.setAttribute("aria-checked", String(!current.hidden));
      currentLabel.textContent = current.hidden
        ? ""
        : (densityThemes.find((theme) => theme.id === id)?.name ?? id ?? "");
    }
  };

  preview.addEventListener(themeChangeEvent, update);
  for (const option of options) {
    option.addEventListener("click", () => {
      setPreviewTheme(preview, option.dataset.dnThemePicker!);
    });
  }
  update();
}
