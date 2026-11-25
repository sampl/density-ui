import { useState } from "react";
import { Combobox, Separator, View } from "density-ui/react";

const items = [
  { value: "one", title: "One" },
  { value: "two", title: "Two" },
];

export default function ComboboxFieldOrientationExample() {
  const [verticalItem, setVerticalItem] = useState(items[0]);
  const [horizontalItem, setHorizontalItem] = useState(items[0]);

  return (
    <View align="start" gap="md" padding={false}>
      <Combobox
        value={verticalItem}
        onValueChange={(item) =>
          setVerticalItem(item as (typeof items)[number])
        }
        items={items}
        label="Vertical field"
        hint="The field copy stacks above the input."
        fieldOrientation="vertical"
        placeholder="Search"
      />
      <Separator />
      <Combobox
        value={horizontalItem}
        onValueChange={(item) =>
          setHorizontalItem(item as (typeof items)[number])
        }
        items={items}
        label="Horizontal field"
        hint="The field copy sits beside the input."
        fieldOrientation="horizontal"
        placeholder="Search"
      />
    </View>
  );
}
