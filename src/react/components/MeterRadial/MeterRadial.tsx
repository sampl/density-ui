import * as React from "react";
import type { DensitySize } from "../../../core/index";
import { getChartColor } from "../../charts/shared/chartColors";
import {
  getMeterReading,
  MeterFrame,
  type MeterCommonProps,
  type MeterReadingProps,
} from "../MeterLinear/meterShared";

export type MeterRadialSize = DensitySize | "3xs" | "4xs" | "5xs";

export type MeterRadialProps = Omit<MeterCommonProps, "size"> &
  MeterReadingProps & {
    size?: MeterRadialSize;
    sweepAngle?: number;
    children?: React.ReactNode;
  };

function pointAt(angle: number) {
  const radians = (angle * Math.PI) / 180;
  return [
    Math.round((60 + 50 * Math.sin(radians)) * 1e6) / 1e6,
    Math.round((60 - 50 * Math.cos(radians)) * 1e6) / 1e6,
  ].join(" ");
}

function arcPath(start: number, sweep: number): string {
  if (sweep <= 0) return "";
  if (sweep >= 360) {
    return `M ${pointAt(start)} A 50 50 0 1 1 ${pointAt(start + 180)} A 50 50 0 1 1 ${pointAt(start + 360)}`;
  }
  return `M ${pointAt(start)} A 50 50 0 ${sweep > 180 ? 1 : 0} 1 ${pointAt(start + sweep)}`;
}

export const MeterRadial = React.forwardRef<HTMLDivElement, MeterRadialProps>(
  function MeterRadial(
    {
      value,
      items,
      min,
      max,
      segments,
      color,
      sweepAngle = 360,
      children,
      ...props
    },
    ref,
  ) {
    const reading = getMeterReading(
      items ? { items, max } : { value: value!, min, max, segments, color },
    );
    const sweep = Number.isFinite(sweepAngle)
      ? Math.min(360, Math.max(0, sweepAngle))
      : 360;
    const start = sweep === 360 ? 0 : 360 - sweep / 2;
    const blockAngle = sweep / reading.segments;
    const gap = reading.segments > 1 ? Math.min(3, blockAngle * 0.3) : 0;
    const closedStack =
      reading.items &&
      reading.fills.length > 1 &&
      sweep === 360 &&
      reading.value >= reading.max;
    return (
      <MeterFrame
        {...props}
        reading={reading}
        meterRef={ref}
        radial
        center={children}
        visual={
          <svg
            aria-hidden="true"
            className="dn-base-ui-meter-ring"
            viewBox="0 0 120 120"
          >
            {Array.from({ length: reading.segments }, (_, index) => {
              const blockStart = (index * 100) / reading.segments;
              const blockSize = 100 / reading.segments;
              const angle = start + index * blockAngle + gap / 2;
              const angleSize = blockAngle - gap;
              return (
                <React.Fragment key={index}>
                  <path
                    className="dn-base-ui-meter-ring-track"
                    data-dn-meter-track=""
                    aria-hidden="true"
                    d={arcPath(angle, angleSize)}
                  />
                  {reading.fills.map((fill, fillIndex) => {
                    const fillStart = Math.max(fill.start, blockStart);
                    const fillEnd = Math.min(
                      fill.start + fill.amount,
                      blockStart + blockSize,
                    );
                    if (fillEnd <= fillStart) return null;
                    const amount = ((fillEnd - fillStart) / blockSize) * 100;
                    const fillAngle = (amount / 100) * angleSize;
                    // Only category boundaries create gaps; partial readings
                    // retain their starting and ending positions on the scale.
                    const trim = reading.items ? Math.min(1, fillAngle / 4) : 0;
                    const trimStart = fillIndex > 0 || closedStack ? trim : 0;
                    const trimEnd =
                      fillIndex < reading.fills.length - 1 || closedStack
                        ? trim
                        : 0;
                    return (
                      <path
                        key={fillIndex}
                        className="dn-base-ui-meter-ring-fill"
                        data-dn-meter-fill=""
                        data-dn-meter-amount={amount}
                        d={arcPath(
                          angle +
                            ((fillStart - blockStart) / blockSize) * angleSize +
                            trimStart,
                          fillAngle - trimStart - trimEnd,
                        )}
                        style={{ stroke: getChartColor(fill.color) }}
                      />
                    );
                  })}
                </React.Fragment>
              );
            })}
          </svg>
        }
      />
    );
  },
);

MeterRadial.displayName = "MeterRadial";
