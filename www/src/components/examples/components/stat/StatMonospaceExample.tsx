import { Stat, View } from "density-ui/react";
export default function StatMonospaceExample() {
  return (
    <View orientation="horizontal" padding="none">
      <Stat label="Revenue" value="$42,384" />
      <Stat label="Revenue" monospace value="$42,384" />
    </View>
  );
}
