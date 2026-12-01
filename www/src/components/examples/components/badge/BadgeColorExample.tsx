import { densityColors } from "density-ui/core";
import { Badge, View } from "density-ui/react";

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
    <View padding="md" align="stretch" gap="md">
      <View
        padding="md"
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
      {densityColors.map((color) => (
        <View
          padding="md"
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
