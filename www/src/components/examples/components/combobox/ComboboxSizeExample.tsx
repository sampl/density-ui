import { useState } from "react";
import { Combobox, View } from "density-ui/react";

const items = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
];

export default function ComboboxSizeExample() {
  const [selectedItems, setSelectedItems] = useState<
    Record<string, (typeof items)[number]>
  >({});
  const updateSelectedItem = (size: string, item: unknown) => {
    setSelectedItems((currentItems) => ({
      ...currentItems,
      [size]: item as (typeof items)[number],
    }));
  };

  return (
    <View align="start" gap="md" padding={false}>
      <Combobox
        value={selectedItems["2xs"] ?? items[0]}
        onValueChange={(item) => updateSelectedItem("2xs", item)}
        items={items}
        size="2xs"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.xs ?? items[0]}
        onValueChange={(item) => updateSelectedItem("xs", item)}
        items={items}
        size="xs"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.sm ?? items[0]}
        onValueChange={(item) => updateSelectedItem("sm", item)}
        items={items}
        size="sm"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.md ?? items[0]}
        onValueChange={(item) => updateSelectedItem("md", item)}
        items={items}
        size="md"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.lg ?? items[0]}
        onValueChange={(item) => updateSelectedItem("lg", item)}
        items={items}
        size="lg"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.xl ?? items[0]}
        onValueChange={(item) => updateSelectedItem("xl", item)}
        items={items}
        size="xl"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems["2xl"] ?? items[0]}
        onValueChange={(item) => updateSelectedItem("2xl", item)}
        items={items}
        size="2xl"
        placeholder="Search"
      />
      <Combobox
        value={selectedItems["3xl"] ?? items[0]}
        onValueChange={(item) => updateSelectedItem("3xl", item)}
        items={items}
        size="3xl"
        placeholder="Search"
      />
    </View>
  );
}
