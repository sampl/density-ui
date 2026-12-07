import { MeterLinear, View } from "density-ui/react";

export default function MeterLinearThicknessExample() {
  return (
    <View padding="md" gap="xl" style={{ width: "100%" }}>
      {(["sm", "md", "lg"] as const).map((thickness) => (
        <MeterLinear
          key={thickness}
          label={thickness}
          thickness={thickness}
          value={64}
        />
      ))}
    </View>
  );
}
