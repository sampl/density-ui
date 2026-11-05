import * as React from "react";
import { Meter as BaseMeter } from "@base-ui/react/meter";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import type { ChartColor } from "../../charts/shared/chartTypes";
import "./MeterLinear.css";

export type MeterItem = {
  label: string;
  value: number;
  color?: ChartColor;
};

export type MeterCommonProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseMeter.Root>,
  | "children"
  | "render"
  | "className"
  | "style"
  | "value"
  | "min"
  | "max"
  | "color"
> & {
  className?: string;
  style?: React.CSSProperties;
  label?: React.ReactNode;
  showValue?: boolean;
  valueText?: string;
  emphasis?: DensityEmphasis;
  size?: DensitySize;
  max?: number;
};

export type MeterReadingProps =
  | {
      value: number;
      min?: number;
      segments?: number;
      color?: ChartColor;
      items?: never;
    }
  | {
      items: MeterItem[];
      value?: never;
      min?: never;
      segments?: never;
      color?: never;
    };

type MeterFill = {
  start: number;
  amount: number;
  color?: ChartColor;
};

export type MeterReading = {
  value: number;
  min: number;
  max: number;
  segments: number;
  items?: MeterItem[];
  fills: MeterFill[];
};

export function getMeterReading(
  props: MeterReadingProps & { max?: number },
): MeterReading {
  const min = props.items ? 0 : (props.min ?? 0);
  const max = props.max ?? 100;
  const items = props.items?.map((item) => ({
    ...item,
    value: Number.isFinite(item.value) && item.value >= 0 ? item.value : 0,
  }));
  const value = items
    ? items.reduce((sum, item) => sum + item.value, 0)
    : Number.isNaN(props.value)
      ? min
      : props.value!;
  const percentage = ((value - min) * 100) / (max - min);
  const amount = Math.min(
    100,
    Math.max(0, Number.isNaN(percentage) ? 0 : percentage),
  );
  const segments =
    !items && Number.isSafeInteger(props.segments) && props.segments! > 0
      ? props.segments!
      : 1;
  let start = 0;
  const fills = items
    ? items.map((item, index) => {
        // Overflow preserves the composition of the whole stack, rather than
        // hiding whichever categories happen to be last.
        const itemAmount = value > 0 ? (item.value / value) * amount : 0;
        const fill = {
          start,
          amount: itemAmount,
          color: item.color ?? (`chart-${(index % 6) + 1}` as ChartColor),
        };
        start += itemAmount;
        return fill;
      })
    : [{ start: 0, amount, color: props.color }];
  return {
    value,
    min,
    max,
    segments,
    items,
    fills: fills.filter((fill) => fill.amount > 0),
  };
}

export function getMeterColor(color: ChartColor | undefined) {
  if (color?.startsWith("chart-")) {
    return `var(--dn-color-chart-series-${color.slice(6)})`;
  }
  switch (color) {
    case "positive":
      return "var(--dn-color-chart-positive)";
    case "negative":
      return "var(--dn-color-chart-negative)";
    case "neutral":
      return "var(--dn-color-chart-label)";
    default:
      return undefined;
  }
}

function getReadingText(
  reading: MeterReading,
  format: Intl.NumberFormatOptions | undefined,
  locale: Intl.LocalesArgument | undefined,
) {
  if (format) {
    return new Intl.NumberFormat(locale, format).format(reading.value);
  }
  const ratio = (reading.value - reading.min) / (reading.max - reading.min);
  return new Intl.NumberFormat(locale, { style: "percent" }).format(
    Number.isNaN(ratio) ? 0 : ratio,
  );
}

type MeterFrameProps = MeterCommonProps & {
  reading: MeterReading;
  orientation?: "horizontal" | "vertical";
  radial?: boolean;
  center?: React.ReactNode;
  visual: React.ReactNode;
  meterRef: React.ForwardedRef<HTMLDivElement>;
};

export function MeterFrame({
  reading,
  orientation,
  radial = false,
  center,
  visual,
  meterRef,
  className,
  style,
  label,
  showValue = false,
  valueText,
  emphasis,
  size,
  format,
  locale,
  getAriaValueText,
  "aria-valuetext": ariaValueText,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...rootProps
}: MeterFrameProps) {
  const labelId = React.useId();
  const hasLabel = label !== undefined && label !== null;
  const formattedValue = getReadingText(reading, format, locale);
  const visibleValue = valueText ?? formattedValue;
  const accessibleValue =
    ariaValueText ??
    valueText ??
    getAriaValueText?.(formattedValue, reading.value) ??
    formattedValue;
  const valueElement = showValue ? (
    <span className="dn-base-ui-meter-value">{visibleValue}</span>
  ) : null;

  return (
    <div
      className={[
        "dn-base-ui-meter",
        radial ? "dn-base-ui-radial-meter" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-dn-size={size}
      data-dn-emphasis={emphasis}
      data-dn-meter-orientation={orientation}
      style={style}
    >
      {(hasLabel || (!radial && showValue)) && (
        <div className="dn-base-ui-meter-header">
          {hasLabel && (
            <span className="dn-base-ui-meter-label" id={labelId}>
              {label}
            </span>
          )}
          {!radial && valueElement}
        </div>
      )}
      <div className="dn-base-ui-meter-body">
        <BaseMeter.Root
          {...rootProps}
          ref={meterRef}
          className="dn-base-ui-meter-reading"
          value={reading.value}
          min={reading.min}
          max={reading.max}
          format={format}
          locale={locale}
          aria-labelledby={
            ariaLabelledBy ??
            (rootProps["aria-label"]
              ? undefined
              : hasLabel
                ? labelId
                : undefined)
          }
          aria-describedby={ariaDescribedBy}
          aria-valuetext={accessibleValue}
        >
          {visual}
        </BaseMeter.Root>
        {radial && (center != null || showValue) && (
          // A meter's descendants lose their semantics. Keep caller content
          // beside the meter so headings and interactive content remain usable.
          <div className="dn-base-ui-meter-center">
            {center ?? valueElement}
          </div>
        )}
      </div>
    </div>
  );
}
