import { Stat, View } from "density-ui/react";

export default function StatEmphasisExample() {
  return (
    <View padding="md">
      <Stat label="Default" value="42" unit="runs" />
      <Stat label="Primary" value="97" unit="%" emphasis="primary" />
      <Stat label="Secondary" value="15" unit="ms" emphasis="secondary" />
    </View>
  );
}
