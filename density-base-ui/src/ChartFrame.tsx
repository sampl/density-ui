import * as React from "react";
import type { ChartProps } from "./chartTypes";
import { SectionTitle } from "./SectionTitle";
import "./Chart.css";

export const CHART_WIDTH = 480;
export const SPARK_HEIGHT = 32;

export type ChartDimensions = {
  height: number;
  width: number;
};

type ChartFrameProps = Omit<ChartProps, "children"> & {
  children?: React.ReactNode;
  emptyMessage?: string;
  renderChart?: (dimensions: ChartDimensions) => React.ReactNode;
};

function useChartDimensions(height: number) {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(CHART_WIDTH);

  React.useEffect(() => {
    const frame = frameRef.current;
    if (frame == null || typeof ResizeObserver === "undefined") return;

    const updateWidth = (nextWidth: number) => {
      if (nextWidth > 0) setWidth(Math.round(nextWidth));
    };
    updateWidth(frame.getBoundingClientRect().width);

    const observer = new ResizeObserver(([entry]) => {
      if (entry == null) return;
      updateWidth(entry.contentRect.width);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return { dimensions: { height, width }, frameRef };
}

export function ChartFrame({
  children,
  className,
  size,
  emphasis,
  emptyMessage,
  height = 240,
  renderChart,
  spark = false,
  style,
  title,
  subtitle,
  childrenStart,
  childrenEnd,
  ...props
}: ChartFrameProps) {
  const chartHeight = spark ? SPARK_HEIGHT : height;
  const { dimensions, frameRef } = useChartDimensions(chartHeight);
  return (
    <div
      {...props}
      ref={frameRef}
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
      {!spark ? (
        <SectionTitle
          title={title}
          subtitle={subtitle}
          childrenStart={childrenStart}
          childrenEnd={childrenEnd}
          emphasis={emphasis}
          size={size}
        />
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
        <>
          {renderChart?.(dimensions)}
          {children}
        </>
      )}
    </div>
  );
}
