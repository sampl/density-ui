import { densityDepths } from "density-ui/core";
import { View } from "density-ui/react";

export default function DepthsExample() {
  return (
    <View align="stretch" gap="sm" padding="md">
      {densityDepths.map((depth) => (
        <View key={depth} padding="md" depth={depth}>
          Depth {depth}
        </View>
      ))}
    </View>
  );
}
