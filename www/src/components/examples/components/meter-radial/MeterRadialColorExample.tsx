import { MeterRadial, View } from "density-ui/react";
import { chartColorExamples } from "../charts/chartExampleData";

export default function MeterRadialColorExample() {
  return (
    <View padding="md" orientation="horizontal" wrap gap="xl">
      {chartColorExamples.map(({ color, label }) => (
        <MeterRadial
          style={{ width: 120 }}
          label={label}
          color={color}
          key={color}
          value={64}
        />
      ))}
    </View>
  );
}
