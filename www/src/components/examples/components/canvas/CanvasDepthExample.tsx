import { Canvas, Label, View } from "density-ui/react";

export default function CanvasDepthExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Canvas depth="1" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Label>Depth 1</Label>
        </View>
      </Canvas>
      <Canvas depth="2" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Label>Depth 2</Label>
        </View>
      </Canvas>
      <Canvas depth="3" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Label>Depth 3</Label>
        </View>
      </Canvas>
      <Canvas depth="4" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Label>Depth 4</Label>
        </View>
      </Canvas>
      <Canvas depth="5" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Label>Depth 5</Label>
        </View>
      </Canvas>
      <Canvas depth="6" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Label>Depth 6</Label>
        </View>
      </Canvas>
      <Canvas depth="7" style={{ inlineSize: 88, blockSize: 80 }}>
        <View>
          <Label>Depth 7</Label>
        </View>
      </Canvas>
    </View>
  );
}
