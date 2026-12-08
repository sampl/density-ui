import { densityDepths } from "density-ui/core";
import { View } from "density-ui/react";

export default function KeyConceptsDepthsExample() {
  return (
    <View align="stretch" gap="sm" padding="md">
      {densityDepths.map((depth) => (
        <View
          key={depth}
          align="center"
          depth={depth}
          emphasis="tertiary"
          padding="lg"
        >
          Depth {depth > 0 ? "+" : ""}
          {depth}
        </View>
      ))}
    </View>
  );
}
