import { Skeleton, View } from "density-ui/react";

export default function ViewSurfaceExample() {
  return (
    <View
      padding="md"
      aria-label="Project summary"
      border="border"
      depth={1}
      size="lg"
    >
      <Skeleton style={{ width: "100%" }} />
    </View>
  );
}
