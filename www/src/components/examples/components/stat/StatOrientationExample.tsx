import { Stat, View } from "density-ui/react";
export default function StatOrientationExample() {
  return (
    <View orientation="horizontal" padding={false}>
      <Stat label="Horizontal" orientation="horizontal" value="42" />
      <Stat label="Vertical" orientation="vertical" value="42" />
    </View>
  );
}
