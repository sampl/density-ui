import { useState } from "react";
import { Combobox } from "density-ui/react";

const items = [
  { value: "one", title: "One" },
  { value: "two", title: "Two" },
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
