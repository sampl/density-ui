import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Accordion, Input, Select, Switch, Text, View } from "density-ui/react";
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
const themeItems = densityThemes.map(({ id, name }) => ({
  value: id,
  label: name,
}));

export function ThemePreview() {
  const [theme, setTheme] = useState<string>(densityThemes[0].id);
  const [dark, setDark] = useState(true);
  const [query, setQuery] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [openCategories, setOpenCategories] = useState<string[]>([
    categories[0],
  ]);
  const [searchOpenCategories, setSearchOpenCategories] = useState<string[]>(
    [],
  );
  const scope = useRef<HTMLDivElement>(null);
  const themeLabelId = useId();
  const modeHintId = useId();
  const selectedTheme = densityThemes.find((entry) => entry.id === theme)!;
  const supportsDark = selectedTheme.colorModes.includes("dark");
  const mode = dark && supportsDark ? "dark" : "light";
  const visibleColors = filterColors(query);
  const searching = query.trim().length > 0;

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
                    style={{ backgroundColor: `var(${color.name})` }}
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
    // Portalled menus need the same appearance as the preview's local scope.
    const previousTheme = document.body.dataset.dnTheme;
    const previousMode = document.body.dataset.dnColorMode;
    document.body.dataset.dnTheme = theme;
    document.body.dataset.dnColorMode = mode;
    return () => {
      if (previousTheme === undefined) delete document.body.dataset.dnTheme;
      else document.body.dataset.dnTheme = previousTheme;
      if (previousMode === undefined) delete document.body.dataset.dnColorMode;
      else document.body.dataset.dnColorMode = previousMode;
    };
  }, [theme, mode]);

  useLayoutEffect(() => {
    if (!scope.current) return;
    // Read the active CSS definitions, including aliases, rather than duplicating palettes.
    const style = window.getComputedStyle(scope.current);
    setValues(
      Object.fromEntries(
        colors.map(({ name }) => [name, style.getPropertyValue(name).trim()]),
      ),
    );
  }, [theme, mode]);

  return (
    <div
      ref={scope}
      className="theme-preview"
      aria-label="Theme preview"
      data-dn-theme={theme}
      data-dn-color-mode={mode}
      data-dn-size="sm"
    >
      <header className="theme-preview-header">
        <Text as="h1" title size="lg">
          Theme preview
        </Text>
        <View
          orientation="horizontal"
          align="center"
          gap="lg"
          padding={false}
          className="theme-preview-controls"
          style={{ width: "auto" }}
          wrap
        >
          <span id={themeLabelId} hidden>
            Theme
          </span>
          <Select
            aria-labelledby={themeLabelId}
            appearance="filled"
            emphasis="secondary"
            items={themeItems}
            value={theme}
            onValueChange={(value) => {
              const selected = densityThemes.find(
                (entry) => entry.id === value,
              );
              if (!selected) return;
              setTheme(selected.id);
              setDark((current) => {
                const requested = current ? "dark" : "light";
                return (
                  (selected.colorModes.includes(requested)
                    ? requested
                    : selected.colorModes[0]) === "dark"
                );
              });
            }}
          />
          <Switch
            checked={mode === "dark"}
            onCheckedChange={setDark}
            disabled={!supportsDark}
            aria-describedby={!supportsDark ? modeHintId : undefined}
          >
            Dark mode
          </Switch>
          {!supportsDark && (
            <Text id={modeHintId} size="sm">
              {selectedTheme.name} supports light mode only.
            </Text>
          )}
        </View>
      </header>

      <div className="theme-preview-workspace">
        <aside className="theme-color-inventory" aria-label="Theme colors">
          <div className="theme-color-inventory-header">
            <Input
              aria-label="Filter colors"
              placeholder="Filter colors…"
              value={query}
              onValueChange={updateQuery}
              emphasis="secondary"
              size="md"
            />
          </div>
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

        <main
          className="theme-rendered-preview"
          aria-label="Rendered theme preview"
        >
          <ThemeSpecimen />
        </main>
      </div>
    </div>
  );
}
