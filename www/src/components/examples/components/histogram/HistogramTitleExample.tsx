import { Histogram } from "density-ui/react";
export default function HistogramTitleExample() {
  return (
    <Histogram
      aria-label="Response-time distribution"
      data={[1, 2, 2, 3, 4]}
      title="Response times"
      subtitle="Requests from the previous seven days"
    />
  );
}
