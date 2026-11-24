import {
  Fragment,
  forwardRef,
  useEffect,
  useState,
  type HTMLAttributes,
} from "react";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import "./KeyboardShortcut.css";

export type KeyboardShortcutPlatform = "auto" | "mac" | "windows";
export type KeyboardShortcutProps = Omit<
  HTMLAttributes<HTMLElement>,
  "children"
> & {
  keys: readonly string[];
  platform?: KeyboardShortcutPlatform;
  size?: DensitySize;
  emphasis?: DensityEmphasis;
};

const keyLabels: Record<
  string,
  { label: string; mac?: string; windows?: string }
> = {
  shift: { label: "Shift", mac: "⇧" },
  enter: { label: "Enter", mac: "↵" },
  escape: { label: "Escape", mac: "⎋", windows: "Esc" },
  tab: { label: "Tab", mac: "⇥" },
  backspace: { label: "Backspace", mac: "⌫" },
  delete: { label: "Delete", mac: "⌦", windows: "Del" },
  space: { label: "Space" },
  arrowUp: { label: "Up arrow", mac: "↑", windows: "↑" },
  arrowDown: { label: "Down arrow", mac: "↓", windows: "↓" },
  arrowLeft: { label: "Left arrow", mac: "←", windows: "←" },
  arrowRight: { label: "Right arrow", mac: "→", windows: "→" },
};

function describeKey(key: string, platform: "mac" | "windows") {
  const mac = platform === "mac";
  if (key === "mod")
    return { label: mac ? "Command" : "Ctrl", display: mac ? "⌘" : "Ctrl" };
  if (key === "meta")
    return { label: mac ? "Command" : "Windows", display: mac ? "⌘" : "Win" };
  if (key === "ctrl")
    return { label: mac ? "Control" : "Ctrl", display: mac ? "⌃" : "Ctrl" };
  if (key === "alt")
    return { label: mac ? "Option" : "Alt", display: mac ? "⌥" : "Alt" };
  const known = Object.hasOwn(keyLabels, key) ? keyLabels[key] : undefined;
  return known
    ? { label: known.label, display: known[platform] ?? known.label }
    : { label: key, display: key };
}

export const KeyboardShortcut = forwardRef<HTMLElement, KeyboardShortcutProps>(
  function KeyboardShortcut(
    {
      keys,
      platform = "auto",
      size,
      emphasis,
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref,
  ) {
    // Keep server and first-client markup identical; detection runs after hydration.
    const [clientPlatform, setClientPlatform] = useState<"mac" | "windows">(
      "windows",
    );
    useEffect(() => {
      if (platform === "auto") {
        setClientPlatform(
          /Mac|iPhone|iPad|iPod/i.test(navigator.platform) ? "mac" : "windows",
        );
      }
    }, [platform]);
    const resolvedPlatform = platform === "auto" ? clientPlatform : platform;
    const labels = keys.map((key) => describeKey(key, resolvedPlatform));
    if (keys.length === 0) return null;
    return (
      <kbd
        {...props}
        ref={ref}
        className={["dn-base-ui-keyboard-shortcut", className]
          .filter(Boolean)
          .join(" ")}
        data-dn-radius="sm"
        data-dn-size={size}
        data-dn-emphasis={emphasis}
        role="img"
        aria-label={ariaLabel ?? labels.map((key) => key.label).join(" + ")}
        dir="ltr"
      >
        {labels.map((key, index) => (
          <Fragment key={index}>
            {index > 0 && resolvedPlatform === "windows" ? (
              <span aria-hidden="true">+</span>
            ) : null}
            <span aria-hidden="true">{key.display}</span>
          </Fragment>
        ))}
      </kbd>
    );
  },
);
