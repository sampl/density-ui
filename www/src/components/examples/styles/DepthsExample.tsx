import { View } from "density-ui/react";

export default function DepthsExample() {
  return (
    <View align="stretch" gap="sm" padding="md">
      <View padding="md" depth={-2}>
        Depth -2
      </View>
      <View padding="md" depth={-1}>
        Depth -1
      </View>
      <View padding="md" depth={0}>
        Depth 0
      </View>
      <View padding="md" depth={1}>
        Depth 1
      </View>
      <View padding="md" depth={2}>
        Depth 2
      </View>
    </View>
  );
}
