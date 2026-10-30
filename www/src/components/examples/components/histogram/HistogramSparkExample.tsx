import { Histogram, View } from "density-ui/react";

const buildDurations = [
  14, 16, 18, 19, 21, 22, 23, 24, 24, 25, 27, 29, 31, 33, 34, 36, 39, 43,
];

export default function HistogramSparkExample() {
  return (
    <View align="start" gap="md" padding={false}>
      <Histogram
        aria-label="Build duration distribution"
        color="neutral"
        data={buildDurations}
        spark
        style={{ width: "160px" }}
      />
    </View>
  );
}
