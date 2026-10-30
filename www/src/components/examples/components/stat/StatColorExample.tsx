import { Stat, View } from "density-ui/react";

export default function StatColorExample() {
  return (
    <View padding={false}>
      <Stat color="destructive" label="Errors" value="18" unit="open" />
      <Stat color="warning" label="Queue" value="42" unit="jobs" />
      <Stat color="success" label="Uptime" value="99.99" unit="%" />
    </View>
  );
}
