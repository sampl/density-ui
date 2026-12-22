import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import * as theme from "../../../src/theme/index.mjs";

const draftIds = [
  "density-one-dark-light",
  "density-solarized-light",
  "density-gruvbox-light",
  "density-dracula-light",
  "density-catppuccin-light",
  "density-nord-light",
  "density-redmond-95",
  "density-studio-light",
  "density-studio-dark",
  "density-sculpted-dark",
];

describe("draft theme visibility", () => {
  it("imports and filters in Node without reading browser globals", () => {
    const moduleUrl = new URL("../../../src/theme/index.mjs", import.meta.url)
      .href;
    const script = `
      for (const name of ["window", "document", "location"])
        Object.defineProperty(globalThis, name, { get() { throw new Error("Unexpected browser global"); } });
      const theme = await import(${JSON.stringify(moduleUrl)});
      if (theme.getDensityThemePickerThemes("densityui.com").length !== 10)
        throw new Error("Unexpected picker options");
    `;
    expect(() =>
      execFileSync(process.execPath, ["--input-type=module", "-e", script]),
    ).not.toThrow();
  });

  it("retains drafts in the complete registry for explicit defaults and lookups", () => {
    expect(theme.densityThemes).toHaveLength(20);
    expect(
      theme.densityThemes.filter(({ draft }) => draft).map(({ id }) => id),
    ).toEqual(draftIds);
    expect(
      theme.densityThemes.find(({ id }) => id === "density-sculpted-dark"),
    ).toMatchObject({ draft: true, colorMode: "dark" });
    expect(
      theme
        .getDensityThemePickerThemes("")
        .filter(({ colorMode }) => colorMode === "light")
        .map(({ id }) => id),
    ).toEqual(["density-modern-light"]);
  });

  it.each([
    "localhost",
    "LOCALHOST",
    "localhost.",
    "127.0.0.1",
    "::1",
    "[::1]",
  ])("includes drafts in local picker options on %s", (hostname) => {
    expect(theme.getDensityThemePickerThemes(hostname)).toEqual(
      theme.densityThemes,
    );
  });

  it.each([
    "",
    "densityui.com",
    "preview.densityui.com",
    "192.168.1.10",
    "my-mac.local",
    "dev.localhost",
    "localhost.example.com",
    "127.0.0.1.example.com",
    "localhost:5173",
  ])("keeps drafts out of picker options on %s", (hostname) => {
    const options = theme.getDensityThemePickerThemes(hostname);
    expect(options).toHaveLength(10);
    expect(options).toContainEqual({
      id: "density-onyx-dark",
      name: "Onyx",
      colorMode: "dark",
    });
    expect(options).toEqual(theme.densityThemes.filter(({ draft }) => !draft));
    expect(options.every(({ draft }) => !draft)).toBe(true);
  });

  it("returns immutable metadata without altering the registry after filtering", () => {
    const publicOptions = theme.getDensityThemePickerThemes("densityui.com");
    const localOptions = theme.getDensityThemePickerThemes("localhost");
    expect(Object.isFrozen(publicOptions)).toBe(true);
    expect(Object.isFrozen(localOptions)).toBe(true);
    expect(localOptions.filter(({ draft }) => draft)).toHaveLength(10);
    expect(theme.densityThemes).toHaveLength(20);
  });
});
