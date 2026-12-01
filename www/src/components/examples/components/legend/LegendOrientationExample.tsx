import { Legend, Separator, View } from "density-ui/react";

export default function LegendOrientationExample() {
  return (
    <View padding="md">
      <Legend
        items={[
          { color: "success", title: "Revenue" },
          { color: "warning", title: "Expenses" },
        ]}
        orientation="horizontal"
      />
      <Separator />
      <Legend
        items={[
          { color: "success", title: "Revenue" },
          { color: "warning", title: "Expenses" },
        ]}
        orientation="vertical"
      />
    </View>
  );
}
