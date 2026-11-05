import { Button, Input, Text, View } from "density-ui/react";

const emphasisLevels = [
  "primary",
  "secondary",
  "outline",
  "ghost-secondary",
  "ghost-tertiary",
] as const;

export default function InheritedEmphasisScopeExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      {emphasisLevels.map((emphasis) => (
        <View
          key={emphasis}
          align="center"
          emphasis={emphasis}
          gap="sm"
          orientation="horizontal"
          padding={true}
        >
          <Text style={{ whiteSpace: "nowrap" }}>Text label</Text>
          <Input
            aria-label={`${emphasis} text input`}
            defaultValue="Text input"
          />
          <Button type="button">Button</Button>
        </View>
      ))}
    </View>
  );
}
