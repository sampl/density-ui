import { useState, type ComponentProps } from "react";
import { Select, View } from "density-ui/react";

const items = [
  { value: "daily", title: "Daily" },
  { value: "weekly", title: "Weekly" },
];

function EmphasisSelect({
  appearance,
  emphasis,
}: Pick<ComponentProps<typeof Select>, "appearance" | "emphasis">) {
  const [value, setValue] = useState("weekly");
  const updateValue = (nextValue: unknown) => {
    if (typeof nextValue === "string") {
      setValue(nextValue);
    }
  };

  return (
    <Select
      appearance={appearance}
      emphasis={emphasis}
      items={items}
      onValueChange={updateValue}
      value={value}
    />
  );
}

export default function SelectEmphasisExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <EmphasisSelect appearance="filled" emphasis="primary" />
      <EmphasisSelect appearance="filled" emphasis="secondary" />
      <EmphasisSelect appearance="outline" emphasis="primary" />
      <EmphasisSelect appearance="ghost" emphasis="primary" />
      <EmphasisSelect appearance="ghost" emphasis="secondary" />
      <EmphasisSelect appearance="ghost" emphasis="tertiary" />
    </View>
  );
}
