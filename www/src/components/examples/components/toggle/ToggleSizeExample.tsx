import { useState, type ComponentProps } from "react";
import { Toggle, View } from "density-ui/react";

function SizeToggle({ size }: { size: ComponentProps<typeof Toggle>["size"] }) {
  const [pressed, setPressed] = useState(true);

  return (
    <Toggle onPressedChange={setPressed} pressed={pressed} size={size}>
      {size}
    </Toggle>
  );
}

export default function ToggleSizeExample() {
  return (
    <View align="center" orientation="horizontal" padding={false} wrap>
      <SizeToggle size="2xs" />
      <SizeToggle size="xs" />
      <SizeToggle size="sm" />
      <SizeToggle size="md" />
      <SizeToggle size="lg" />
      <SizeToggle size="xl" />
      <SizeToggle size="2xl" />
      <SizeToggle size="3xl" />
    </View>
  );
}
