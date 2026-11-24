import { Ruler, View } from "density-ui/react";

export default function RulerDepthExample() {
  return (
    <View padding="lg" gap="lg" depth={0}>
      <Ruler
        length={240}
        unitsPerPixel={1}
        depth={-2}
        label="Ruler at depth -2"
      />
      <Ruler
        length={240}
        unitsPerPixel={1}
        depth={-1}
        label="Ruler at depth -1"
      />
      <Ruler
        length={240}
        unitsPerPixel={1}
        depth={0}
        label="Ruler at depth 0"
      />
      <Ruler
        length={240}
        unitsPerPixel={1}
        depth={1}
        label="Ruler at depth 1"
      />
      <Ruler
        length={240}
        unitsPerPixel={1}
        depth={2}
        label="Ruler at depth 2"
      />
    </View>
  );
}
