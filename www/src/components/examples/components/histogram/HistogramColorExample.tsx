import { Histogram, View } from "density-ui/react";
import { chartColorExamples } from "../charts/chartExampleData";

const data = [1, 2, 2, 3, 3, 3, 4, 4, 5];

export default function HistogramColorExample() {
  return (
    <View
      gap="xl"
      layout="grid"
      padding={false}
      style={{
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        width: "100%",
      }}
    >
      {chartColorExamples.map(({ color, label }) => (
        <Histogram
          aria-label={label}
          color={color}
          key={color}
          data={data}
          height={100}
          title={label}
        />
      ))}
    </View>
  );
}
