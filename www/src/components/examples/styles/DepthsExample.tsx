import { View } from "density-ui/react";

export default function DepthsExample() {
  return (
    <View align="stretch" gap="sm" padding={true}>
      <View depth="1">Depth 1</View>
      <View depth="2">Depth 2</View>
      <View depth="3">Depth 3</View>
      <View depth="4">Depth 4</View>
      <View depth="5">Depth 5</View>
      <View depth="6">Depth 6</View>
      <View depth="7">Depth 7</View>
    </View>
  );
}
