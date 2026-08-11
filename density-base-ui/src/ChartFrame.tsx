import * as React from "react";
import type { ChartProps } from "./chartTypes";
import "./Chart.css";

export const CHART_WIDTH = 480;
export const SPARK_HEIGHT = 32;

type ChartFrameProps = ChartProps & {
  children?: React.ReactNode;
  emptyMessage?: string;
};

export function ChartFrame({
  children,
  className,
  "density-size": size = "sm",
  emphasis = "secondary",
  emptyMessage,
  height = 240,
  spark = false,
  style,
  title,
  ...props
}: ChartFrameProps) {
  const chartHeight = spark ? SPARK_HEIGHT : height;
  return (
    <div
      {...props}
      className={[
        "dn-base-ui-chart",
        spark ? "dn-base-ui-chart-spark" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-dn-chart-color={props.color ?? "chart-1"}
      data-dn-chart-spark={spark || undefined}
      data-dn-emphasis={emphasis}
      data-dn-size={size}
      style={
        {
          ...style,
          "--dn-base-ui-chart-height": `${chartHeight}px`,
        } as React.CSSProperties
      }
    >
      {title != null && !spark ? (
        <div
          className="dn-base-ui-chart-title"
          data-dn-emphasis={emphasis}
          data-dn-presentation="label"
          data-dn-size={size}
        >
          {title}
        </div>
      ) : null}
      {emptyMessage != null ? (
        <div
          className="dn-base-ui-chart-empty"
          data-dn-emphasis={emphasis}
          data-dn-presentation="label"
          data-dn-size={size}
          role="status"
        >
          {emptyMessage}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
