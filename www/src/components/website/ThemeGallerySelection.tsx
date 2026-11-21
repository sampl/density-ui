import { useCallback, useRef, useState, type ReactNode } from "react";
import { getThemeGalleryTheme, themeSourceHref } from "@/utils/themeGallery";
import {
  selectThemeGalleryTheme,
  useThemeGalleryTheme,
} from "@/utils/themeGallerySelection";
import { setPreviewTheme } from "../previewAppearance";
import ThemePicker from "./ThemePicker";

export default function ThemeGallerySelection({
  children,
}: {
  children: ReactNode;
}) {
  const themeId = useThemeGalleryTheme();
  const [displayedTheme, setDisplayedTheme] = useState(() =>
    getThemeGalleryTheme(themeId),
  );
  const previewRef = useRef<HTMLElement>(null);
  const preferredMode = useRef<"light" | "dark">("dark");

  const previewTheme = useCallback((id: string) => {
    const preview = previewRef.current?.querySelector<HTMLElement>(
      "[data-dn-theme-preview]",
    );
    if (!preview) return;

    const previousTheme = getThemeGalleryTheme(preview.dataset.dnTheme);
    if (previousTheme.colorModes.length > 1) {
      preferredMode.current =
        preview.dataset.dnColorMode === "light" ? "light" : "dark";
    }
    setPreviewTheme(preview, id, preferredMode.current);
    setDisplayedTheme(getThemeGalleryTheme(id));
  }, []);

  return (
    <div className="theme-gallery-layout">
      <ThemePicker
        selectedThemeId={themeId}
        onCommit={selectThemeGalleryTheme}
        onPreview={previewTheme}
      />
      <figure className="theme-gallery-preview" id="preview" ref={previewRef}>
        {children}
        <figcaption className="theme-gallery-source">
          <a
            href={themeSourceHref(displayedTheme.id)}
            target="_blank"
            rel="noopener noreferrer"
          >
            View {displayedTheme.name} CSS on GitHub
          </a>
        </figcaption>
      </figure>
    </div>
  );
}
