import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Checkbox, ResizeRail, Select, Text, View } from "density-ui/react";
import { densityThemes, getDensityThemePickerThemes } from "density-ui/theme";
import { mountCoreCatalog } from "./catalog/catalog";
import { readCatalogOutline, type CatalogOutlineEntry } from "./catalogOutline";
import { useSidebarResize } from "./useSidebarResize";

export function CorePreview({
  hostname = window.location.hostname,
}: { hostname?: string } = {}) {
  const pickerThemes = getDensityThemePickerThemes(hostname);
  const themeItems = (["dark", "light"] as const).map((colorMode) => ({
    label: colorMode === "light" ? "Light" : "Dark",
    items: pickerThemes
      .filter((theme) => theme.colorMode === colorMode)
      .map(({ id, name }) => ({ value: id, title: name })),
  }));
  const sidebar = useSidebarResize();
  const [theme, setTheme] = useState(densityThemes[0].id);
  const [debug, setDebug] = useState(false);
  const [outline, setOutline] = useState<CatalogOutlineEntry[]>([]);
  const [activeId, setActiveId] = useState(
    () => window.location.hash.slice(1) || "clickable",
  );
  const [dark, setDark] = useState(
    () => window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false,
  );
  const host = useRef<HTMLDivElement>(null);
  const shellTheme = `density-modern-${dark ? "dark" : "light"}`;

  useLayoutEffect(() => {
    if (!host.current) return;
    const dispose = mountCoreCatalog(host.current);
    const headings = readCatalogOutline(host.current);
    setOutline(headings);
    // Initial fragment navigation may run before these native specimens exist.
    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);
    if (target && host.current.contains(target))
      target.scrollIntoView({ block: "start" });
    return dispose;
  }, []);

  useEffect(() => {
    const update = () =>
      setActiveId(window.location.hash.slice(1) || "clickable");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;
    const update = () => setDark(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // The theme picker portals into the body and should retain the shell palette.
    const previous = document.body.getAttribute("data-dn-theme");
    document.body.setAttribute("data-dn-theme", shellTheme);
    return () => {
      if (previous === null) document.body.removeAttribute("data-dn-theme");
      else document.body.setAttribute("data-dn-theme", previous);
    };
  }, [shellTheme]);

  return (
    <div className="core-preview" data-dn-theme={shellTheme}>
      <View
        padding="md"
        className="core-preview-toolbar"
        role="toolbar"
        aria-label="Core preview controls"
        depth={0}
        size="sm"
        orientation="horizontal"
        align="center"
        gap="none"
        wrap
      >
        <Text as="h1" size="md" title>
          Core CSS preview
        </Text>
        <View
          className="core-preview-controls"
          orientation="horizontal"
          align="center"
          width="auto"
          padding="none"
          gap="sm"
          wrap
        >
          {/* A host-policy change must not reconcile away the rendered theme. */}
          <Select
            key={hostname}
            aria-label="Theme"
            items={themeItems}
            itemToStringLabel={(value) =>
              densityThemes.find(({ id }) => id === value)?.name ??
              String(value ?? "")
            }
            placeholder={
              densityThemes.find(({ id }) => id === theme)?.name ?? theme
            }
            value={
              pickerThemes.some((entry) => entry.id === theme) ? theme : null
            }
            onValueChange={(value) => {
              const selected = densityThemes.find(
                (entry) => entry.id === value,
              );
              if (selected) setTheme(selected.id);
            }}
          />
          <Checkbox title="Debug" checked={debug} onCheckedChange={setDebug} />
        </View>
      </View>
      <div ref={sidebar.workspaceRef} className="core-preview-workspace">
        <aside
          id={sidebar.sidebarId}
          className="core-preview-sidebar"
          style={{ width: sidebar.width }}
          data-dn-depth="-1"
          data-dn-size="sm"
        >
          <nav className="core-preview-nav" aria-label="Core sections">
            <ul>
              {outline.map(({ id, title, children }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    data-dn-clickable=""
                    data-dn-appearance="ghost"
                    data-dn-emphasis="primary"
                    data-selected={activeId === id ? "" : undefined}
                    aria-current={activeId === id ? "location" : undefined}
                  >
                    {title}
                  </a>
                  {children.length > 0 && (
                    <ul>
                      {children.map((child) => (
                        <li key={child.id}>
                          <a
                            href={`#${child.id}`}
                            title={child.title}
                            data-dn-clickable=""
                            data-dn-appearance="ghost"
                            data-dn-emphasis="primary"
                            data-selected={
                              activeId === child.id ? "" : undefined
                            }
                            aria-current={
                              activeId === child.id ? "location" : undefined
                            }
                          >
                            {child.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <ResizeRail
          className="core-preview-sidebar-rail"
          {...sidebar.railProps}
        />
        <main className="core-preview-main" aria-label="Core style catalog">
          <div
            ref={host}
            className="core-catalog"
            data-dn-theme={theme}
            data-dn-depth="0"
            data-dn-size="md"
            data-dn-debug-mode={debug ? "" : undefined}
          />
        </main>
      </div>
    </div>
  );
}
