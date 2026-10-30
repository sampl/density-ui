import { Histogram } from "density-ui/react";
import { asterLabsVolumeSamples } from "../charts/asterLabsVolumeSeries";

export default function HistogramPaddingExample() {
  return (
    <Histogram
      aria-label="Aster Labs trade volume with padding"
      data={asterLabsVolumeSamples}
      padding
    />
  );
}
