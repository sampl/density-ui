import { useState, type ComponentProps } from "react";
import { ToggleGroup, View } from "density-ui/react";

function SizeToggleGroup({
  size,
}: {
  size: ComponentProps<typeof ToggleGroup>["size"];
}) {
  const [value, setValue] = useState(["day"]);

  return (
    <ToggleGroup
      aria-label={`${size} range`}
      onValueChange={setValue}
      size={size}
      value={value}
      items={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
      ]}
    />
  );
}

export default function ToggleGroupSizeExample() {
  return (
    <View padding="md">
      <SizeToggleGroup size="2xs" />
      <SizeToggleGroup size="xs" />
      <SizeToggleGroup size="sm" />
      <SizeToggleGroup size="md" />
      <SizeToggleGroup size="lg" />
      <SizeToggleGroup size="xl" />
      <SizeToggleGroup size="2xl" />
      <SizeToggleGroup size="3xl" />
    </View>
  );
}
