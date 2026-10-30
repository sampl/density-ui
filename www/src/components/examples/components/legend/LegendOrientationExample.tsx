import { Legend, Separator, View } from "density-ui/react";

export default function LegendOrientationExample() {
  return (
    <View>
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
