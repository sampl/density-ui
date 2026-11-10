import { ChartFrame } from "../../charts/shared/ChartFrame";
import {
  ChartTooltip,
  useChartTooltip,
} from "../../charts/shared/ChartTooltip";
import type {
  ChartColor,
  ChartProps,
  ChartSize,
} from "../../charts/shared/chartTypes";
import "./Heatmap.css";

const HEATMAP_SPARK_HEIGHT = 48;
const GRID_SCALE_BY_SIZE: Record<ChartSize, number> = {
  "2xs": 0.52,
  xs: 0.63,
  sm: 0.74,
  md: 0.84,
  lg: 0.87,
  xl: 0.9,
  "2xl": 0.93,
  "3xl": 0.96,
};
const CELL_FILL = 0.84;

export type HeatmapDatum = {
  /** Zero-based row, measured from the top. */
  row: number;
  /** Zero-based column, measured from the left. */
  column: number;
  /** A finite, nonnegative value that sets the cell's fill opacity. */
  value: number;
  label?: string;
  /** Overrides the chart color with a palette color or the theme warning color. */
  color?: ChartColor | "warning";
};

export type HeatmapProps = ChartProps & {
  data: readonly HeatmapDatum[];
  /** Value rendered at full opacity. Defaults to the largest value in data. */
  maxValue?: number;
};

function getGrid(data: readonly HeatmapDatum[]) {
  let rows = 0;
  let columns = 0;
  let largestValue = 0;
  const positions = new Set<string>();
  for (const { row, column, value } of data) {
    const position = `${row}:${column}`;
    if (
      !Number.isSafeInteger(row) ||
      !Number.isSafeInteger(column) ||
      row < 0 ||
      column < 0 ||
      !Number.isFinite(value) ||
      value < 0 ||
      positions.has(position)
    ) {
      return null;
    }
    positions.add(position);
    rows = Math.max(rows, row + 1);
    columns = Math.max(columns, column + 1);
    largestValue = Math.max(largestValue, value);
  }
  return { rows, columns, largestValue };
}

export function Heatmap({ data, maxValue, ...props }: HeatmapProps) {
  const { tooltip, showTooltip, hideTooltip } = useChartTooltip();
  const grid = getGrid(data);
  const frameProps = { ...props, sparkHeight: HEATMAP_SPARK_HEIGHT };
  if (data.length === 0)
    return <ChartFrame {...frameProps} emptyMessage="No data available." />;
  if (
    grid == null ||
    (maxValue != null && (!Number.isFinite(maxValue) || maxValue <= 0))
  )
    return <ChartFrame {...frameProps} emptyMessage="Chart data is invalid." />;

  const opacityScale = maxValue ?? (grid.largestValue || 1);
  const gridScale = GRID_SCALE_BY_SIZE[props.size ?? "md"];
  return (
    <ChartFrame
      {...frameProps}
      renderChart={({ height, width }) => {
        const pitch =
          Math.min(width / grid.columns, height / grid.rows) * gridScale;
        const side = pitch * CELL_FILL;
        const offsetX = (width - pitch * (grid.columns - 1) - side) / 2;
        const offsetY = (height - pitch * (grid.rows - 1) - side) / 2;

        return (
          <svg
            aria-label={props["aria-label"]}
            className="dn-base-ui-chart-svg"
            role="img"
            viewBox={`0 0 ${width} ${height}`}
          >
            {data.map((datum) => {
              const { row, column } = datum;
              const label =
                datum.label ?? `Row ${row + 1}, column ${column + 1}`;
              const value = datum.value.toLocaleString();
              const square = {
                x: offsetX + column * pitch,
                y: offsetY + row * pitch,
                width: side,
                height: side,
                rx: side * 0.16,
              };
              return (
                <g key={`${row}:${column}`}>
                  <rect
                    {...square}
                    aria-hidden="true"
                    className="dn-base-ui-heatmap-cell-background"
                  />
                  <rect
                    {...square}
                    aria-label={`${label}: ${value}`}
                    className="dn-base-ui-chart-mark dn-base-ui-heatmap-cell"
                    data-dn-chart-color={datum.color}
                    data-dn-chart-mark="heatmap"
                    fillOpacity={Math.min(1, datum.value / opacityScale)}
                    role="img"
                    tabIndex={0}
                    onBlur={hideTooltip}
                    onFocus={(event) => showTooltip({ label, value }, event)}
                    onMouseEnter={(event) =>
                      showTooltip({ label, value }, event)
                    }
                    onMouseLeave={hideTooltip}
                  />
                </g>
              );
            })}
          </svg>
        );
      }}
    >
      <ChartTooltip
        densitySize={props.size}
        emphasis={props.emphasis}
        tooltip={tooltip}
      />
    </ChartFrame>
  );
}
