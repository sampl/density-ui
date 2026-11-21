import { densityThemes } from "density-ui/theme";

const themeChangeEvent = "density:preview-theme-change";

export function getPreviewAppearance(
  themeId: string | undefined,
  requested: "light" | "dark",
) {
  const theme = densityThemes.find((entry) => entry.id === themeId);
  const modes = theme?.colorModes ?? (["light", "dark"] as const);
  const mode = modes.includes(requested) ? requested : modes[0];
  const supportsDark = modes.includes("dark");
  const isDark = mode === "dark";
  const explanation = supportsDark
    ? ""
    : `${theme?.name} supports light mode only.`;
  const action = isDark ? "Switch to light mode" : "Switch to dark mode";
  return {
    theme,
    mode,
    supportsDark,
    isDark,
    explanation,
    label: !supportsDark || isDark ? "Dark mode" : "Light mode",
    ariaLabel: supportsDark ? action : "Dark mode",
    tooltip: supportsDark ? action : explanation,
  };
}

function normalizePreviewAppearance(preview: HTMLElement) {
  const appearance = getPreviewAppearance(
    preview.dataset.dnTheme,
    preview.dataset.dnColorMode === "dark" ? "dark" : "light",
  );
  const { theme, mode } = appearance;
  if (preview.dataset.dnColorMode || theme) preview.dataset.dnColorMode = mode;
  return appearance;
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
    supportsDark,
    isDark,
    explanation,
    label,
    ariaLabel,
    tooltip,
  }: ReturnType<typeof normalizePreviewAppearance>) => {
    if (hint) {
      hint.hidden = supportsDark;
      hint.textContent = explanation;
    }
    if (!button) return;
    button.disabled = !supportsDark;
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", ariaLabel);
    button.dataset.exampleTooltip = tooltip;
    const labelElement = button.querySelector(
      "[data-dn-color-mode-toggle-label]",
    );
    if (labelElement) labelElement.textContent = label;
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
