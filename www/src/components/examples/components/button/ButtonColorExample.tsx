import { Button, View } from "density-ui/react";

const colors = ["destructive", "warning", "success"] as const;
const treatments = [
  { appearance: "filled", emphasis: "primary" },
  { appearance: "filled", emphasis: "secondary" },
  { appearance: "outline", emphasis: "primary" },
] as const;

export default function ButtonColorExample() {
  return (
    <View align="stretch" gap="md">
      <View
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
      {colors.map((color) => (
        <View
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
