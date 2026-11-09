export type SiteThemePreference = "system" | "dark" | "light";

interface SiteThemeController {
  getPreference(): SiteThemePreference;
  setPreference(value: unknown): void;
  subscribe(listener: () => void): () => void;
  applyToShell(shell: HTMLElement): void;
}

declare global {
  interface Window {
    densitySiteTheme?: SiteThemeController;
  }
}
