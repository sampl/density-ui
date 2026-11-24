import { Ruler, View } from "density-ui/react";

export default function RulerSizeExample() {
  return (
    <View padding={false} gap="lg">
      <Ruler length={240} unitsPerPixel={1} size="2xs" />
      <Ruler length={240} unitsPerPixel={1} size="xs" />
      <Ruler length={240} unitsPerPixel={1} size="sm" />
      <Ruler length={240} unitsPerPixel={1} size="md" />
      <Ruler length={240} unitsPerPixel={1} size="lg" />
      <Ruler length={240} unitsPerPixel={1} size="xl" />
      <Ruler length={240} unitsPerPixel={1} size="2xl" />
      <Ruler length={240} unitsPerPixel={1} size="3xl" />
    </View>
  );
}
