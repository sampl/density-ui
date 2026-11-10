import { Heatmap, type HeatmapDatum } from "density-ui/react";

const weeks = [
  [0, 1, 0, 2, 1, 0, 3],
  [1, 2, 0, 1, 2, 3, 0],
  [0, 2, 1, 3, 2, 0, 1],
  [2, 3, 0, 2, 1, 1, 2],
  [3, 1, 1, 0, 2, 3, 1],
  [2, 1, 3, 2, 0, 2, 1],
  [1, 0, 2, 2, 3, 1, 2],
  [3, 2, 1, 2, 0, 1, 3],
  [0, 2, 1, 3, 1, 2, 0],
  [1, 2, 0, 3, 4, 1, 2],
  [2, 1, 3, 2, 4, 2, 3],
  [0, 2, 2, 4, 3, 2, 3],
  [2, 4, 1, 3, 2, 4, 1],
  [3, 1, 2, 4, 1, 3, 2],
];

export const activityCells = weeks.flatMap((week, column) =>
  week.map((value, row): HeatmapDatum => ({
    row,
    column,
    value,
    label: `Week ${column + 1}, day ${row + 1}`,
  })),
);

export const sparkActivityCells = activityCells.filter(
  (cell) => cell.row === 0,
);

const accentColors = new Map<string, HeatmapDatum["color"]>([
  ["1:1", "warning"],
  ["5:1", "negative"],
  ["4:3", "warning"],
  ["0:4", "negative"],
  ["2:6", "warning"],
  ["5:7", "negative"],
  ["5:8", "warning"],
  ["3:9", "negative"],
  ["3:11", "warning"],
  ["1:12", "warning"],
  ["6:12", "negative"],
]);

export const coloredActivityCells = activityCells.map((cell): HeatmapDatum => ({
  ...cell,
  color: accentColors.get(`${cell.row}:${cell.column}`) ?? "positive",
}));

export default function HeatmapExample() {
  return (
    <Heatmap
      aria-label="Study activity over fourteen weeks"
      data={activityCells}
      height={120}
    />
  );
}
