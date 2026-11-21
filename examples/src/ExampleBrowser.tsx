import { useEffect, useId, useState } from "react";
import {
  Checkbox,
  getDensityDebugMode,
  Navigation,
  Select,
  setDensityDebugMode,
  Text,
  View,
} from "density-ui/react";
import { densityThemes } from "density-ui/theme";
import { allExamples, type Example } from "./examples";
import { ExamplePreviewFrame } from "./ExamplePreviewFrame";

type ColorMode = "light" | "dark" | "system";

type PreviewSelection = {
  example: Example;
  themeId: string;
  colorMode: ColorMode;
};

const colorModes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];
const themeItems = densityThemes.map(({ id, name }) => ({
  value: id,
  label: name,
}));
const shellTheme = "density-modern";

const exampleGroups = [
  {
    label: "Public",
    items: allExamples
      .filter((example) => !example.secret)
      .map((example) => ({
        value: example.id,
        label: example.title,
      })),
  },
  {
    label: "Secret",
    items: allExamples
      .filter((example) => example.secret)
      .map((example) => ({
        value: example.id,
        label: example.title,
      })),
  },
];

function getExampleFromUrl() {
  const id =
    typeof window === "undefined"
      ? null
      : new URLSearchParams(window.location.search).get("example");
  return allExamples.find((example) => example.id === id) ?? allExamples[0];
}

function getPreviewSelection(
  example: Example | undefined,
  current?: PreviewSelection,
): PreviewSelection | undefined {
  if (!example) return undefined;
  if (current?.example.id === example.id) return current;
  return { example, ...example.defaultTheme };
}

export default function ExampleBrowser() {
  const [selection, setSelection] = useState(() =>
    getPreviewSelection(getExampleFromUrl()),
  );
  const [systemMode, setSystemMode] = useState<"light" | "dark">("light");
  const [isDebugMode, setIsDebugMode] = useState(getDensityDebugMode);
  const [frameControls, setFrameControls] = useState<HTMLSpanElement | null>(
    null,
  );
  const modeHintId = useId();
  const selectExample = (id: string | undefined) => {
    const example = allExamples.find((example) => example.id === id);
    if (!example) return;

    const url = new URL(window.location.href);
    if (url.searchParams.get("example") !== example.id) {
      url.searchParams.set("example", example.id);
      window.history.pushState(window.history.state, "", url);
    }
    setSelection((current) => getPreviewSelection(example, current));
  };

  useEffect(() => {
    const restoreExample = () => {
      const example = getExampleFromUrl();
      setSelection((current) => getPreviewSelection(example, current));
    };
    window.addEventListener("popstate", restoreExample);
    return () => window.removeEventListener("popstate", restoreExample);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!preference) return;

    const updateSystemMode = () =>
      setSystemMode(preference.matches ? "dark" : "light");
    updateSystemMode();
    preference.addEventListener("change", updateSystemMode);
    return () => preference.removeEventListener("change", updateSystemMode);
  }, []);

  useEffect(() => {
    const { body } = document;
    const previousTheme = body.getAttribute("data-dn-theme");
    const previousMode = body.getAttribute("data-dn-color-mode");

    body.setAttribute("data-dn-theme", shellTheme);
    body.setAttribute("data-dn-color-mode", systemMode);

    return () => {
      if (previousTheme === null) body.removeAttribute("data-dn-theme");
      else body.setAttribute("data-dn-theme", previousTheme);
      if (previousMode === null) body.removeAttribute("data-dn-color-mode");
      else body.setAttribute("data-dn-color-mode", previousMode);
    };
  }, [systemMode]);

  useEffect(() => {
    const originalDebugMode = getDensityDebugMode();
    setDensityDebugMode(isDebugMode);
    return () => setDensityDebugMode(originalDebugMode);
  }, [isDebugMode]);

  if (!selection) {
    return <p>No examples are registered.</p>;
  }

  const { example: selectedExample, themeId, colorMode } = selection;
  const selectedTheme =
    densityThemes.find((theme) => theme.id === themeId) ?? densityThemes[0];
  const supportsDark = selectedTheme.colorModes.includes("dark");
  const mode = colorMode === "system" ? systemMode : colorMode;
  const SelectedExample = selectedExample.component;

  return (
    <main className="example-browser" data-dn-depth={-2}>
      {/* Keep the toolbar aligned with Component Preview and Theme Preview when changing the controls. */}
      {/* Let the toolbar slots wrap to separate rows when they no longer fit side by side. */}
      <View
        aria-label="Example controls"
        className="example-top-bar"
        role="toolbar"
        depth={0}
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
          padding={false}
          gap="none"
          wrap
        >
          <Text as="h1" size="md" title>
            Example preview
          </Text>
          <div className="example-picker">
            <Select
              aria-label="Example"
              items={exampleGroups}
              value={selectedExample.id}
              onValueChange={(id) => {
                if (typeof id === "string") selectExample(id);
              }}
            />
          </div>
          <span className="example-frame-controls" ref={setFrameControls} />
        </View>
        <View
          orientation="horizontal"
          align="center"
          width="auto"
          padding={false}
          gap="none"
          wrap
        >
          <Select
            aria-label="Theme"
            items={themeItems}
            value={selectedTheme.id}
            onValueChange={(id) => {
              const theme = densityThemes.find((entry) => entry.id === id);
              if (!theme) return;
              setSelection(
                (current) =>
                  current && {
                    ...current,
                    themeId: theme.id,
                    colorMode: theme.colorModes.includes("dark")
                      ? current.colorMode
                      : "light",
                  },
              );
            }}
          />
          <Select
            aria-label="Color mode"
            items={colorModes}
            value={colorMode}
            onValueChange={(value) => {
              if (value === "light" || value === "dark" || value === "system") {
                setSelection(
                  (current) => current && { ...current, colorMode: value },
                );
              }
            }}
            disabled={!supportsDark}
            aria-describedby={!supportsDark ? modeHintId : undefined}
          />
          {!supportsDark && (
            <Text id={modeHintId}>
              {selectedTheme.name} supports light mode only.
            </Text>
          )}
          <Checkbox checked={isDebugMode} onCheckedChange={setIsDebugMode}>
            Debug
          </Checkbox>
        </View>
      </View>
      <div className="example-workspace">
        <aside aria-label="Examples" className="example-sidebar">
          <View padding={false} gap="xl">
            {exampleGroups.map((group, index) => (
              <View key={index} padding={false}>
                <Text as="h2" id={`example-group-${index}`} title>
                  {group.label}
                </Text>
                <Navigation
                  aria-labelledby={`example-group-${index}`}
                  orientation="vertical"
                  activeId={selectedExample.id}
                  onActiveIdChange={selectExample}
                  items={group.items.map((item) => ({
                    id: item.value,
                    label: item.label,
                  }))}
                />
              </View>
            ))}
          </View>
        </aside>
        <section aria-label={selectedExample.title} className="example-preview">
          <ExamplePreviewFrame
            controls={frameControls}
            theme={selectedTheme.id}
            colorMode={mode}
          >
            <SelectedExample key={selectedExample.id} />
          </ExamplePreviewFrame>
        </section>
      </div>
    </main>
  );
}
