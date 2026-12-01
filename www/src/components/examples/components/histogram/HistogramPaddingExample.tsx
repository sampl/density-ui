import { Histogram } from "density-ui/react";
import { asterLabsVolumeSamples } from "../charts/asterLabsVolumeSeries";

export default function HistogramPaddingExample() {
  return (
    <>
      <Histogram
        subtitle="None padding"
        aria-label="Aster Labs trade volume with none padding"
        data={asterLabsVolumeSamples}
        padding="none"
      />
      <Histogram
        subtitle="Small padding"
        aria-label="Aster Labs trade volume with small padding"
        data={asterLabsVolumeSamples}
        padding="sm"
      />
      <Histogram
        subtitle="Medium padding"
        aria-label="Aster Labs trade volume with medium padding"
        data={asterLabsVolumeSamples}
        padding="md"
      />
      <Histogram
        subtitle="Large padding"
        aria-label="Aster Labs trade volume with large padding"
        data={asterLabsVolumeSamples}
        padding="lg"
      />
    </>
  );
}
