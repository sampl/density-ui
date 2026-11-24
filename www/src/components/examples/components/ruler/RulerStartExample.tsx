import { Ruler, View } from "density-ui/react";

export default function RulerStartExample() {
  return (
    <View padding={false} gap="lg">
      <Ruler length={240} unitsPerPixel={1} start={-50} />
      <Ruler length={240} unitsPerPixel={1} start={100} />
    </View>
  );
}
