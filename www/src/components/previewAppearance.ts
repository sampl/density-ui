import { densityThemes } from "density-ui/theme";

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

  const update = () => {
    const theme = densityThemes.find(
      (entry) => entry.id === preview.dataset.dnTheme,
    );
    const modes = theme?.colorModes ?? ["light", "dark"];
    const requested = preview.dataset.dnColorMode === "dark" ? "dark" : "light";
    const mode = modes.includes(requested) ? requested : modes[0];
    if (preview.dataset.dnColorMode || theme)
      preview.dataset.dnColorMode = mode;
    const supportsDark = modes.includes("dark");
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

  if (select) {
    select.value = preview.dataset.dnTheme ?? select.value;
    select.addEventListener("change", () => {
      preview.dataset.dnTheme = select.value;
      update();
    });
  }
  button?.addEventListener("click", () => {
    if (button.disabled) return;
    preview.dataset.dnColorMode =
      preview.dataset.dnColorMode === "dark" ? "light" : "dark";
    update();
  });
  update();
}
