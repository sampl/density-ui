import { useState } from "react";
import { Combobox } from "density-base-ui";

const items = [
  { value: "one", label: "One" },
  { value: "two", label: "Two" },
];

export default function ComboboxErrorExample() {
  const [selectedItem, setSelectedItem] = useState(items[0]);

  return (
    <Combobox
      value={selectedItem}
      onValueChange={(item) => setSelectedItem(item as (typeof items)[number])}
      errorMessage="Choose a project owner."
      hint="Choose one."
      items={items}
      label="Project owner"
      placeholder="Search"
    />
  );
}
