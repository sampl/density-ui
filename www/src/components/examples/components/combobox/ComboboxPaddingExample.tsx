import { useState } from "react";
import { Combobox, View } from "density-ui/react";

const items = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
];

export default function ComboboxPaddingExample() {
  const [selectedItems, setSelectedItems] = useState<
    Record<string, (typeof items)[number]>
  >({});
  const updateSelectedItem = (paddingState: string, item: unknown) => {
    setSelectedItems((currentItems) => ({
      ...currentItems,
      [paddingState]: item as (typeof items)[number],
    }));
  };

  return (
    <View align="start" gap="md" padding={false}>
      <Combobox
        value={selectedItems.unpadded ?? items[0]}
        onValueChange={(item) => updateSelectedItem("unpadded", item)}
        items={items}
        padding={false}
        placeholder="Search"
      />
      <Combobox
        value={selectedItems.padded ?? items[0]}
        onValueChange={(item) => updateSelectedItem("padded", item)}
        items={items}
        placeholder="Search"
      />
    </View>
  );
}
