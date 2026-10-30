import { useState, type ComponentProps } from "react";
import { Toggle, ToggleGroup, View } from "density-ui/react";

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
    >
      <Toggle value="day">Day</Toggle>
      <Toggle value="week">Week</Toggle>
    </ToggleGroup>
  );
}

export default function ToggleGroupSizeExample() {
  return (
    <View>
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
