import { useState } from "react";
import { NumberInput } from "density-ui/react";

export default function NumberInputExample() {
  const [width, setWidth] = useState<number | null>(24.5);

  return (
    <NumberInput
      aria-label="Width in pixels"
      value={width}
      onValueChange={setWidth}
      min={0}
      max={100}
      step={0.5}
      childrenEnd="px"
    />
  );
}
