import { useState } from "react";
import { Slider, View, type TrackThickness } from "density-ui/react";

function ThicknessSlider({ thickness }: { thickness: TrackThickness }) {
  const [value, setValue] = useState<number | readonly number[]>(64);
  return (
    <Slider
      label={thickness}
      thickness={thickness}
      value={value}
      onValueChange={setValue}
    />
  );
}

export default function SliderThicknessExample() {
  return (
    <View padding="md">
      {(["sm", "md", "lg"] as const).map((thickness) => (
        <ThicknessSlider key={thickness} thickness={thickness} />
      ))}
    </View>
  );
}
