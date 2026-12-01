import { densityColors } from "density-ui/core";
import { Alert, View } from "density-ui/react";

const emphases = ["primary", "secondary", "tertiary"] as const;

export default function AlertColorExample() {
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
        {emphases.map((emphasis) => (
          <span key={emphasis} data-dn-size="xs">
            {emphasis}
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
            gridTemplateColumns: "7rem repeat(3, minmax(0, 1fr))",
            justifyItems: "start",
          }}
        >
          <span data-dn-size="xs">{color}</span>
          {emphases.map((emphasis) => (
            <Alert
              color={color}
              emphasis={emphasis}
              key={emphasis}
              title={<>Status</>}
            />
          ))}
        </View>
      ))}
    </View>
  );
}
