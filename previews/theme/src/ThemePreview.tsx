import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import {
  Checkbox,
  Input,
  ResizeRail,
  Select,
  Text,
  View,
} from "density-ui/react";
import { densityThemes, getDensityThemePickerThemes } from "density-ui/theme";
import omittedOverrides from "virtual:density-theme-color-declarations";
import { ThemeColorTree, themeColors } from "./ThemeColorTree";
import { themeEffects } from "./ThemeEffectsSpecimen";
import { ThemeSpecimen } from "./ThemeSpecimen";

const minimumSidebarWidth = 160;
const maximumSidebarWidth = 560;
const sidebarKeyboardStep = 16;

function measureSidebar(rail: HTMLDivElement) {
  const workspace = rail.parentElement?.getBoundingClientRect();
  const sidebar = rail.previousElementSibling?.getBoundingClientRect();
  if (!workspace?.width || !sidebar?.width) return;
  return {
    width: Math.round(sidebar.width),
    max: Math.min(maximumSidebarWidth, Math.floor(workspace.width * 0.6)),
  };
}

export function ThemePreview({
  hostname = window.location.hostname,
}: { hostname?: string } = {}) {
  const pickerThemes = getDensityThemePickerThemes(hostname);
  const themeOptions = (["dark", "light"] as const).map((colorMode) => ({
    label: colorMode === "light" ? "Light" : "Dark",
    items: pickerThemes
      .filter((theme) => theme.colorMode === colorMode)
      .map(({ id, name }) => ({ value: id, title: name })),
  }));
  const [selectedTheme, setSelectedTheme] = useState(densityThemes[0]);
  const [isDebugMode, setIsDebugMode] = useState(false);
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false,
  );
  const [query, setQuery] = useState("");
  const [sidebarWidth, setSidebarWidth] = useState<number>();
  const [sidebarSize, setSidebarSize] =
    useState<ReturnType<typeof measureSidebar>>();
  const [values, setValues] = useState<Record<string, string>>({});
  const specimen = useRef<HTMLDivElement>(null);
  const sidebarRail = useRef<HTMLDivElement>(null);
  const sidebarDrag = useRef<{ id: number; x: number; width: number } | null>(
    null,
  );
  const sidebarId = useId();
  const filterId = useId();
  const theme = selectedTheme.id;
  const systemMode = systemDark ? "dark" : "light";

  function resizeSidebar(width: number, max: number) {
    const next = Math.min(
      max,
      Math.max(minimumSidebarWidth, Math.round(width)),
    );
    setSidebarWidth(next);
    setSidebarSize({ width: next, max });
  }

  function endSidebarDrag(event: PointerEvent<HTMLDivElement>) {
    if (sidebarDrag.current?.id === event.pointerId) sidebarDrag.current = null;
  }

  useLayoutEffect(() => {
    const rail = sidebarRail.current;
    const sidebar = rail?.previousElementSibling;
    const workspace = rail?.parentElement;
    if (!rail || !sidebar || !workspace) return;
    const update = () => setSidebarSize(measureSidebar(rail));
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(workspace);
    observer.observe(sidebar);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!preference) return;
    const updateSystemMode = () => setSystemDark(preference.matches);
    updateSystemMode();
    preference.addEventListener("change", updateSystemMode);
    return () => preference.removeEventListener("change", updateSystemMode);
  }, []);

  useEffect(() => {
    // Portalled toolbar menus use the shell appearance.
    const previousTheme = document.body.dataset.dnTheme;
    document.body.dataset.dnTheme = `density-modern-${systemMode}`;
    return () => {
      if (previousTheme === undefined) delete document.body.dataset.dnTheme;
      else document.body.dataset.dnTheme = previousTheme;
    };
  }, [systemMode]);

  useLayoutEffect(() => {
    if (!specimen.current) return;
    // Read the active CSS definitions, including aliases, rather than duplicating palettes.
    const style = window.getComputedStyle(specimen.current);
    setValues(
      Object.fromEntries(
        [...themeColors, ...themeEffects].map(({ name }) => [
          name,
          style.getPropertyValue(name).trim(),
        ]),
      ),
    );
  }, [theme]);

  return (
    <div
      className="theme-preview"
      aria-label="Theme preview"
      data-dn-theme={`density-modern-${systemMode}`}
      data-dn-size="sm"
    >
      {/* Keep the Theme and Debug controls aligned with Component Preview and Examples Preview. */}
      <header className="theme-preview-header">
        {/* Let the toolbar slots wrap to separate rows when they no longer fit side by side. */}
        <View
          padding="md"
          className="theme-preview-toolbar"
          role="toolbar"
          aria-label="Theme preview controls"
          depth={0}
          size="sm"
          border="none"
          orientation="horizontal"
          align="center"
          gap="none"
          wrap
        >
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
            wrap
          >
            <Text as="h1" size="md" title>
              Theme preview
            </Text>
            <div className="theme-preview-filter">
              <Input
                id={filterId}
                aria-label="Filter colors"
                placeholder="Filter colors…"
                value={query}
                onValueChange={setQuery}
                emphasis="secondary"
                childrenStart={
                  <label htmlFor={filterId}>
                    <svg
                      width="1em"
                      height="1em"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <circle cx="10.5" cy="10.5" r="6.5" />
                      <path d="m16 16 5 5" />
                    </svg>
                  </label>
                }
              />
            </div>
          </View>
          <View
            orientation="horizontal"
            align="center"
            justify="end"
            width="auto"
            padding="none"
            gap="none"
            wrap
          >
            {/* A host-policy change must not reconcile away the rendered theme. */}
            <Select
              key={hostname}
              aria-label="Theme"
              items={themeOptions}
              itemToStringLabel={(value) =>
                densityThemes.find(({ id }) => id === value)?.name ??
                String(value ?? "")
              }
              placeholder={selectedTheme.name}
              value={
                pickerThemes.some((entry) => entry.id === theme) ? theme : null
              }
              onValueChange={(value) => {
                const selected = densityThemes.find(
                  (entry) => entry.id === value,
                );
                if (!selected) return;
                setSelectedTheme(selected);
              }}
            />
            <Checkbox
              checked={isDebugMode}
              onCheckedChange={setIsDebugMode}
              title={<>Debug</>}
            />
          </View>
        </View>
      </header>

      <div
        className="theme-preview-workspace"
        style={
          sidebarWidth === undefined
            ? undefined
            : {
                gridTemplateColumns: `min(${sidebarWidth}px, 60%) 1px minmax(0, 1fr)`,
              }
        }
      >
        <aside
          id={sidebarId}
          className="theme-color-inventory"
          aria-label="Theme colors"
        >
          <div className="theme-color-groups">
            <ThemeColorTree
              query={query}
              values={values}
              omittedOverrides={omittedOverrides[theme]}
              onQueryChange={setQuery}
            />
          </div>
        </aside>

        <ResizeRail
          ref={sidebarRail}
          className="theme-sidebar-rail"
          role="separator"
          aria-hidden={false}
          aria-label="Resize color sidebar"
          aria-controls={sidebarId}
          aria-orientation="vertical"
          aria-valuemin={minimumSidebarWidth}
          aria-valuemax={sidebarSize?.max}
          aria-valuenow={sidebarSize?.width}
          tabIndex={0}
          onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
              return;
            const size = measureSidebar(event.currentTarget);
            if (!size) return;
            event.preventDefault();
            if (event.key === "Home")
              resizeSidebar(minimumSidebarWidth, size.max);
            else if (event.key === "End") resizeSidebar(size.max, size.max);
            else {
              const delta =
                event.key === "ArrowLeft"
                  ? -sidebarKeyboardStep
                  : sidebarKeyboardStep;
              resizeSidebar(size.width + delta, size.max);
            }
          }}
          onPointerDown={(event) => {
            if (event.button !== 0 || sidebarDrag.current) return;
            const size = measureSidebar(event.currentTarget);
            if (!size) return;
            event.currentTarget.focus();
            event.currentTarget.setPointerCapture(event.pointerId);
            sidebarDrag.current = {
              id: event.pointerId,
              x: event.clientX,
              width: size.width,
            };
          }}
          onPointerMove={(event) => {
            const drag = sidebarDrag.current;
            if (!drag || drag.id !== event.pointerId) return;
            const size = measureSidebar(event.currentTarget);
            if (size)
              resizeSidebar(drag.width + event.clientX - drag.x, size.max);
          }}
          onLostPointerCapture={endSidebarDrag}
          onPointerUp={endSidebarDrag}
          onPointerCancel={endSidebarDrag}
        />

        <main
          className="theme-rendered-preview"
          aria-label="Rendered theme preview"
        >
          <ThemeSpecimen
            ref={specimen}
            effectValues={values}
            data-dn-theme={theme}
            data-dn-debug-mode={isDebugMode ? "" : undefined}
          />
        </main>
      </div>
    </div>
  );
}
