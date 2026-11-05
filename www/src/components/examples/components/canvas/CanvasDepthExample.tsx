import { Canvas, Text, View } from "density-ui/react";

export default function CanvasDepthExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Canvas depth="1" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Text>Depth 1</Text>
        </View>
      </Canvas>
      <Canvas depth="2" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Text>Depth 2</Text>
        </View>
      </Canvas>
      <Canvas depth="3" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Text>Depth 3</Text>
        </View>
      </Canvas>
      <Canvas depth="4" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Text>Depth 4</Text>
        </View>
      </Canvas>
      <Canvas depth="5" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Text>Depth 5</Text>
        </View>
      </Canvas>
      <Canvas depth="6" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Text>Depth 6</Text>
        </View>
      </Canvas>
      <Canvas depth="7" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Text>Depth 7</Text>
        </View>
      </Canvas>
    </View>
  );
}
