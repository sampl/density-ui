/**
 * Shared tick-budget helpers so every chart axis derives its tick density
 * from measured pixel space instead of a hardcoded count.
 */
export const CHART_TICK_SPACING_PX = 64;

export function getTickCount(
  pixelSize: number,
  targetSpacingPx: number = CHART_TICK_SPACING_PX,
): number {
  return Math.max(2, Math.round(pixelSize / targetSpacingPx));
}

/** Thins a categorical domain to fit the measured size, always keeping the first and last values. */
export function getCategoricalTickValues<T>(
  domain: T[],
  pixelSize: number,
  minLabelSpacingPx: number = CHART_TICK_SPACING_PX,
): T[] {
  const maxLabels = Math.max(2, Math.floor(pixelSize / minLabelSpacingPx));
  if (domain.length <= maxLabels) return domain;

  const lastIndex = domain.length - 1;
  const step = lastIndex / (maxLabels - 1);
  const indices = new Set<number>();
  for (let i = 0; i < maxLabels; i++) indices.add(Math.round(i * step));
  return Array.from(indices)
    .sort((a, b) => a - b)
    .map((index) => domain[index] as T);
}
