import { forwardRef, type CSSProperties, type PointerEvent } from "react";
import type {
  DensityDepth,
  DensityEmphasis,
  DensitySize,
} from "../../../core/index";
import "./Ruler.css";

export type RulerProps = {
  length: number;
  unitsPerPixel: number;
  start?: number;
  orientation?: "horizontal" | "vertical";
  unit?: string;
  formatValue?: (value: number) => string;
  cursor?: number | null;
  onCursorChange?: (value: number | null) => void;
  label?: string;
  size?: DensitySize;
  emphasis?: DensityEmphasis;
  depth?: DensityDepth;
  className?: string;
  style?: CSSProperties;
};

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumSignificantDigits: 12,
});

function geometry(length: number, scale: number, start: number) {
  const end = start + length * scale;
  if (
    length <= 0 ||
    scale <= 0 ||
    ![length, scale, start, end].every(Number.isFinite) ||
    end <= start
  )
    return null;
  const target = scale * 60;
  const magnitude = 10 ** Math.floor(Math.log10(target));
  const ratio = target / magnitude;
  const major =
    magnitude * (ratio <= 1 ? 1 : ratio <= 2 ? 2 : ratio <= 5 ? 5 : 10);
  const minor = major / 5;
  if (!Number.isFinite(major) || minor <= 0) return null;
  const first = Math.ceil(start / minor);
  if (
    !Number.isSafeInteger(first) ||
    !Number.isSafeInteger(Math.floor(end / minor))
  )
    return null;
  const count = Math.min(2000, Math.floor(end / minor) - first + 1);
  const ticks = Array.from({ length: Math.max(0, count) }, (_, index) => {
    const tick = first + index;
    const value = Number((tick * minor).toPrecision(12));
    return { value, position: (value - start) / scale, major: tick % 5 === 0 };
  });
  return { ticks, end };
}

export const Ruler = forwardRef<HTMLDivElement, RulerProps>(function Ruler(
  {
    length,
    unitsPerPixel,
    start = 0,
    orientation = "horizontal",
    unit,
    formatValue,
    cursor,
    onCursorChange,
    label = "Ruler",
    size,
    emphasis,
    depth,
    className,
    style,
  },
  ref,
) {
  const layout = geometry(length, unitsPerPixel, start);
  if (!layout) return null;
  const { ticks, end } = layout;
  const horizontal = orientation === "horizontal";
  const format = (value: number) =>
    formatValue
      ? formatValue(value)
      : `${numberFormat.format(value)}${unit ?? ""}`;

  function movePointer(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const position = horizontal
      ? event.clientX - bounds.left
      : event.clientY - bounds.top;
    onCursorChange?.(
      start + Math.min(length, Math.max(0, position)) * unitsPerPixel,
    );
  }

  return (
    <div
      ref={ref}
      className={["dn-base-ui-ruler", className].filter(Boolean).join(" ")}
      data-orientation={orientation}
      data-dn-size={size}
      data-dn-emphasis={emphasis}
      data-dn-depth={depth}
      role="group"
      aria-label={label}
      style={{ ...style, [horizontal ? "width" : "height"]: length }}
      onPointerMove={movePointer}
      onPointerEnter={movePointer}
      onPointerLeave={() => onCursorChange?.(null)}
    >
      <svg aria-hidden="true">
        {ticks.map((tick) => (
          <g key={tick.value}>
            <line
              data-ruler-tick={tick.major ? "major" : "minor"}
              data-value={tick.value}
              x1={horizontal ? tick.position : tick.major ? "60%" : "80%"}
              x2={horizontal ? tick.position : "100%"}
              y1={horizontal ? (tick.major ? "60%" : "80%") : tick.position}
              y2={horizontal ? "100%" : tick.position}
            />
            {tick.major && (
              <text
                x={horizontal ? tick.position + 3 : "35%"}
                y={horizontal ? "35%" : tick.position + 3}
                dominantBaseline="middle"
              >
                {format(tick.value)}
              </text>
            )}
          </g>
        ))}
      </svg>
      {typeof cursor === "number" &&
        Number.isFinite(cursor) &&
        cursor >= start &&
        cursor <= end && (
          <span
            className="dn-base-ui-ruler-cursor"
            aria-hidden="true"
            style={{
              [horizontal ? "left" : "top"]: (cursor - start) / unitsPerPixel,
            }}
          />
        )}
    </div>
  );
});
