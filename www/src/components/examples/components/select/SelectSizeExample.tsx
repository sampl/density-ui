import { useState, type ComponentProps } from "react";
import { Select, View } from "density-ui/react";

const items = [
  { value: "daily", title: "Daily" },
  { value: "weekly", title: "Weekly" },
];

function SizeSelect({ size }: { size: ComponentProps<typeof Select>["size"] }) {
  const [value, setValue] = useState("weekly");
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      items={items}
      onValueChange={updateValue}
      size={size}
      value={value}
    />
  );
}

export default function SelectSizeExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <SizeSelect size="2xs" />
      <SizeSelect size="xs" />
      <SizeSelect size="sm" />
      <SizeSelect size="md" />
      <SizeSelect size="lg" />
      <SizeSelect size="xl" />
      <SizeSelect size="2xl" />
      <SizeSelect size="3xl" />
    </View>
  );
}
