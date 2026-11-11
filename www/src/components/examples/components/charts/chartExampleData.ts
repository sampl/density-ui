import { densityColors } from "density-ui/core";
import type { ChartColor } from "density-ui/react";

export const requestsByPriority = [
  { label: "P0", value: 8 },
  { label: "P1", value: 19 },
  { label: "P2", value: 31 },
  { label: "P3", value: 24 },
  { label: "P4", value: 13 },
];

export const releaseRisk = [
  { x: 1, y: 18, label: "Core" },
  { x: 2, y: 28, label: "Billing" },
  { x: 3, y: 24, label: "Search" },
  { x: 4, y: 39, label: "Projects" },
  { x: 5, y: 34, label: "Settings" },
  { x: 6, y: 48, label: "Insights" },
];

export const chartColorExamples = (
  [
    "chart-1",
    "chart-2",
    "chart-3",
    "chart-4",
    "chart-5",
    "chart-6",
    "positive",
    "negative",
    "neutral",
    ...densityColors,
  ] as const satisfies readonly ChartColor[]
).map((color) => ({
  color,
  label: color[0].toUpperCase() + color.slice(1).replace("-", " "),
}));
