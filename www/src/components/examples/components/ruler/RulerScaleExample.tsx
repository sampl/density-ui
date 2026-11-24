import { Ruler, View } from "density-ui/react";

export default function RulerScaleExample() {
  return (
    <View padding={false} gap="lg">
      <Ruler length={240} unitsPerPixel={0.5} />
      <Ruler length={240} unitsPerPixel={2} />
    </View>
  );
}
