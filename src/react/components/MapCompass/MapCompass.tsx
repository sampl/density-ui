import {
  forwardRef,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { DensitySize } from "../../../core/index";
import "./MapCompass.css";

export type MapCompassProps = {
  angle: number;
  onRotate?: (angle: number) => void;
  size?: DensitySize;
  label?: string;
  className?: string;
  style?: CSSProperties;
};

type Drag = {
  pointerId: number;
  centerX: number;
  centerY: number;
  startPointerAngle: number | null;
  startHeading: number;
  lastHeading: number;
};

const keyboardSteps: Record<string, number | undefined> = {
  ArrowLeft: -1,
  ArrowDown: -1,
  ArrowRight: 1,
  ArrowUp: 1,
  PageDown: -15,
  PageUp: 15,
};

function normalizeAngle(angle: number) {
  if (!Number.isFinite(angle)) return 0;
  const wrapped = angle % 360;
  return wrapped < 0 ? wrapped + 360 : Math.abs(wrapped);
}

function pointerAngle(event: PointerEvent, centerX: number, centerY: number) {
  const x = event.clientX - centerX;
  const y = event.clientY - centerY;
  return x === 0 && y === 0 ? null : (Math.atan2(x, -y) * 180) / Math.PI;
}

export const MapCompass = forwardRef<HTMLSpanElement, MapCompassProps>(
  function MapCompass(
    { angle, onRotate, size, label = "Compass", className, style },
    ref,
  ) {
    const heading = normalizeAngle(angle);
    const wholeHeading = Math.round(heading) % 360;
    const drag = useRef<Drag | null>(null);

    function startDrag(event: PointerEvent<HTMLSpanElement>) {
      if (!onRotate || event.button !== 0 || drag.current) return;

      const { left, top, width, height } =
        event.currentTarget.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      drag.current = {
        pointerId: event.pointerId,
        centerX,
        centerY,
        startPointerAngle: pointerAngle(event, centerX, centerY),
        startHeading: heading,
        lastHeading: wholeHeading,
      };
      event.currentTarget.focus();
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    function rotate(event: PointerEvent<HTMLSpanElement>) {
      const activeDrag = drag.current;
      if (!onRotate || !activeDrag || activeDrag.pointerId !== event.pointerId)
        return;

      const currentPointerAngle = pointerAngle(
        event,
        activeDrag.centerX,
        activeDrag.centerY,
      );
      if (currentPointerAngle === null) return;

      if (activeDrag.startPointerAngle === null) {
        // A grab at the center has no direction until the pointer moves away.
        activeDrag.startPointerAngle = currentPointerAngle;
        return;
      }

      // Apply the angular change to the heading at grab time so the needle does not jump.
      const next = normalizeAngle(
        Math.round(
          activeDrag.startHeading +
            currentPointerAngle -
            activeDrag.startPointerAngle,
        ),
      );
      if (next === activeDrag.lastHeading) return;
      activeDrag.lastHeading = next;
      onRotate(next);
    }

    function endDrag(event: PointerEvent<HTMLSpanElement>) {
      if (drag.current?.pointerId === event.pointerId) drag.current = null;
    }

    function rotateWithKeyboard(event: KeyboardEvent<HTMLSpanElement>) {
      if (!onRotate) return;

      const step = keyboardSteps[event.key];
      let next = wholeHeading;
      if (typeof step === "number")
        next = Math.min(359, Math.max(0, wholeHeading + step));
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = 359;
      else return;

      event.preventDefault();
      if (next !== wholeHeading) onRotate(next);
    }

    return (
      <span
        ref={ref}
        className={["dn-base-ui-map-compass", className]
          .filter(Boolean)
          .join(" ")}
        style={style}
        data-dn-radius="full"
        data-dn-size={size}
        role={onRotate ? "slider" : "img"}
        aria-label={onRotate ? label : `${label}, ${wholeHeading}°`}
        aria-valuemin={onRotate ? 0 : undefined}
        aria-valuemax={onRotate ? 359 : undefined}
        aria-valuenow={onRotate ? wholeHeading : undefined}
        aria-valuetext={onRotate ? `${wholeHeading}°` : undefined}
        tabIndex={onRotate ? 0 : undefined}
        onPointerDown={startDrag}
        onPointerMove={rotate}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={rotateWithKeyboard}
      >
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <circle
            className="dn-base-ui-map-compass-face"
            cx="24"
            cy="24"
            r="23"
          />
          <path
            className="dn-base-ui-map-compass-ticks"
            d="M24 5v4m0 30v4M5 24h4m30 0h4"
          />
          <g transform={`rotate(${heading} 24 24)`}>
            <path
              className="dn-base-ui-map-compass-north"
              d="M24 9 18 24h12Z"
            />
            <path
              className="dn-base-ui-map-compass-south"
              d="M24 39 18 24h12Z"
            />
            <circle
              className="dn-base-ui-map-compass-pivot"
              cx="24"
              cy="24"
              r="2"
            />
          </g>
        </svg>
      </span>
    );
  },
);
