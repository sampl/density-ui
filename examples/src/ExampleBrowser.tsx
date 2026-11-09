import { useEffect, useId, useState } from "react";
import {
  Checkbox,
  getDensityDebugMode,
  Text,
  Navigation,
  Select,
  setDensityDebugMode,
  View,
  type SelectGroup,
} from "density-ui/react";
import { densityThemes } from "density-ui/theme";
import { allExamples } from "./examples";
import { ExamplePreviewFrame } from "./ExamplePreviewFrame";

const themeItems = densityThemes.map(({ id, name }) => ({
  value: id,
  label: name,
}));

const exampleGroups: SelectGroup[] = [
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

function getExampleIdFromUrl() {
  const id =
    typeof window === "undefined"
      ? null
      : new URLSearchParams(window.location.search).get("example");
  return (
    allExamples.find((example) => example.id === id)?.id ?? allExamples[0]?.id
  );
}

export default function ExampleBrowser() {
  const [selectedExampleId, setSelectedExampleId] =
    useState(getExampleIdFromUrl);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [theme, setTheme] = useState(themeItems[0]?.value);
  const [isDebugMode, setIsDebugMode] = useState(getDensityDebugMode);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [frameControls, setFrameControls] = useState<HTMLSpanElement | null>(
    null,
  );
  const modeHintId = useId();
  const themeLabelId = useId();
  const selectedTheme = densityThemes.find((entry) => entry.id === theme)!;
  const supportsDark = selectedTheme.colorModes.includes("dark");
  const mode = isDarkMode && supportsDark ? "dark" : "light";
  const selectedExample = allExamples.find(
    (example) => example.id === selectedExampleId,
  );

  const selectExample = (id: string | undefined) => {
    const example = allExamples.find((example) => example.id === id);
    if (!example) return;

    const url = new URL(window.location.href);
    if (url.searchParams.get("example") !== example.id) {
      url.searchParams.set("example", example.id);
      window.history.pushState(window.history.state, "", url);
    }
    setSelectedExampleId(example.id);
  };

  useEffect(() => {
    const restoreExample = () => {
      setSelectedExampleId(getExampleIdFromUrl());
      setIsPickerOpen(false);
    };
    window.addEventListener("popstate", restoreExample);
    return () => window.removeEventListener("popstate", restoreExample);
  }, []);

  useEffect(() => {
    // The menu is portalled, so hiding its trigger on resize must also close it.
    const closePicker = () => setIsPickerOpen(false);
    window.addEventListener("resize", closePicker);
    return () => window.removeEventListener("resize", closePicker);
  }, []);

  useEffect(() => {
    const originalDebugMode = getDensityDebugMode();
    setDensityDebugMode(isDebugMode);
    return () => setDensityDebugMode(originalDebugMode);
  }, [isDebugMode]);

  if (!selectedExample) {
    return <p>No examples are registered.</p>;
  }

  const SelectedExample = selectedExample.component;

  return (
    <main className="example-browser">
      <View
        aria-label="Example controls"
        className="example-top-bar"
        role="toolbar"
        orientation="horizontal"
        align="center"
        gap="xl"
        padding={false}
      >
        <span className="example-picker">
          <span id="example-picker-label" hidden>
            Example
          </span>
          <Select
            aria-labelledby="example-picker-label"
            items={exampleGroups}
            value={selectedExampleId}
            open={isPickerOpen}
            onOpenChange={setIsPickerOpen}
            onValueChange={(value) => {
              if (typeof value === "string") {
                selectExample(value);
              }
            }}
          />
        </span>
        <Checkbox
          checked={mode === "dark"}
          onCheckedChange={setIsDarkMode}
          disabled={!supportsDark}
          aria-describedby={!supportsDark ? modeHintId : undefined}
        >
          Dark mode
        </Checkbox>
        {!supportsDark && (
          <Text id={modeHintId} size="sm">
            {selectedTheme.name} supports light mode only.
          </Text>
        )}
        <span id={themeLabelId} hidden>
          Theme
        </span>
        <Select
          aria-labelledby={themeLabelId}
          items={themeItems}
          value={theme}
          onValueChange={(value) => {
            const selected = densityThemes.find((entry) => entry.id === value);
            if (!selected) return;
            setTheme(selected.id);
            setIsDarkMode((current) => {
              const requested = current ? "dark" : "light";
              return (
                (selected.colorModes.includes(requested)
                  ? requested
                  : selected.colorModes[0]) === "dark"
              );
            });
          }}
        />
        <Checkbox checked={isDebugMode} onCheckedChange={setIsDebugMode}>
          Debug mode
        </Checkbox>
        <span className="example-frame-controls" ref={setFrameControls} />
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
        <section
          aria-label={selectedExample.title}
          className="example-preview"
          data-dn-color-mode={mode}
          data-dn-theme={theme}
        >
          <ExamplePreviewFrame
            key={selectedExample.id}
            controls={frameControls}
          >
            <SelectedExample />
          </ExamplePreviewFrame>
        </section>
      </div>
    </main>
  );
}
