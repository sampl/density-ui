import { Ruler, View } from "density-ui/react";

export default function RulerOrientationExample() {
  return (
    <View padding={false} gap="lg" align="start">
      <Ruler
        length={240}
        unitsPerPixel={1}
        orientation="horizontal"
        label="Horizontal document ruler"
      />
      <Ruler
        length={160}
        unitsPerPixel={1}
        orientation="vertical"
        label="Vertical document ruler"
      />
    </View>
  );
}
