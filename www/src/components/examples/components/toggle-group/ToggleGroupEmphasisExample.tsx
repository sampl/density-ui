import { useState, type ComponentProps } from "react";
import { ToggleGroup, View } from "density-ui/react";

function EmphasisToggleGroup({
  appearance,
  emphasis,
}: Pick<ComponentProps<typeof ToggleGroup>, "appearance" | "emphasis">) {
  const [value, setValue] = useState(["day"]);

  return (
    <ToggleGroup
      aria-label={`${emphasis} ${appearance} range`}
      appearance={appearance}
      emphasis={emphasis}
      value={value}
      onValueChange={setValue}
      items={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
      ]}
    />
  );
}

export default function ToggleGroupEmphasisExample() {
  return (
    <View padding="md">
      <EmphasisToggleGroup appearance="filled" emphasis="primary" />
      <EmphasisToggleGroup appearance="filled" emphasis="secondary" />
      <EmphasisToggleGroup appearance="outline" emphasis="primary" />
      <EmphasisToggleGroup appearance="ghost" emphasis="primary" />
      <EmphasisToggleGroup appearance="ghost" emphasis="secondary" />
      <EmphasisToggleGroup appearance="ghost" emphasis="tertiary" />
    </View>
  );
}
