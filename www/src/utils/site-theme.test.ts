import { describe, expect, it, vi } from "vitest";
import bootstrap from "./site-theme-bootstrap.mjs?raw";
import type {} from "./site-theme";

const storageKey = "density-site-color-mode";

function startTheme({
  dark = false,
  saved = null,
  storageBlocked = false,
}: {
  dark?: boolean;
  saved?: string | null;
  storageBlocked?: boolean;
} = {}) {
  const system = Object.assign(new EventTarget(), { matches: dark });
  const root = { dataset: { siteColorMode: "" } };
  const shell = { dataset: { dnTheme: "" } };
  const storage = { getItem: vi.fn(() => saved), setItem: vi.fn() };
  const browser = {
    document: { documentElement: root },
    get localStorage() {
      if (storageBlocked) throw new Error("Storage blocked");
      return storage;
    },
    matchMedia: vi.fn(() => system),
    densitySiteTheme: undefined as Window["densitySiteTheme"],
  };

  new Function("window", bootstrap)(browser);
  const theme = browser.densitySiteTheme!;

  return {
    root,
    shell,
    storage,
    theme,
    applyToShell: () => theme.applyToShell(shell as unknown as HTMLElement),
    changeSystem(dark: boolean) {
      system.matches = dark;
      system.dispatchEvent(new Event("change"));
    },
  };
}

describe("site theme bootstrap", () => {
  it.each([true, false])(
    "defaults to Dark when nothing is saved (system dark=%s)",
    (dark) => {
      const page = startTheme({ dark });
      expect(page.theme.getPreference()).toBe("dark");
      expect(page.root.dataset.siteColorMode).toBe("dark");
    },
  );

  it.each([
    [true, "dark"],
    [false, "light"],
  ])(
    "resolves a saved System preference with system dark=%s before the shell exists",
    (dark, expected) => {
      const page = startTheme({ dark, saved: "system" });
      expect(page.theme.getPreference()).toBe("system");
      expect(page.root.dataset.siteColorMode).toBe(expected);
      page.applyToShell();
      expect(page.shell.dataset.dnTheme).toBe(`density-modern-${expected}`);
    },
  );

  it("follows system changes only in System mode and persists explicit changes", () => {
    const page = startTheme({ saved: "system" });
    page.applyToShell();
    page.changeSystem(true);
    expect(page.root.dataset.siteColorMode).toBe("dark");
    expect(page.shell.dataset.dnTheme).toBe("density-modern-dark");

    const listener = vi.fn();
    const unsubscribe = page.theme.subscribe(listener);
    page.theme.setPreference("dark");
    page.changeSystem(false);
    expect(page.root.dataset.siteColorMode).toBe("dark");
    expect(page.storage.setItem).toHaveBeenLastCalledWith(storageKey, "dark");

    page.theme.setPreference("light");
    page.changeSystem(true);
    expect(page.shell.dataset.dnTheme).toBe("density-modern-light");
    expect(page.storage.setItem).toHaveBeenLastCalledWith(storageKey, "light");
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    page.theme.setPreference("system");
    expect(page.root.dataset.siteColorMode).toBe("dark");
    expect(page.shell.dataset.dnTheme).toBe("density-modern-dark");
    expect(page.storage.setItem).toHaveBeenLastCalledWith(storageKey, "system");
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("restores a valid override and rejects invalid preferences", () => {
    const saved = startTheme({ dark: true, saved: "light" });
    expect(saved.storage.getItem).toHaveBeenCalledWith(storageKey);
    expect(saved.root.dataset.siteColorMode).toBe("light");
    saved.theme.setPreference(undefined);
    expect(saved.theme.getPreference()).toBe("light");
    expect(saved.storage.setItem).not.toHaveBeenCalled();

    const invalid = startTheme({ dark: false, saved: "invalid" });
    expect(invalid.theme.getPreference()).toBe("dark");
    expect(invalid.root.dataset.siteColorMode).toBe("dark");
  });

  it("keeps working when browser storage is blocked", () => {
    const page = startTheme({ dark: true, storageBlocked: true });
    expect(page.root.dataset.siteColorMode).toBe("dark");
    page.theme.setPreference("light");
    expect(page.theme.getPreference()).toBe("light");
    expect(page.root.dataset.siteColorMode).toBe("light");
  });
});
