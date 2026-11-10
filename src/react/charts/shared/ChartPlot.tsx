import * as React from "react";
import { pointer } from "d3";

type Point = readonly [x: number, y: number];

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

function useDrawingTip(lineRef?: React.RefObject<SVGPathElement | null>) {
  const [tip, setTip] = React.useState<Point>();

  useIsomorphicLayoutEffect(() => {
    const path = lineRef?.current;
    const view = path?.ownerDocument.defaultView;
    if (!path || !view) {
      setTip(undefined);
      return;
    }

    let frame: number | undefined;
    const updateTip = () => {
      frame = undefined;
      // The stroke's normalized dash offset already reflects the CSS easing.
      const offset = Number.parseFloat(
        view.getComputedStyle(path).strokeDashoffset,
      );
      if (!(offset > 0) || typeof path.getTotalLength !== "function") {
        setTip(undefined);
        return;
      }

      const distance = (1 - Math.min(1, offset)) * path.getTotalLength();
      const { x, y } = path.getPointAtLength(distance);
      setTip([x, y]);
      frame = view.requestAnimationFrame(updateTip);
    };

    const startTracking = () => {
      if (frame === undefined) updateTip();
    };

    path.addEventListener("animationstart", startTracking);
    startTracking();
    return () => {
      path.removeEventListener("animationstart", startTracking);
      if (frame !== undefined) view.cancelAnimationFrame(frame);
    };
  }, [lineRef]);

  return lineRef ? tip : undefined;
}

function nearestPointIndex(
  points: readonly Point[],
  [pointerX, pointerY]: Point,
) {
  let closest = 0;
  for (let index = 1; index < points.length; index++) {
    const [closestX, closestY] = points[closest]!;
    const [x, y] = points[index]!;
    if (
      Math.abs(x - pointerX) < Math.abs(closestX - pointerX) ||
      (x === closestX && Math.abs(y - pointerY) < Math.abs(closestY - pointerY))
    ) {
      closest = index;
    }
  }

  return closest;
}

type ChartPlotProps = React.PropsWithChildren<{
  drawingLineRef?: React.RefObject<SVGPathElement | null>;
  height: number;
  left: number;
  onHoveredPointChange?: (index: number | undefined) => void;
  points?: readonly Point[];
  showScrubber: boolean;
  top: number;
  width: number;
}>;

export function ChartPlot({
  children,
  drawingLineRef,
  height,
  left,
  onHoveredPointChange,
  points,
  showScrubber,
  top,
  width,
}: ChartPlotProps) {
  const [pointerPosition, setPointerPosition] = React.useState<Point>();
  const drawingTip = useDrawingTip(drawingLineRef);
  if (!points && pointerPosition) setPointerPosition(undefined);
  const hoveredIndex =
    points && pointerPosition && !drawingTip
      ? nearestPointIndex(points, pointerPosition)
      : undefined;
  useIsomorphicLayoutEffect(() => {
    onHoveredPointChange?.(hoveredIndex);
  }, [hoveredIndex, onHoveredPointChange]);

  const dot =
    showScrubber &&
    (drawingTip ??
      (hoveredIndex === undefined ? points?.at(-1) : points?.[hoveredIndex]));
  const fillRadius = Math.min(6, Math.max(1, Math.min(width, height) / 45));
  const strokeWidth = Math.min(1, fillRadius * 0.3);
  // The SVG stroke is centered on the radius, so allow for its inner half.
  const radius = fillRadius + strokeWidth / 2;
  const trackPointer = (event: React.MouseEvent<SVGGElement>) => {
    const [x, y] = pointer(event, event.currentTarget);
    setPointerPosition(
      x >= 0 && x <= width && y >= 0 && y <= height ? [x, y] : undefined,
    );
  };

  return (
    <g
      transform={`translate(${left}, ${top})`}
      onMouseLeave={points ? () => setPointerPosition(undefined) : undefined}
      onMouseEnter={points ? trackPointer : undefined}
      onMouseMove={points ? trackPointer : undefined}
    >
      {points ? (
        <rect
          aria-hidden="true"
          fill="transparent"
          height={height}
          width={width}
        />
      ) : null}
      {children}
      {dot ? (
        <circle
          aria-hidden="true"
          className="dn-base-ui-chart-scrubber"
          cx={dot[0]}
          cy={dot[1]}
          r={radius}
          strokeWidth={strokeWidth}
        />
      ) : null}
    </g>
  );
}
