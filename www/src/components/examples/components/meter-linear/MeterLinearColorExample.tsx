import { MeterLinear, View } from "density-ui/react";
import { chartColorExamples } from "../charts/chartExampleData";

export default function MeterLinearColorExample() {
  return (
    <View padding="md" gap="xl" style={{ width: "100%" }}>
      {chartColorExamples.map(({ color, label }) => (
        <MeterLinear label={label} color={color} key={color} value={64} />
      ))}
    </View>
  );
}
