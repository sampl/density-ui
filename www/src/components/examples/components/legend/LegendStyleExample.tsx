import { Legend, View } from "density-ui/react";

export default function LegendStyleExample() {
  return (
    <View>
      <Legend
        items={[{ color: "success", title: "Swatch" }]}
        legendStyle="swatch"
      />
      <Legend items={[{ color: "success", title: "Dot" }]} legendStyle="dot" />
    </View>
  );
}
