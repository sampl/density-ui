import { AreaChart, Label, LineChart, Table, View } from "density-ui/react";

import { asterLabsPriceSeries } from "./charts/asterLabsPriceSeries";

const dataSeries = [
  { title: "Users", sparklineStart: 0 },
  { title: "Conversion", sparklineStart: 30 },
  { title: "Revenue", sparklineStart: 60 },
  { title: "Retention", sparklineStart: 90 },
  { title: "Support", sparklineStart: 120 },
];

const tableRows = dataSeries.map(({ sparklineStart, title }) => ({
  title: <Label>{title}</Label>,
  trend: (
    <LineChart
      aria-label={`${title} trend`}
      color="chart-2"
      data={asterLabsPriceSeries.slice(sparklineStart, sparklineStart + 40)}
      spark
      style={{ width: "7rem" }}
      yDomain="data"
    />
  ),
}));

export default function DataVisualizationExample() {
  return (
    <View align="stretch" gap="lg" orientation="horizontal" padding={false}>
      <View padding={false} style={{ flex: "0 1 20rem", minWidth: 0 }}>
        <Table
          dividers
          columns={[
            { key: "title", header: "Metric" },
            { key: "trend", header: "Trend" },
          ]}
          rows={tableRows}
        />
      </View>
      <View padding={false} style={{ flex: "1 1 0", minWidth: 0 }}>
        <AreaChart
          aria-label="Complex data series"
          color="chart-2"
          data={asterLabsPriceSeries}
          height={200}
          size="xs"
          yDomain="data"
        />
      </View>
    </View>
  );
}
