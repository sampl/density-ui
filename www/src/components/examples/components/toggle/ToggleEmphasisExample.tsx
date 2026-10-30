import { useState, type ComponentProps } from "react";
import { Toggle, View } from "density-ui/react";

function EmphasisToggle({
  emphasis,
  children,
}: Pick<ComponentProps<typeof Toggle>, "emphasis" | "children">) {
  const [pressed, setPressed] = useState(true);

  return (
    <Toggle emphasis={emphasis} onPressedChange={setPressed} pressed={pressed}>
      {children}
    </Toggle>
  );
}

export default function ToggleEmphasisExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <EmphasisToggle emphasis="primary">Primary</EmphasisToggle>
      <EmphasisToggle emphasis="secondary">Secondary</EmphasisToggle>
      <EmphasisToggle emphasis="outline">Outline</EmphasisToggle>
      <EmphasisToggle emphasis="ghost-primary">Ghost primary</EmphasisToggle>
      <EmphasisToggle emphasis="ghost-secondary">
        Ghost secondary
      </EmphasisToggle>
      <EmphasisToggle emphasis="ghost-tertiary">Ghost tertiary</EmphasisToggle>
    </View>
  );
}
