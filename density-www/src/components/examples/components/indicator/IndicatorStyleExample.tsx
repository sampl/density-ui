import { Indicator, View } from "density-base-ui";

export default function IndicatorStyleExample() {
  return (
    <View align="center" gap="md" orientation="horizontal" padding={false}>
      <Indicator color="success" indicatorStyle="dot" size="lg" />
      Dot
      <Indicator color="success" indicatorStyle="swatch" size="lg" />
      Swatch
    </View>
  );
}
