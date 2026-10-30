import {
  Badge,
  Button,
  Indicator,
  Legend,
  LineChart,
  Toolbar,
  View,
} from "density-ui/react";

const semanticColors = [
  undefined,
  "destructive",
  "warning",
  "success",
] as const;

const chartColors = {
  normal: "chart-1",
  destructive: "chart-4",
  warning: "chart-3",
  success: "chart-2",
} as const;

const sparklineData = [
  { x: 0, y: 8 },
  { x: 1, y: 12 },
  { x: 2, y: 10 },
  { x: 3, y: 15 },
  { x: 4, y: 13 },
];

export default function SemanticColorPickerExample() {
  return (
    <View align="stretch" gap="md">
      {semanticColors.map((color) => (
        <Toolbar
          key={color ?? "normal"}
          aria-label={`${color ?? "normal"} status toolbar`}
          childrenStart={
            <View gap="sm" orientation="horizontal" padding={false}>
              <Badge emphasis="outline">
                {color ? (
                  <Indicator aria-hidden="true" color={color} />
                ) : (
                  <Indicator aria-hidden="true" />
                )}
                Badge
              </Badge>
              <Legend
                items={[{ color: color ?? "success", title: "Legend" }]}
              />
              <LineChart
                aria-label={`${color ?? "normal"} trend`}
                color={chartColors[color ?? "normal"]}
                data={sparklineData}
                spark
                style={{ width: "7rem" }}
                yDomain="data"
              />
            </View>
          }
          childrenEnd={
            color ? (
              <Button color={color} type="button">
                Button
              </Button>
            ) : (
              <Button type="button">Button</Button>
            )
          }
        />
      ))}
    </View>
  );
}
