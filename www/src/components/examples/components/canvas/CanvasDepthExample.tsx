import { Canvas, Text, View } from "density-ui/react";

export default function CanvasDepthExample() {
  return (
    <View orientation="horizontal" padding="none" wrap>
      <Canvas depth={-2} style={{ inlineSize: 88, blockSize: 80 }}>
        <View padding="md">
          <Text>Depth -2</Text>
        </View>
      </Canvas>
      <Canvas depth={-1} style={{ inlineSize: 88, blockSize: 80 }}>
        <View padding="md">
          <Text>Depth -1</Text>
        </View>
      </Canvas>
      <Canvas depth={0} style={{ inlineSize: 88, blockSize: 80 }}>
        <View padding="md">
          <Text>Depth 0</Text>
        </View>
      </Canvas>
      <Canvas depth={1} style={{ inlineSize: 88, blockSize: 80 }}>
        <View padding="md">
          <Text>Depth 1</Text>
        </View>
      </Canvas>
      <Canvas depth={2} style={{ inlineSize: 88, blockSize: 80 }}>
        <View padding="md">
          <Text>Depth 2</Text>
        </View>
      </Canvas>
    </View>
  );
}
