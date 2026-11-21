import { densityThemes } from "density-ui/theme";

const themeChangeEvent = "density:preview-theme-change";

function normalizePreviewAppearance(preview: HTMLElement) {
  const theme = densityThemes.find(
    (entry) => entry.id === preview.dataset.dnTheme,
  );
  const modes = theme?.colorModes ?? ["light", "dark"];
  const requested = preview.dataset.dnColorMode === "dark" ? "dark" : "light";
  const mode = modes.includes(requested) ? requested : modes[0];
  if (preview.dataset.dnColorMode || theme) preview.dataset.dnColorMode = mode;
  return { theme, mode, supportsDark: modes.includes("dark") };
}

export function setPreviewTheme(
  preview: HTMLElement,
  themeId: string,
  colorMode?: "light" | "dark",
) {
  preview.dataset.dnTheme = themeId;
  if (colorMode) preview.dataset.dnColorMode = colorMode;
  const appearance = normalizePreviewAppearance(preview);
  preview.dispatchEvent(new Event(themeChangeEvent));
  return appearance;
}

export function initializePreviewAppearance(shell: HTMLElement) {
  const preview = shell.querySelector<HTMLElement>("[data-dn-theme-preview]");
  if (!preview) return;
  const select = shell.querySelector<HTMLSelectElement>(
    "[data-dn-theme-picker]",
  );
  const button = shell.querySelector<HTMLButtonElement>(
    "[data-dn-color-mode-toggle]",
  );
  const hint = shell.querySelector<HTMLElement>("[data-dn-color-mode-hint]");

  const update = ({
    theme,
    mode,
    supportsDark,
  }: ReturnType<typeof normalizePreviewAppearance>) => {
    const explanation = `${theme?.name} supports light mode only.`;
    if (hint) {
      hint.hidden = supportsDark;
      hint.textContent = supportsDark ? "" : explanation;
    }
    if (!button) return;
    const isDark = mode === "dark";
    const action = isDark ? "Switch to light mode" : "Switch to dark mode";
    button.disabled = !supportsDark;
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", supportsDark ? action : "Dark mode");
    button.dataset.exampleTooltip = supportsDark ? action : explanation;
    const label = button.querySelector("[data-dn-color-mode-toggle-label]");
    if (label)
      label.textContent = !supportsDark || isDark ? "Dark mode" : "Light mode";
  };

  preview.addEventListener(themeChangeEvent, () => {
    update(normalizePreviewAppearance(preview));
  });
  if (select) {
    select.value = preview.dataset.dnTheme ?? select.value;
    select.addEventListener("change", () => {
      setPreviewTheme(preview, select.value);
    });
  }
  button?.addEventListener("click", () => {
    if (button.disabled) return;
    preview.dataset.dnColorMode =
      preview.dataset.dnColorMode === "dark" ? "light" : "dark";
    update(normalizePreviewAppearance(preview));
  });
  update(normalizePreviewAppearance(preview));
}
