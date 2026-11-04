import { useEffect, useState } from "react";
import {
  Checkbox,
  getDensityDebugMode,
  Label,
  Navigation,
  Select,
  setDensityDebugMode,
  View,
  type SelectGroup,
} from "density-ui/react";
import { densityThemes } from "density-ui/themes";
import { allExamples } from "./examples";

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

export default function ExampleBrowser() {
  const [selectedExampleId, setSelectedExampleId] = useState<
    string | undefined
  >(allExamples[0]?.id);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [theme, setTheme] = useState(themeItems[0]?.value);
  const [isDebugMode, setIsDebugMode] = useState(getDensityDebugMode);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const selectedExample = allExamples.find(
    (example) => example.id === selectedExampleId,
  );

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
                setSelectedExampleId(value);
              }
            }}
          />
        </span>
        <Checkbox checked={isDarkMode} onCheckedChange={setIsDarkMode}>
          Dark mode
        </Checkbox>
        <Select
          label="Theme"
          fieldOrientation="horizontal"
          items={themeItems}
          value={theme}
          onValueChange={(value) => {
            if (typeof value === "string") {
              setTheme(value);
            }
          }}
        />
        <Checkbox checked={isDebugMode} onCheckedChange={setIsDebugMode}>
          Debug mode
        </Checkbox>
      </View>
      <div className="example-workspace">
        <aside aria-label="Examples" className="example-sidebar">
          <View padding={false} gap="xl">
            {exampleGroups.map((group, index) => (
              <View key={index} padding={false}>
                <Label as="h2" id={`example-group-${index}`} title>
                  {group.label}
                </Label>
                <Navigation
                  aria-labelledby={`example-group-${index}`}
                  orientation="vertical"
                  activeId={selectedExample.id}
                  onActiveIdChange={setSelectedExampleId}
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
          data-dn-color-mode={isDarkMode ? "dark" : "light"}
          data-dn-theme={theme}
        >
          <SelectedExample />
        </section>
      </div>
    </main>
  );
}
