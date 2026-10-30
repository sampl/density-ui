import { Button, Input, View } from "density-ui/react";

const emphasisValues = [
  "primary",
  "secondary",
  "outline",
  "ghost-primary",
  "ghost-secondary",
  "ghost-tertiary",
] as const;

export default function StyleEmphasisExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      {emphasisValues.map((emphasis) => (
        <View
          key={emphasis}
          align="center"
          gap="md"
          layout="grid"
          padding={false}
          style={{
            gridTemplateColumns: "7rem minmax(0, 1fr) auto",
          }}
        >
          <span data-dn-size="xs">{emphasis}</span>
          <Input
            emphasis={emphasis}
            placeholder={`${emphasis} input`}
            size="md"
          />
          <Button emphasis={emphasis} size="md" type="button">
            Button
          </Button>
        </View>
      ))}
    </View>
  );
}
