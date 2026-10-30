import { Histogram, View } from "density-ui/react";
export default function HistogramHeightExample() {
  return (
    <View
      gap="xl"
      layout="grid"
      padding={false}
      style={{
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      <Histogram
        aria-label="120 pixel histogram"
        data={[1, 2, 2, 3, 4]}
        height={120}
        title="120 pixels"
      />
      <Histogram
        aria-label="240 pixel histogram"
        data={[1, 2, 2, 3, 4]}
        height={240}
        title="240 pixels"
      />
    </View>
  );
}
