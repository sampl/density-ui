import { Ruler } from "density-ui/react";

export default function RulerFormatExample() {
  return (
    <Ruler
      length={240}
      unitsPerPixel={0.05}
      formatValue={(value) => `${value.toFixed(1)}″`}
    />
  );
}
