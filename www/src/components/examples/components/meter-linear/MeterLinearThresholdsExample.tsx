import { MeterLinear, View, type MeterLinearThreshold } from "density-ui/react";

const thresholds: MeterLinearThreshold[] = [
  { from: 0, color: "green" },
  { from: 75, color: "yellow" },
  { from: 95, color: "red" },
];

export default function MeterLinearThresholdsExample() {
  return (
    <View padding="md" gap="xl">
      {[30, 80, 98].map((value) => (
        <MeterLinear
          key={value}
          label="Signal level"
          value={value}
          thresholds={thresholds}
          thickness="lg"
          showValue
        />
      ))}
    </View>
  );
}
