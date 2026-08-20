import * as React from "react";
import type { DensitySize } from "density-css/contract";
import { Stat } from "../../Stat/Stat";
import type { ChartEmphasis } from "./chartTypes";

export type ChartTooltipValue = {
  label?: string;
  unit?: string;
  value: string;
};

export type ChartTooltipState =
  (ChartTooltipValue & { x: number; y: number }) | null;

export function ChartTooltip({
  densitySize,
  emphasis,
  tooltip,
}: {
  densitySize?: DensitySize;
  emphasis?: ChartEmphasis;
  tooltip: ChartTooltipState;
}) {
  if (tooltip == null) return null;
  const statEmphasis =
    emphasis === "primary" || emphasis === "secondary" ? emphasis : undefined;
  return (
    <div
      className="dn-base-ui-chart-tooltip"
      data-dn-emphasis={emphasis}
      data-dn-presentation="label"
      data-dn-size={densitySize}
      role="status"
      style={{ left: tooltip.x, top: tooltip.y }}
    >
      <Stat
        emphasis={statEmphasis}
        label={tooltip.label}
        orientation="vertical"
        size={densitySize}
        unit={tooltip.unit}
        value={tooltip.value}
      />
    </div>
  );
}

export function useChartTooltip() {
  const [tooltip, setTooltip] = React.useState<ChartTooltipState>(null);
  return {
    tooltip,
    hideTooltip: () => setTooltip(null),
    showTooltip: (
      value: ChartTooltipValue,
      event: React.SyntheticEvent<SVGElement>,
    ) => {
      const bounds =
        event.currentTarget.ownerSVGElement?.getBoundingClientRect();
      const point = event.currentTarget.getBoundingClientRect();
      setTooltip({
        ...value,
        x: point.left - (bounds?.left ?? point.left) + point.width / 2,
        y: point.top - (bounds?.top ?? point.top),
      });
    },
  };
}
