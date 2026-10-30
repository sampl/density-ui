export type ChartPoint = {
  x: number;
  y: number;
};

export function formatPoints(points: readonly ChartPoint[]) {
  return points.map(({ x, y }) => `${x},${y}`).join(" ");
}

export function formatAreaPoints(
  points: readonly ChartPoint[],
  baselineY: number,
) {
  const firstPoint = points[0];
  const lastPoint = points.at(-1);

  if (!firstPoint || !lastPoint) {
    return "";
  }

  return formatPoints([
    ...points,
    { x: lastPoint.x, y: baselineY },
    { x: firstPoint.x, y: baselineY },
  ]);
}

export function getBarX(
  index: number,
  x: number,
  barWidth: number,
  gap: number,
) {
  return x + index * (barWidth + gap);
}

export function getBarY(value: number, baselineY: number) {
  return baselineY - value;
}
