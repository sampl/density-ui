import { densityDepths } from "density-ui/core";
import { Ruler, View } from "density-ui/react";

export default function RulerDepthExample() {
  return (
    <View padding="lg" gap="lg" depth={0}>
      {densityDepths.map((depth) => (
        <Ruler
          key={depth}
          length={240}
          unitsPerPixel={1}
          depth={depth}
          label={`Ruler at depth ${depth}`}
        />
      ))}
    </View>
  );
}
