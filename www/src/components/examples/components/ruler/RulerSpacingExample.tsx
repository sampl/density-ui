import { Ruler } from "density-ui/react";

export default function RulerSpacingExample() {
  return (
    <Ruler
      label="Song bars"
      length={240}
      unitsPerPixel={0.05}
      majorStep={4}
      minorDivisions={4}
      formatValue={(beat) => String(1 + beat / 4)}
    />
  );
}
