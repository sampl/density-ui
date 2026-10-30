import { useState, type ComponentProps } from "react";
import { Select, View } from "density-ui/react";

const items = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
];

function EmphasisSelect({
  emphasis,
}: {
  emphasis: ComponentProps<typeof Select>["emphasis"];
}) {
  const [value, setValue] = useState("weekly");
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      emphasis={emphasis}
      items={items}
      onValueChange={updateValue}
      value={value}
    />
  );
}

export default function SelectEmphasisExample() {
  return (
    <View orientation="horizontal" padding={false}>
      <EmphasisSelect emphasis="primary" />
      <EmphasisSelect emphasis="secondary" />
      <EmphasisSelect emphasis="outline" />
      <EmphasisSelect emphasis="ghost-primary" />
      <EmphasisSelect emphasis="ghost-secondary" />
      <EmphasisSelect emphasis="ghost-tertiary" />
    </View>
  );
}
