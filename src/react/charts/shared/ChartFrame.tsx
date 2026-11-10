import * as React from "react";
import type { ChartProps } from "./chartTypes";
import { Spinner } from "../../components/Spinner/Spinner";
import { Heading } from "../../components/Heading/Heading";
import "./Chart.css";

export const CHART_WIDTH = 480;
export const SPARK_HEIGHT = 16;

export type ChartDimensions = {
  height: number;
  width: number;
};

type ChartFrameProps = Omit<ChartProps, "children"> & {
  children?: React.ReactNode;
  emptyMessage?: string;
  renderChart?: (dimensions: ChartDimensions) => React.ReactNode;
  sparkHeight?: number;
};

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

function useChartDimensions(height: number) {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(CHART_WIDTH);
  const [hasMeasured, setHasMeasured] = React.useState(false);

  useIsomorphicLayoutEffect(() => {
    const frame = frameRef.current;
    if (frame == null || typeof ResizeObserver === "undefined") return;

    const updateWidth = (nextWidth: number) => {
      if (nextWidth > 0) {
        setWidth(Math.round(nextWidth));
        setHasMeasured(true);
      }
    };
    updateWidth(frame.getBoundingClientRect().width);

    const observer = new ResizeObserver(([entry]) => {
      if (entry == null) return;
      updateWidth(entry.contentRect.width);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return { dimensions: { height, width }, frameRef, hasMeasured };
}

export function ChartFrame({
  children,
  className,
  size,
  emphasis,
  emptyMessage,
  height = 240,
  padding = true,
  renderChart,
  spark = false,
  sparkHeight = SPARK_HEIGHT,
  style,
  title,
  subtitle,
  childrenStart,
  childrenEnd,
  ...props
}: ChartFrameProps) {
  const chartHeight = spark ? sparkHeight : height;
  const { dimensions, frameRef, hasMeasured } = useChartDimensions(chartHeight);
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
      data-dn-padding={padding ? undefined : "false"}
      data-dn-size={size}
      style={
        {
          ...style,
          "--dn-base-ui-chart-height": `${chartHeight}px`,
        } as React.CSSProperties
      }
    >
      {!spark ? (
        <Heading
          title={title}
          subtitle={subtitle}
          childrenStart={childrenStart}
          childrenEnd={childrenEnd}
          emphasis={emphasis}
          size={size}
        />
      ) : null}
      <div className="dn-base-ui-chart-body" ref={frameRef}>
        {emptyMessage != null ? (
          <div
            className="dn-base-ui-chart-empty"
            data-dn-emphasis={emphasis}
            data-dn-size={size}
            role="status"
          >
            {emptyMessage}
          </div>
        ) : hasMeasured ? (
          <>
            {renderChart?.(dimensions)}
            {children}
          </>
        ) : (
          <div
            aria-label="Loading chart"
            className="dn-base-ui-chart-loading"
            data-dn-emphasis={emphasis}
            data-dn-size={size}
            role="status"
          >
            <Spinner size={size} />
          </div>
        )}
      </div>
    </div>
  );
}
