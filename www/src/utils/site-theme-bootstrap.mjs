// Run in the head so the saved palette is available before the page renders.
(() => {
  const storageKey = "density-site-color-mode";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const listeners = new Set();
  // The site opens in Dark until the visitor picks System or Light.
  let preference = "dark";
  let shell;

  function isPreference(value) {
    return value === "system" || value === "dark" || value === "light";
  }

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (isPreference(saved)) preference = saved;
  } catch {
    // The theme can still be changed for the current page when storage is blocked.
  }

  function applyMode() {
    const mode =
      preference === "system"
        ? system.matches
          ? "dark"
          : "light"
        : preference;
    window.document.documentElement.dataset.siteColorMode = mode;
    if (shell) shell.dataset.dnTheme = `density-modern-${mode}`;
  }

  applyMode();
  system.addEventListener("change", () => {
    if (preference === "system") applyMode();
  });

  window.densitySiteTheme = {
    getPreference: () => preference,
    setPreference(value) {
      if (!isPreference(value) || value === preference) return;
      preference = value;
      applyMode();
      try {
        window.localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the selection in memory for this page.
      }
      for (const listener of listeners) listener();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    applyToShell(element) {
      shell = element;
      applyMode();
    },
  };
})();
