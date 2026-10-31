import { useEffect, useState } from "react";
import {
  Checkbox,
  Label,
  Navigation,
  Select,
  View,
  type SelectGroup,
} from "density-ui/react";
import { allExamples } from "./examples";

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
        >
          <SelectedExample />
        </section>
      </div>
    </main>
  );
}
