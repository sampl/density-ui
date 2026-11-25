import { useState } from "react";
import { Combobox } from "density-ui/react";

const items = [
  { value: "one", title: "One" },
  { value: "two", title: "Two" },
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
