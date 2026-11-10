import { useSyncExternalStore } from "react";
import { ToggleGroup } from "density-ui/react";
import { Monitor, Moon, Sun } from "lucide-react";
import type { SiteThemePreference } from "@/utils/site-theme";

const items = [
  {
    value: "system",
    label: <Monitor aria-hidden="true" size={16} strokeWidth={1.75} />,
    "aria-label": "System",
  },
  {
    value: "dark",
    label: <Moon aria-hidden="true" size={16} strokeWidth={1.75} />,
    "aria-label": "Dark",
  },
  {
    value: "light",
    label: <Sun aria-hidden="true" size={16} strokeWidth={1.75} />,
    "aria-label": "Light",
  },
];

function getDefaultPreference(): SiteThemePreference {
  return "system";
}

function getPreference(): SiteThemePreference {
  return window.densitySiteTheme?.getPreference() ?? getDefaultPreference();
}

function subscribe(listener: () => void) {
  return window.densitySiteTheme?.subscribe(listener) ?? (() => {});
}

export default function SiteThemeToggle() {
  const preference = useSyncExternalStore(
    subscribe,
    getPreference,
    getDefaultPreference,
  );

  return (
    <ToggleGroup
      aria-label="Site appearance"
      appearance="outline"
      emphasis="primary"
      items={items}
      value={[preference]}
      onValueChange={([next]) => {
        if (next) window.densitySiteTheme?.setPreference(next);
      }}
    />
  );
}
