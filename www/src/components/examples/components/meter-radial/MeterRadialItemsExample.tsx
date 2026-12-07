import { useId } from "react";
import { Legend, MeterRadial, Stat, View } from "density-ui/react";

export default function MeterRadialItemsExample() {
  const breakdownId = useId();
  return (
    <View padding="md" gap="lg" style={{ width: "100%" }}>
      <MeterRadial
        style={{ width: 120 }}
        aria-label="Storage used"
        aria-describedby={breakdownId}
        items={[
          { label: "Apps", value: 35, color: "chart-1" },
          { label: "Photos", value: 25, color: "chart-2" },
          { label: "Documents", value: 10, color: "chart-3" },
        ]}
        valueText="70 GB used of 100 GB capacity"
      >
        <Stat value={70} unit="GB" />
      </MeterRadial>
      <Legend
        id={breakdownId}
        aria-label="Storage breakdown"
        orientation="vertical"
        items={[
          { color: "chart-1", title: "Apps", subtitle: "35 GB" },
          { color: "chart-2", title: "Photos", subtitle: "25 GB" },
          { color: "chart-3", title: "Documents", subtitle: "10 GB" },
        ]}
      />
    </View>
  );
}
