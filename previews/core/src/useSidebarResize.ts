import {
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type PointerEvent,
} from "react";

// cspell:ignore valuenow valuetext

const defaultWidth = 224;
const minimumWidth = 160;
const maximumWidth = 400;
const keyboardStep = 16;

export function useSidebarResize() {
  const sidebarId = useId();
  const workspaceRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; width: number } | null>(null);
  const [requestedWidth, setRequestedWidth] = useState(defaultWidth);
  const [maximum, setMaximum] = useState(maximumWidth);
  const minimum = Math.min(minimumWidth, maximum);
  const clamp = (value: number) =>
    Math.max(minimum, Math.min(maximum, Math.round(value)));
  const width = clamp(requestedWidth);

  useEffect(() => {
    const workspace = workspaceRef.current;
    if (!workspace) return;
    const measure = () => {
      const available = workspace.getBoundingClientRect().width;
      if (available > 0)
        setMaximum(Math.min(maximumWidth, Math.floor(available * 0.6)));
    };
    measure();
    const observer =
      typeof ResizeObserver === "undefined"
        ? undefined
        : new ResizeObserver(measure);
    observer?.observe(workspace);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === event.pointerId) drag.current = null;
  };
  const railProps: HTMLAttributes<HTMLDivElement> = {
    role: "separator",
    tabIndex: 0,
    "aria-hidden": false,
    "aria-label": "Resize Core sidebar",
    "aria-controls": sidebarId,
    "aria-orientation": "vertical",
    "aria-valuemin": minimum,
    "aria-valuemax": maximum,
    "aria-valuenow": width,
    "aria-valuetext": `${width} pixels`,
    onKeyDown(event) {
      const next = {
        ArrowLeft: width - keyboardStep,
        ArrowRight: width + keyboardStep,
        Home: minimum,
        End: maximum,
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      setRequestedWidth(clamp(next));
    },
    onPointerDown(event) {
      if (event.button !== 0 || drag.current) return;
      event.currentTarget.focus();
      event.currentTarget.setPointerCapture?.(event.pointerId);
      drag.current = { id: event.pointerId, x: event.clientX, width };
    },
    onPointerMove(event) {
      if (!drag.current || drag.current.id !== event.pointerId) return;
      setRequestedWidth(
        clamp(drag.current.width + event.clientX - drag.current.x),
      );
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: endDrag,
  };
  return { sidebarId, workspaceRef, width, railProps };
}
