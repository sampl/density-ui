import { densityThemes, getDensityThemePickerThemes } from "density-ui/theme";

export function initializeNativeThemePicker(
  picker: HTMLSelectElement,
  themeId: string,
) {
  const themes = getDensityThemePickerThemes("");
  const document = picker.ownerDocument;
  picker.replaceChildren();
  for (const colorMode of ["light", "dark"]) {
    const group = document.createElement("optgroup");
    group.label = colorMode === "light" ? "Light" : "Dark";
    for (const theme of themes.filter(
      (entry) => entry.colorMode === colorMode,
    )) {
      const option = document.createElement("option");
      option.value = theme.id;
      option.textContent = theme.name;
      group.append(option);
    }
    picker.append(group);
  }

  function selectTheme(id: string) {
    picker.querySelector("[data-current-theme]")?.remove();
    if (!themes.some((theme) => theme.id === id)) {
      // Preserve an authored draft's name without offering it as a menu choice.
      const current = document.createElement("option");
      current.value = id;
      current.textContent =
        densityThemes.find((theme) => theme.id === id)?.name ?? id;
      current.hidden = true;
      current.disabled = true;
      current.dataset.currentTheme = "";
      picker.prepend(current);
    }
    picker.value = id;
  }

  selectTheme(themeId);
  return selectTheme;
}
