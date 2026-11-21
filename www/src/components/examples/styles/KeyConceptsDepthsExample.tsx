import { View } from "density-ui/react";

export default function KeyConceptsDepthsExample() {
  return (
    <View align="stretch" gap="sm" padding={true}>
      <View align="center" depth={-2} emphasis="tertiary" padding="lg">
        Depth -2
      </View>
      <View align="center" depth={-1} emphasis="tertiary" padding="lg">
        Depth -1
      </View>
      <View align="center" depth={0} emphasis="tertiary" padding="lg">
        Depth 0
      </View>
      <View align="center" depth={1} emphasis="tertiary" padding="lg">
        Depth +1
      </View>
      <View align="center" depth={2} emphasis="tertiary" padding="lg">
        Depth +2
      </View>
    </View>
  );
}
