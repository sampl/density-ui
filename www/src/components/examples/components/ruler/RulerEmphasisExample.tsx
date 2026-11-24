import { Ruler, View } from "density-ui/react";

export default function RulerEmphasisExample() {
  return (
    <View padding={false} gap="lg">
      <Ruler length={240} unitsPerPixel={1} emphasis="primary" />
      <Ruler length={240} unitsPerPixel={1} emphasis="secondary" />
      <Ruler length={240} unitsPerPixel={1} emphasis="tertiary" />
    </View>
  );
}
