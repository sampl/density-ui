import { densityColors } from "density-ui/core";
import { Button, View } from "density-ui/react";

const treatments = [
  { appearance: "filled", emphasis: "primary" },
  { appearance: "filled", emphasis: "secondary" },
  { appearance: "outline", emphasis: "primary" },
] as const;

export default function ButtonColorExample() {
  return (
    <View padding="md" align="stretch" gap="md">
      <View
        padding="md"
        align="center"
        gap="md"
        layout="grid"
        style={{ gridTemplateColumns: "7rem repeat(3, minmax(0, 1fr))" }}
      >
        <span />
        {treatments.map(({ appearance, emphasis }) => (
          <span key={`${appearance}-${emphasis}`} data-dn-size="xs">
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
          style={{ gridTemplateColumns: "7rem repeat(3, minmax(0, 1fr))" }}
        >
          <span data-dn-size="xs">{color}</span>
          {treatments.map(({ appearance, emphasis }) => (
            <Button
              appearance={appearance}
              color={color}
              emphasis={emphasis}
              key={`${appearance}-${emphasis}`}
              type="button"
            >
              Action
            </Button>
          ))}
        </View>
      ))}
    </View>
  );
}
