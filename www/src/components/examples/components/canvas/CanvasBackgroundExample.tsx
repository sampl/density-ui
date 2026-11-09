import { Canvas, View } from "density-ui/react";

export default function CanvasBackgroundExample() {
  return (
    <View orientation="horizontal" padding={false} wrap>
      <Canvas
        role="img"
        aria-label="Plain background"
        background={null}
        depth={-1}
        style={{ inlineSize: 144, blockSize: 112 }}
      />
      <Canvas
        role="img"
        aria-label="Dotted background"
        background="dots"
        depth={-1}
        style={{ inlineSize: 144, blockSize: 112 }}
      />
      <Canvas
        role="img"
        aria-label="Grid background"
        background="grid"
        depth={-1}
        style={{ inlineSize: 144, blockSize: 112 }}
      />
    </View>
  );
}
