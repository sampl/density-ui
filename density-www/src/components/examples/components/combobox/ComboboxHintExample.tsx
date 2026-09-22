import { useState } from "react";
import { Combobox } from "density-base-ui";

const items = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
];

export default function ComboboxHintExample() {
  const [selectedItem, setSelectedItem] = useState(items[0]);

  return (
    <Combobox
      value={selectedItem}
      onValueChange={(item) => setSelectedItem(item as (typeof items)[number])}
      items={items}
      label="Field label"
      hint="Choose one"
      placeholder="Search"
    />
  );
}
