import { MeterLinear, View } from "density-ui/react";

export default function MeterLinearOrientationExample() {
  return (
    <View
      orientation="horizontal"
      gap="none"
      padding="none"
      style={{ height: 180 }}
    >
      <View
        align="center"
        justify="center"
        padding="none"
        style={{ flex: 1, minWidth: 0 }}
      >
        <View padding="md">
          <MeterLinear
            aria-label="Horizontal"
            orientation="horizontal"
            value={64}
          />
        </View>
      </View>
      <View
        align="center"
        justify="center"
        padding="none"
        style={{ flex: 1, minWidth: 0 }}
      >
        <MeterLinear
          aria-label="Vertical"
          orientation="vertical"
          value={64}
          style={{ height: 180 }}
        />
      </View>
    </View>
  );
}
