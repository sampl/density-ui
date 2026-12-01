import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import type { SiteThemePreference } from "@/utils/site-theme";
import styles from "./SiteThemeToggle.module.css";

// Website-only control: plain buttons, not a Density component, so the site
// chrome stays independent of the library it documents.
const options: readonly {
  value: SiteThemePreference;
  label: string;
  Icon: typeof Monitor;
}[] = [
  { value: "system", label: "System", Icon: Monitor },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "light", label: "Light", Icon: Sun },
];

function getDefaultPreference(): SiteThemePreference {
  return "dark";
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
    <div className={styles.root} role="group" aria-label="Site appearance">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          className={styles.option}
          aria-label={label}
          aria-pressed={preference === value}
          title={label}
          onClick={() => {
            if (preference !== value)
              window.densitySiteTheme?.setPreference(value);
          }}
        >
          <Icon aria-hidden="true" size={16} strokeWidth={1.75} />
        </button>
      ))}
    </div>
  );
}
