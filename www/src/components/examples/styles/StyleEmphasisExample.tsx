import { Button, Input, View } from "density-ui/react";

const treatments = [
  { appearance: "filled", emphasis: "primary" },
  { appearance: "filled", emphasis: "secondary" },
  { appearance: "outline", emphasis: "primary" },
  { appearance: "ghost", emphasis: "primary" },
  { appearance: "ghost", emphasis: "secondary" },
  { appearance: "ghost", emphasis: "tertiary" },
] as const;

export default function StyleEmphasisExample() {
  return (
    <View align="stretch" gap="md" padding={false}>
      {treatments.map(({ appearance, emphasis }) => (
        <View
          key={`${emphasis} ${appearance}`}
          align="center"
          gap="md"
          layout="grid"
          padding={false}
          style={{
            gridTemplateColumns: "7rem minmax(0, 1fr) auto",
          }}
        >
          <span data-dn-size="xs">
            {emphasis} {appearance}
          </span>
          <Input
            appearance={appearance}
            emphasis={emphasis}
            placeholder={`${emphasis} ${appearance} input`}
            size="md"
          />
          <Button
            appearance={appearance}
            emphasis={emphasis}
            size="md"
            type="button"
          >
            Button
          </Button>
        </View>
      ))}
    </View>
  );
}
