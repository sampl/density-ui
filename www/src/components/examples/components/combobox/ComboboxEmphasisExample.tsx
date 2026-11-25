import { useState } from "react";
import { Combobox, View } from "density-ui/react";

const items = [
  { value: "one", title: "One" },
  { value: "two", title: "Two" },
];

export default function ComboboxEmphasisExample() {
  const [selectedItems, setSelectedItems] = useState<
    Record<string, (typeof items)[number]>
  >({});
  const updateSelectedItem = (emphasis: string, item: unknown) => {
    setSelectedItems((currentItems) => ({
      ...currentItems,
      [emphasis]: item as (typeof items)[number],
    }));
  };

  return (
    <View align="start" gap="md" padding={false}>
      <Combobox
        value={selectedItems.primary ?? items[0]}
        onValueChange={(item) => updateSelectedItem("primary", item)}
        items={items}
        emphasis="primary"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.secondary ?? items[0]}
        onValueChange={(item) => updateSelectedItem("secondary", item)}
        items={items}
        emphasis="secondary"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.outline ?? items[0]}
        onValueChange={(item) => updateSelectedItem("outline", item)}
        items={items}
        appearance="outline"
        emphasis="primary"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.ghostPrimary ?? items[0]}
        onValueChange={(item) => updateSelectedItem("ghostPrimary", item)}
        items={items}
        appearance="ghost"
        emphasis="primary"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.ghostSecondary ?? items[0]}
        onValueChange={(item) => updateSelectedItem("ghostSecondary", item)}
        items={items}
        appearance="ghost"
        emphasis="secondary"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.ghostTertiary ?? items[0]}
        onValueChange={(item) => updateSelectedItem("ghostTertiary", item)}
        items={items}
        appearance="ghost"
        emphasis="tertiary"
        placeholder="Search"
      />
    </View>
  );
}
