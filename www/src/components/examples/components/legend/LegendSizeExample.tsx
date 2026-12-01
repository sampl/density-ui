import { Legend, View } from "density-ui/react";

export default function LegendSizeExample() {
  return (
    <View padding="md" align="start">
      <Legend items={[{ color: "success", title: "2X-Small" }]} size="2xs" />
      <Legend items={[{ color: "success", title: "X-Small" }]} size="xs" />
      <Legend items={[{ color: "success", title: "Small" }]} size="sm" />
      <Legend items={[{ color: "success", title: "Medium" }]} size="md" />
      <Legend items={[{ color: "success", title: "Large" }]} size="lg" />
      <Legend items={[{ color: "success", title: "X-Large" }]} size="xl" />
      <Legend items={[{ color: "success", title: "2X-Large" }]} size="2xl" />
      <Legend items={[{ color: "success", title: "3X-Large" }]} size="3xl" />
    </View>
  );
}
