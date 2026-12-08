import { densityDepths } from "density-ui/core";
import { Skeleton, View } from "density-ui/react";

export default function SkeletonDepthExample() {
  return (
    <View padding="md" border="none" depth={0}>
      {densityDepths.map((depth) => (
        <View key={depth} padding="md" border="none" depth={depth}>
          <Skeleton />
        </View>
      ))}
    </View>
  );
}
