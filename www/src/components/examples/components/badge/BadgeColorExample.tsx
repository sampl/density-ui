import { Badge, View } from "density-ui/react";

const colors = ["destructive", "warning", "success"] as const;
const treatments = [
  { appearance: "filled", emphasis: "primary" },
  { appearance: "filled", emphasis: "secondary" },
  { appearance: "outline", emphasis: "primary" },
  { appearance: "ghost", emphasis: "primary" },
  { appearance: "ghost", emphasis: "secondary" },
  { appearance: "ghost", emphasis: "tertiary" },
] as const;

export default function BadgeColorExample() {
  return (
    <View align="stretch" gap="md">
      <View
        align="center"
        gap="md"
        layout="grid"
        style={{ gridTemplateColumns: "7rem repeat(6, minmax(0, 1fr))" }}
      >
        <span />
        {treatments.map(({ appearance, emphasis }) => (
          <span key={`${emphasis} ${appearance}`} data-dn-size="xs">
            {emphasis} {appearance}
          </span>
        ))}
      </View>
      {colors.map((color) => (
        <View
          key={color}
          align="center"
          gap="md"
          layout="grid"
          style={{
            gridTemplateColumns: "7rem repeat(6, minmax(0, 1fr))",
            justifyItems: "start",
          }}
        >
          <span data-dn-size="xs">{color}</span>
          {treatments.map(({ appearance, emphasis }) => (
            <Badge
              appearance={appearance}
              color={color}
              emphasis={emphasis}
              key={`${emphasis} ${appearance}`}
            >
              Status
            </Badge>
          ))}
        </View>
      ))}
    </View>
  );
}
