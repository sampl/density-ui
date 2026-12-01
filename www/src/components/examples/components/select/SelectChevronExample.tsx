import { useState } from "react";
import { Select, View } from "density-ui/react";

export default function SelectChevronExample() {
  const [value, setValue] = useState<string | null>("weekly");
  const items = [
    { value: "daily", title: "Daily" },
    { value: "weekly", title: "Weekly" },
  ];
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string" || nextValue === null) {
      setValue(nextValue);
    }
  };

  return (
    <View padding="md" orientation="horizontal" wrap>
      <Select
        aria-label="With chevron"
        items={items}
        value={value}
        onValueChange={updateValue}
        showChevron
      />
      <Select
        aria-label="Without chevron"
        items={items}
        value={value}
        onValueChange={updateValue}
        showChevron={false}
      />
    </View>
  );
}
