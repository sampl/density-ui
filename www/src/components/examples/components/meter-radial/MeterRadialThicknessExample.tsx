import { MeterRadial, Text, View } from "density-ui/react";

export default function MeterRadialThicknessExample() {
  return (
    <View padding="md" gap="xl" orientation="horizontal" wrap>
      {(["sm", "md", "lg"] as const).map((thickness) => (
        <View key={thickness} width="auto" align="center">
          <Text size="sm">{thickness}</Text>
          <MeterRadial
            aria-label={`${thickness} thickness`}
            thickness={thickness}
            value={64}
          />
        </View>
      ))}
    </View>
  );
}
