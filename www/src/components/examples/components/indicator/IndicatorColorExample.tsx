import { Indicator, View } from "density-ui/react";

export default function IndicatorColorExample() {
  return (
    <View gap="sm" padding={false}>
      <View align="center" gap="sm" orientation="horizontal" padding={false}>
        <Indicator color="destructive" />
        Failed
      </View>
      <View align="center" gap="sm" orientation="horizontal" padding={false}>
        <Indicator color="warning" />
        Delayed
      </View>
      <View align="center" gap="sm" orientation="horizontal" padding={false}>
        <Indicator color="success" />
        Healthy
      </View>
    </View>
  );
}
