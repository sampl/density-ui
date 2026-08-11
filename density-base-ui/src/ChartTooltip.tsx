import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";

export type ChartTooltipState = { label: string; x: number; y: number } | null;

export function ChartTooltip({
  densitySize,
  emphasis,
  tooltip,
}: {
  densitySize: DensitySize;
  emphasis: DensityEmphasis;
  tooltip: ChartTooltipState;
}) {
  if (tooltip == null) return null;
  return (
    <div
      className="dn-base-ui-chart-tooltip"
      data-dn-emphasis={emphasis}
      data-dn-presentation="label"
      data-dn-size={densitySize}
      role="status"
      style={{ left: tooltip.x, top: tooltip.y }}
    >
      {tooltip.label}
    </div>
  );
}

export function useChartTooltip() {
  const [tooltip, setTooltip] = React.useState<ChartTooltipState>(null);
  return {
    tooltip,
    hideTooltip: () => setTooltip(null),
    showTooltip: (label: string, event: React.SyntheticEvent<SVGElement>) => {
      const bounds =
        event.currentTarget.ownerSVGElement?.getBoundingClientRect();
      const point = event.currentTarget.getBoundingClientRect();
      setTooltip({
        label,
        x: point.left - (bounds?.left ?? point.left) + point.width / 2,
        y: point.top - (bounds?.top ?? point.top),
      });
    },
  };
}
