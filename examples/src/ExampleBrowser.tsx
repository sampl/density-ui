import { useEffect, useState } from "react";
import { Checkbox, Navigation, Select, View } from "density-ui/react";
import { allExamples } from "./examples";

const exampleItems = allExamples.map((example) => ({
  value: example.id,
  label: example.secret ? `${example.title} (Secret)` : example.title,
}));

const navigationItems = exampleItems.map(({ value, label }) => ({
  id: value,
  label,
}));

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
            items={exampleItems}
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
        <Navigation
          aria-label="Examples"
          className="example-sidebar"
          orientation="vertical"
          activeId={selectedExample.id}
          onActiveIdChange={setSelectedExampleId}
          items={navigationItems}
        />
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
