import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { ResizeRail } from "density-ui/react";
import "./example-resize-rail.css";

type ResizeRange = {
  start: number;
  min: number;
  max: number;
  total: number;
  scale: number;
};

type ExampleResizeRailProps = {
  className?: string;
  label: string;
  controls: string;
  orientation: "horizontal" | "vertical";
  controlledSide: "before" | "after";
  minRem: number;
  maxPx?: number;
  otherMinRem: number;
  onResize: (size: number, total: number) => void;
};

function percentOfRange(size: number, { min, max }: ResizeRange) {
  return Math.round(((size - min) / (max - min || 1)) * 100);
}

export function ExampleResizeRail({
  className = "example-resize-rail",
  label,
  controls,
  orientation,
  controlledSide,
  minRem,
  maxPx = Infinity,
  otherMinRem,
  onResize,
}: ExampleResizeRailProps) {
  const [percent, setPercent] = useState<number>();
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef<(ResizeRange & { id: number; position: number }) | null>(
    null,
  );
  const horizontal = orientation === "horizontal";
  const direction = controlledSide === "after" ? -1 : 1;

  const measure = useCallback(
    (rail: HTMLDivElement): ResizeRange | undefined => {
      const before = rail.previousElementSibling as HTMLElement | null;
      const after = rail.nextElementSibling as HTMLElement | null;
      const parent = rail.parentElement;
      if (!before || !after || !parent) return;
      const size = (element: HTMLElement) =>
        horizontal ? element.offsetHeight : element.offsetWidth;
      const box = parent.getBoundingClientRect();
      const scale =
        (horizontal ? box.height : box.width) / Math.max(1, size(parent)) || 1;
      const rem =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const start = size(controlledSide === "after" ? after : before);
      const min = Math.min(start, minRem * rem);
      const total = size(before) + size(after);
      const max = Math.max(start, Math.min(maxPx, total - otherMinRem * rem));
      return { start, min, max, total, scale };
    },
    [controlledSide, horizontal, minRem, maxPx, otherMinRem],
  );

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const update = () => {
      const range = measure(rail);
      if (range?.total) setPercent(percentOfRange(range.start, range));
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    if (rail.previousElementSibling)
      observer.observe(rail.previousElementSibling);
    if (rail.nextElementSibling) observer.observe(rail.nextElementSibling);
    return () => observer.disconnect();
  }, [measure]);

  function resize(range: ResizeRange, next: number) {
    const size = Math.round(Math.min(range.max, Math.max(range.min, next)));
    setPercent(percentOfRange(size, range));
    onResize(size, range.total);
  }

  function pointerPosition(event: PointerEvent<HTMLDivElement>) {
    return horizontal ? event.clientY : event.clientX;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id === event.pointerId) drag.current = null;
  }

  return (
    <ResizeRail
      ref={railRef}
      className={className}
      orientation={orientation}
      role="separator"
      aria-hidden={false}
      aria-label={label}
      aria-controls={controls}
      aria-orientation={orientation}
      aria-valuenow={percent}
      tabIndex={0}
      onKeyDown={(event) => {
        const negative = horizontal ? "ArrowUp" : "ArrowLeft";
        const positive = horizontal ? "ArrowDown" : "ArrowRight";
        if (![negative, positive, "Home", "End"].includes(event.key)) return;
        const range = measure(event.currentTarget);
        if (!range) return;
        event.preventDefault();
        const next =
          event.key === "Home"
            ? range.min
            : event.key === "End"
              ? range.max
              : range.start + (event.key === negative ? -16 : 16) * direction;
        if (Math.min(range.max, Math.max(range.min, next)) !== range.start)
          resize(range, next);
      }}
      onPointerDown={(event) => {
        if (event.button !== 0 || drag.current) return;
        const range = measure(event.currentTarget);
        if (!range) return;
        event.currentTarget.focus();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = {
          ...range,
          id: event.pointerId,
          position: pointerPosition(event),
        };
      }}
      onPointerMove={(event) => {
        const session = drag.current;
        if (!session || session.id !== event.pointerId) return;
        const delta =
          (pointerPosition(event) - session.position) / session.scale;
        resize(session, session.start + delta * direction);
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
    />
  );
}
