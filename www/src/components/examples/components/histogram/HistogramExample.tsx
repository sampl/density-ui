import { Histogram } from "density-ui/react";
import { asterLabsVolumeSamples } from "../charts/asterLabsVolumeSeries";

export default function HistogramExample() {
  return (
    <Histogram
      aria-label="Aster Labs intraday volume distribution"
      data={asterLabsVolumeSamples}
    />
  );
}
