import { densityDepths } from "density-ui/core";
import { Canvas, Text, View } from "density-ui/react";

export default function CanvasDepthExample() {
  return (
    <View orientation="horizontal" padding="none" wrap>
      {densityDepths.map((depth) => (
        <Canvas
          key={depth}
          depth={depth}
          style={{ inlineSize: 88, blockSize: 80 }}
        >
          <View padding="md">
            <Text>Depth {depth}</Text>
          </View>
        </Canvas>
      ))}
    </View>
  );
}
