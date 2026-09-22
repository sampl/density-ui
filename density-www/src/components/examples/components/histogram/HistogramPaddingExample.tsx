import { Histogram } from "density-base-ui";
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
