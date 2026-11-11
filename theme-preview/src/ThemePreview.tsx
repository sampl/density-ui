import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import type { DensityColorMode } from "density-ui/core";
import {
  Accordion,
  Checkbox,
  Input,
  ResizeRail,
  Select,
  Text,
  Toolbar,
} from "density-ui/react";
import {
  densityDerivedPaletteVariableNames,
  densityThemes,
  densityThemeVariables,
} from "density-ui/theme";
import { ThemeSpecimen } from "./ThemeSpecimen";

const colors = [
  ...densityThemeVariables.filter((variable) => variable.valueType === "color"),
  ...densityDerivedPaletteVariableNames.map((name) => ({
    name,
    category: name.startsWith("--dn-color-chart-") ? "Charts" : "Color",
    description: "Color derived from the current theme palette.",
  })),
];
const categories = [...new Set(colors.map((variable) => variable.category))];
const categoryLabels: Record<string, string> = {
  Color: "General",
  Charts: "Charts",
  "Clickable colors": "Clickable",
  "Semantic clickable colors": "Semantic clickable",
  "Typable colors": "Typable",
};
const filterColors = (query: string) =>
  colors.filter((color) =>
    `${color.name} ${color.category} ${color.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
type ColorMode = DensityColorMode | "system";
const themeOptions = densityThemes.map(({ id, name }) => ({
  value: id,
  label: name,
}));
const colorModeOptions = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] satisfies { value: ColorMode; label: string }[];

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

export function ThemePreview() {
  const [selectedTheme, setSelectedTheme] = useState(densityThemes[0]);
  const [colorMode, setColorMode] = useState<ColorMode>("dark");
  const [isDebugMode, setIsDebugMode] = useState(false);
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false,
  );
  const [query, setQuery] = useState("");
  const [sidebarWidth, setSidebarWidth] = useState<number>();
  const [sidebarSize, setSidebarSize] =
    useState<ReturnType<typeof measureSidebar>>();
  const [values, setValues] = useState<Record<string, string>>({});
  const [openCategories, setOpenCategories] = useState<string[]>([
    categories[0],
  ]);
  const [searchOpenCategories, setSearchOpenCategories] = useState<string[]>(
    [],
  );
  const specimen = useRef<HTMLDivElement>(null);
  const sidebarRail = useRef<HTMLDivElement>(null);
  const sidebarDrag = useRef<{ id: number; x: number; width: number } | null>(
    null,
  );
  const sidebarId = useId();
  const filterId = useId();
  const modeHintId = useId();
  const theme = selectedTheme.id;
  const supportsDark = selectedTheme.colorModes.includes("dark");
  const systemMode = systemDark ? "dark" : "light";
  const mode = colorMode === "system" ? systemMode : colorMode;
  const visibleColors = filterColors(query);
  const searching = query.trim().length > 0;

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

  function updateQuery(nextQuery: string) {
    setQuery(nextQuery);
    if (nextQuery.trim()) {
      // Search expansion is separate so clearing a filter restores the browsing state.
      setSearchOpenCategories(
        [
          ...new Set(filterColors(nextQuery).map((color) => color.category)),
        ].slice(0, 1),
      );
    }
  }

  const colorGroups = categories.flatMap((category) => {
    const entries = visibleColors.filter(
      (color) => color.category === category,
    );
    if (entries.length === 0) return [];
    return [
      {
        id: category,
        label: categoryLabels[category],
        chevronPosition: "start" as const,
        scroll: true,
        content: (
          <ul>
            {entries.map((color) => (
              <li
                key={color.name}
                data-color-token={color.name}
                title={color.description}
              >
                <span className="theme-color-swatch" aria-hidden="true">
                  <span
                    className="theme-color-swatch-fill"
                    style={{ backgroundColor: values[color.name] }}
                  />
                </span>
                <span className="theme-color-details">
                  <code>{color.name}</code>
                  <span className="theme-color-value">
                    {values[color.name] || "Unresolved"}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        ),
      },
    ];
  });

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
    const previousMode = document.body.dataset.dnColorMode;
    document.body.dataset.dnTheme = "density-modern";
    document.body.dataset.dnColorMode = systemMode;
    return () => {
      if (previousTheme === undefined) delete document.body.dataset.dnTheme;
      else document.body.dataset.dnTheme = previousTheme;
      if (previousMode === undefined) delete document.body.dataset.dnColorMode;
      else document.body.dataset.dnColorMode = previousMode;
    };
  }, [systemMode]);

  useLayoutEffect(() => {
    if (!specimen.current) return;
    // Read the active CSS definitions, including aliases, rather than duplicating palettes.
    const style = window.getComputedStyle(specimen.current);
    setValues(
      Object.fromEntries(
        colors.map(({ name }) => [name, style.getPropertyValue(name).trim()]),
      ),
    );
  }, [theme, mode]);

  return (
    <div
      className="theme-preview"
      aria-label="Theme preview"
      data-dn-theme="density-modern"
      data-dn-color-mode={systemMode}
      data-dn-size="sm"
    >
      {/* Keep the Theme, Color mode, and Debug controls aligned with Component Preview and Examples Preview. */}
      <header className="theme-preview-header">
        <Toolbar
          className="theme-preview-toolbar"
          role="toolbar"
          aria-label="Theme preview controls"
          depth={0}
          size="sm"
          childrenStart={
            <>
              <Text as="h1" size="md" title>
                Theme preview
              </Text>
              <div className="theme-preview-filter">
                <Input
                  id={filterId}
                  aria-label="Filter colors"
                  placeholder="Filter colors…"
                  value={query}
                  onValueChange={updateQuery}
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
            </>
          }
          childrenEnd={
            <>
              <Select
                aria-label="Theme"
                items={themeOptions}
                value={theme}
                onValueChange={(value) => {
                  const selected = densityThemes.find(
                    (entry) => entry.id === value,
                  );
                  if (!selected) return;
                  setSelectedTheme(selected);
                  if (!selected.colorModes.includes("dark"))
                    setColorMode("light");
                }}
              />
              <Select
                aria-label="Color mode"
                aria-describedby={!supportsDark ? modeHintId : undefined}
                disabled={!supportsDark}
                items={colorModeOptions}
                value={colorMode}
                onValueChange={(value) => {
                  const selected = colorModeOptions.find(
                    (option) => option.value === value,
                  );
                  if (selected) setColorMode(selected.value);
                }}
              />
              <Checkbox checked={isDebugMode} onCheckedChange={setIsDebugMode}>
                Debug
              </Checkbox>
              {!supportsDark && (
                <Text id={modeHintId} emphasis="secondary">
                  {selectedTheme.name} supports light mode only.
                </Text>
              )}
            </>
          }
        />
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
            <Accordion
              fill
              items={colorGroups}
              multiple={false}
              value={(searching ? searchOpenCategories : openCategories).slice(
                0,
                1,
              )}
              onValueChange={(nextValue) => {
                const setExpanded = searching
                  ? setSearchOpenCategories
                  : setOpenCategories;
                setExpanded(nextValue.slice(0, 1));
              }}
              headerDepth={-1}
              panelDepth={-1}
              panelPadding={false}
              border={false}
            />
            {visibleColors.length === 0 ? (
              <Text emphasis="secondary">No matching colors.</Text>
            ) : null}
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
            data-dn-theme={theme}
            data-dn-color-mode={mode}
            data-dn-debug-mode={isDebugMode ? "" : undefined}
          />
        </main>
      </div>
    </div>
  );
}
