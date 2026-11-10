import type { CSSProperties } from "react";
import {
  Avatar,
  Badge,
  BarChart,
  Indicator,
  Table,
  Text,
  View,
} from "density-ui/react";

const colors = [
  { label: "Normal", color: undefined, chartColor: "chart-1" },
  { label: "Destructive", color: "destructive", chartColor: "negative" },
  { label: "Warning", color: "warning", chartColor: "chart-3" },
  { label: "Success", color: "success", chartColor: "positive" },
] as const;

const sparklineData = [
  8, 12, 10, 15, 13, 17, 14, 13, 18, 16, 21, 17, 19, 16, 22, 20, 24, 21,
].map((value, index) => ({ label: `Day ${index + 1}`, value }));

const sparklineStyle = { width: "7rem" };
// The chart palette has no warning slot, so this demo scopes the theme's warning color to one series.
const warningSparklineStyle = {
  ...sparklineStyle,
  "--dn-color-chart-series-3": "var(--dn-color-warning)",
} as CSSProperties;

export default function SemanticColorComparisonExample() {
  return (
    <Table
      dividers
      columns={[
        { key: "color", header: "Color" },
        { key: "name", header: "Name" },
        { key: "badge", header: "Badge" },
        { key: "text", header: "Text" },
        { key: "chart", header: "Bar chart" },
      ]}
      rows={colors.map(({ label, color, chartColor }) => ({
        color: (
          <View
            align="center"
            gap="sm"
            orientation="horizontal"
            padding={false}
          >
            <Indicator color={color} indicatorStyle="swatch" />
            <Text>{label}</Text>
          </View>
        ),
        name: (
          <Avatar
            alt="Maya Chen"
            aria-label="Maya Chen"
            fallback="MC"
            color={color}
            role="img"
            size="lg"
          />
        ),
        badge: (
          <Badge color={color} appearance="outline" emphasis="primary">
            Status
          </Badge>
        ),
        text: { content: "Foo bar", color },
        chart: (
          <BarChart
            aria-label={`${label} sample trend`}
            color={chartColor}
            data={sparklineData}
            spark
            padding={false}
            style={color === "warning" ? warningSparklineStyle : sparklineStyle}
          />
        ),
      }))}
    />
  );
}
