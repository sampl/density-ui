import { densityDepths } from "density-ui/core";
import { Skeleton, View } from "density-ui/react";

export default function ViewDepthExample() {
  return (
    <View padding="md">
      {densityDepths.map((depth) => (
        <View key={depth} padding="md" depth={depth}>
          <Skeleton />
        </View>
      ))}
    </View>
  );
}
