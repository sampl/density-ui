import * as React from "react";
import { getChartColor } from "../../charts/shared/chartColors";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import type { ChartColor } from "../../charts/shared/chartTypes";
import {
  getMeterReading,
  MeterFrame,
  type MeterCommonProps,
  type MeterReading,
  type MeterReadingProps,
} from "./meterShared";

export type { MeterItem } from "./meterShared";
export type MeterColor = ChartColor;
export type MeterEmphasis = DensityEmphasis;
export type MeterSize = DensitySize;
export type MeterLinearOrientation = "horizontal" | "vertical";

export type MeterLinearThreshold = {
  from: number;
  color: MeterColor;
};

export type MeterLinearProps = MeterCommonProps & {
  orientation?: MeterLinearOrientation;
} & (
    | (MeterReadingProps & { thresholds?: never })
    | {
        value: number;
        min?: number;
        segments?: number;
        thresholds: readonly MeterLinearThreshold[];
        items?: never;
        color?: never;
      }
  );

function getLinearFills(
  reading: MeterReading,
  thresholds?: readonly MeterLinearThreshold[],
) {
  const { min, max, fills } = reading;
  if (!thresholds?.length || reading.items || !fills.length) return fills;

  // Validate the entire scale, including bands above the current reading.
  if (
    thresholds[0].from !== min ||
    thresholds.some(
      ({ from }, index) =>
        !Number.isFinite(from) ||
        from >= max ||
        (index > 0 && from <= thresholds[index - 1].from),
    )
  )
    return fills;

  const visible = fills[0].amount;
  const bands: MeterReading["fills"] = [];
  let start = 0;
  for (const [index, { color }] of thresholds.entries()) {
    const next = thresholds[index + 1]?.from ?? max;
    const end = Math.min(visible, ((next - min) * 100) / (max - min));
    bands.push({ start, amount: end - start, color });
    if (end >= visible) break;
    start = end;
  }
  return bands;
}

export const MeterLinear = React.forwardRef<HTMLDivElement, MeterLinearProps>(
  function MeterLinear(
    {
      value,
      items,
      min,
      max,
      segments,
      color,
      thresholds,
      orientation = "horizontal",
      ...props
    },
    ref,
  ) {
    const reading = getMeterReading(
      items ? { items, max } : { value: value!, min, max, segments, color },
    );
    const fills = getLinearFills(reading, thresholds);
    const vertical = orientation === "vertical";
    return (
      <MeterFrame
        {...props}
        reading={reading}
        orientation={orientation}
        meterRef={ref}
        visual={
          <div
            aria-hidden="true"
            className="dn-base-ui-meter-track"
            data-dn-meter-track=""
            data-dn-radius={reading.segments === 1 ? "sm" : undefined}
            data-dn-meter-segmented={reading.segments > 1 || undefined}
          >
            {Array.from({ length: reading.segments }, (_, index) => {
              const blockStart = (index * 100) / reading.segments;
              const blockSize = 100 / reading.segments;
              return (
                <div
                  className="dn-base-ui-meter-block"
                  data-dn-radius="sm"
                  key={index}
                >
                  {fills.map((fill, fillIndex) => {
                    const start = Math.max(fill.start, blockStart);
                    const end = Math.min(
                      fill.start + fill.amount,
                      blockStart + blockSize,
                    );
                    if (end <= start) return null;
                    const amount = ((end - start) / blockSize) * 100;
                    const inset = ((start - blockStart) / blockSize) * 100;
                    return (
                      <span
                        key={fillIndex}
                        className="dn-base-ui-meter-fill"
                        data-dn-meter-fill=""
                        data-dn-meter-separated={
                          reading.items && fillIndex > 0 ? "" : undefined
                        }
                        data-dn-meter-amount={amount}
                        style={{
                          [vertical ? "blockSize" : "inlineSize"]: `${amount}%`,
                          [vertical ? "insetBlockEnd" : "insetInlineStart"]:
                            `${inset}%`,
                          background: getChartColor(fill.color),
                        }}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        }
      />
    );
  },
);

MeterLinear.displayName = "MeterLinear";
