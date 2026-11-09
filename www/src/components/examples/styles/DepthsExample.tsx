import { View } from "density-ui/react";

export default function DepthsExample() {
  return (
    <View align="stretch" gap="sm" padding={true}>
      <View depth={-2}>Depth -2</View>
      <View depth={-1}>Depth -1</View>
      <View depth={0}>Depth 0</View>
      <View depth={1}>Depth 1</View>
      <View depth={2}>Depth 2</View>
    </View>
  );
}
