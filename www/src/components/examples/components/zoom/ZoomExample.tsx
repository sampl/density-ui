import { Text, View, Zoom } from "density-ui/react";
import { useState } from "react";

const min = 25;
const max = 100;
const step = 25;

export default function ZoomExample({ slider = false }: { slider?: boolean }) {
  const [value, setValue] = useState(50);

  return (
    <View orientation="horizontal" align="center" padding={false} gap="sm">
      <Zoom
        emphasis="outline"
        slider={slider}
        sliderProps={{
          min,
          max,
          step,
          value,
          onValueChange(next) {
            if (typeof next === "number") setValue(next);
          },
        }}
        zoomInDisabled={value === max}
        zoomOutDisabled={value === min}
        onZoomIn={() => setValue((current) => Math.min(current + step, max))}
        onZoomOut={() => setValue((current) => Math.max(current - step, min))}
      />
      <Text>{value}%</Text>
    </View>
  );
}
