import { Ruler, View } from "density-ui/react";

export default function RulerLengthExample() {
  return (
    <View padding={false} gap="lg">
      <Ruler length={160} unitsPerPixel={1} />
      <Ruler length={240} unitsPerPixel={1} />
    </View>
  );
}
