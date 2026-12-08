// @vitest-environment jsdom
import { expect, test } from "vitest";
import { getDensityThemePickerThemes } from "density-ui/theme";
import { initializeNativeThemePicker } from "./themePickerVisibility";

test("a native online picker names an explicit draft without offering it", () => {
  const picker = document.createElement("select");
  const selectTheme = initializeNativeThemePicker(
    picker,
    "density-sculpted-dark",
  );
  expect(picker.value).toBe("density-sculpted-dark");
  const current = picker.selectedOptions[0];
  expect(current.textContent).toBe("[DRAFT] Sculpted");
  expect(current.hidden).toBe(true);
  expect(current.disabled).toBe(true);
  expect([...picker.options].filter(({ hidden }) => !hidden)).toHaveLength(
    getDensityThemePickerThemes("").length,
  );
  picker.value = "density-modern-light";
  selectTheme(picker.value);
  expect(picker.value).toBe("density-modern-light");
  expect(picker.querySelector("[data-current-theme]")).toBeNull();
});

test("native website choices exclude drafts after reinitialization", () => {
  const picker = document.createElement("select");
  initializeNativeThemePicker(picker, "density-sculpted-dark");
  initializeNativeThemePicker(picker, "density-sculpted-dark");
  expect([...picker.options].filter(({ hidden }) => !hidden)).toHaveLength(
    getDensityThemePickerThemes("").length,
  );
  expect(picker.selectedOptions[0].hidden).toBe(true);
  expect(picker.selectedOptions[0].disabled).toBe(true);
});

test("native website pickers list dark themes before the sole published light theme", () => {
  const picker = document.createElement("select");
  initializeNativeThemePicker(picker, "density-modern-light");
  const groups = [...picker.querySelectorAll("optgroup")];
  expect(groups.map(({ label }) => label)).toEqual(["Dark", "Light"]);
  expect(
    [...groups[1].querySelectorAll("option")].map(({ value }) => value),
  ).toEqual(["density-modern-light"]);
  expect(picker.value).toBe("density-modern-light");
});

test("native website pickers preserve a hidden light theme as an explicit selection", () => {
  const picker = document.createElement("select");
  initializeNativeThemePicker(picker, "density-nord-light");
  expect(picker.value).toBe("density-nord-light");
  expect(picker.selectedOptions[0].hidden).toBe(true);
  expect(
    picker.querySelector('optgroup option[value="density-nord-light"]'),
  ).toBeNull();
});

test("native website pickers offer Onyx under Dark", () => {
  const picker = document.createElement("select");
  const selectTheme = initializeNativeThemePicker(
    picker,
    "density-modern-light",
  );
  const option = picker.querySelector<HTMLOptionElement>(
    'optgroup[label="Dark"] option[value="density-onyx-dark"]',
  );
  expect(option?.textContent).toBe("Onyx");
  expect(option?.hidden).toBe(false);
  expect(option?.disabled).toBe(false);
  picker.value = "density-onyx-dark";
  selectTheme(picker.value);
  expect(picker.selectedOptions[0]).toBe(option);
});
