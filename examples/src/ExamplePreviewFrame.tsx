import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Button, Select } from "density-ui/react";

type Dimensions = { width: number; height: number };
type Edge = keyof Dimensions | "corner";

const maximumSize = 16384;
const defaultScale = 66;
const scaleItems = [25, 33, 50, 66, 75, 90, 100, 110, 125, 150, 175, 200].map(
  (scale) => ({ value: String(scale), label: `${scale}%` }),
);
const edges = ["width", "height", "corner"] as const;
const arrowOffsets: Record<string, Partial<Dimensions>> = {
  ArrowLeft: { width: -1 },
  ArrowRight: { width: 1 },
  ArrowUp: { height: -1 },
  ArrowDown: { height: 1 },
};

function clampSize(size: number) {
  return Math.min(maximumSize, Math.max(1, Math.round(size)));
}

export function ExamplePreviewFrame({
  children,
  colorMode,
  controls,
  theme,
}: {
  children: ReactNode;
  colorMode: "light" | "dark";
  controls: HTMLElement | null;
  theme: string;
}) {
  const contentId = useId();
  const frameRef = useRef<HTMLDivElement>(null);
  const scaleId = useId();
  const [scale, setScale] = useState(defaultScale);
  const drag = useRef<{
    pointerId: number;
    x: number;
    y: number;
    start: Dimensions;
  } | null>(null);
  const [size, setSize] = useState<Dimensions>();
  const [fittedSize, setFittedSize] = useState<Dimensions>({
    width: 1,
    height: 1,
  });

  useEffect(() => {
    if (size || !frameRef.current) return;
    const frame = frameRef.current;
    const observer = new ResizeObserver(() => {
      const { width, height } = frame.getBoundingClientRect();
      setFittedSize({ width: clampSize(width), height: clampSize(height) });
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [size]);

  function currentSize() {
    const { width, height } = size ?? frameRef.current!.getBoundingClientRect();
    return { width, height };
  }

  function startResize(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || drag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      start: currentSize(),
    };
  }

  function moveResize(event: PointerEvent<HTMLDivElement>, edge: Edge) {
    const session = drag.current;
    if (!session || session.pointerId !== event.pointerId) return;
    const next = {
      width: clampSize(
        session.start.width +
          (edge === "height" ? 0 : event.clientX - session.x),
      ),
      height: clampSize(
        session.start.height +
          (edge === "width" ? 0 : event.clientY - session.y),
      ),
    };
    setSize((previous) => {
      const current = previous ?? session.start;
      return next.width === clampSize(current.width) &&
        next.height === clampSize(current.height)
        ? previous
        : next;
    });
  }

  function endResize(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId === event.pointerId) drag.current = null;
  }

  function resizeWithKeyboard(
    event: KeyboardEvent<HTMLDivElement>,
    edge: keyof Dimensions,
  ) {
    const offset = arrowOffsets[event.key]?.[edge];
    if (!offset) return;
    event.preventDefault();
    const start = currentSize();
    const next = clampSize(start[edge] + offset * 16);
    if (next !== clampSize(start[edge])) {
      setSize({ ...start, [edge]: next });
    }
  }

  return (
    <>
      {controls &&
        createPortal(
          <>
            <Select
              id={scaleId}
              aria-label="Scale"
              items={scaleItems}
              value={String(scale)}
              onValueChange={(value) => {
                if (typeof value === "string") setScale(Number(value));
              }}
            />
            {(size || scale !== defaultScale) && (
              <Button
                onClick={() => {
                  setSize(undefined);
                  setScale(defaultScale);
                  controls.ownerDocument.getElementById(scaleId)?.focus();
                }}
              >
                Reset
              </Button>
            )}
          </>,
          controls,
        )}
      <div
        className="example-frame"
        data-testid="example-frame"
        ref={frameRef}
        style={size}
      >
        {edges.map((edge) => (
          <div
            key={edge}
            className={`example-frame-handle example-frame-handle-${edge}`}
            data-testid={`preview-resize-${edge}`}
            {...(edge === "corner"
              ? { "aria-hidden": true }
              : {
                  role: "separator",
                  tabIndex: 0,
                  "aria-label": `Resize preview ${edge}`,
                  "aria-orientation":
                    edge === "width" ? "vertical" : "horizontal",
                  "aria-controls": contentId,
                  "aria-valuemin": 1,
                  "aria-valuemax": maximumSize,
                  "aria-valuenow": (size ?? fittedSize)[edge],
                  "aria-valuetext": `${(size ?? fittedSize)[edge]} pixels`,
                  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) =>
                    resizeWithKeyboard(event, edge),
                })}
            onPointerDown={startResize}
            onPointerMove={(event) => moveResize(event, edge)}
            onPointerUp={endResize}
            onPointerCancel={endResize}
            onLostPointerCapture={endResize}
          />
        ))}
        <div
          id={contentId}
          className="example-frame-content"
          data-dn-theme={theme}
          data-dn-color-mode={colorMode}
          data-dn-depth={0}
        >
          <div
            className="example-preview-scale"
            style={{ "--preview-scale": scale / 100 } as CSSProperties}
          >
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
