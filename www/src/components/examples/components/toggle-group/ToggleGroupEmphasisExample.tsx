import { useState, type ComponentProps } from "react";
import { ToggleGroup, View } from "density-ui/react";

function EmphasisToggleGroup({
  emphasis,
}: Pick<ComponentProps<typeof ToggleGroup>, "emphasis">) {
  const [value, setValue] = useState(["day"]);

  return (
    <ToggleGroup
      aria-label={`${emphasis} range`}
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
    <View>
      <EmphasisToggleGroup emphasis="primary" />
      <EmphasisToggleGroup emphasis="secondary" />
      <EmphasisToggleGroup emphasis="outline" />
      <EmphasisToggleGroup emphasis="ghost-primary" />
      <EmphasisToggleGroup emphasis="ghost-secondary" />
      <EmphasisToggleGroup emphasis="ghost-tertiary" />
    </View>
  );
}
