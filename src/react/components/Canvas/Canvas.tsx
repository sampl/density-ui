import {
  Children,
  Fragment,
  forwardRef,
  isValidElement,
  useId,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import type { DensityDepth } from "../../../core/index";
import {
  CanvasOverlay,
  defaultCanvasOverlayPosition,
  type CanvasOverlayPosition,
  type CanvasOverlayProps,
} from "../CanvasOverlay/CanvasOverlay";
import "./Canvas.css";

export type CanvasBackground = "dots" | "grid" | null;

export type CanvasProps = HTMLAttributes<HTMLDivElement> & {
  background?: CanvasBackground;
  depth?: DensityDepth;
  overlays?: ReactNode;
};

function flattenOverlayChildren(children: ReactNode): ReactNode[] {
  return (
    Children.map(children, (child) =>
      isValidElement<{ children?: ReactNode }>(child) && child.type === Fragment
        ? flattenOverlayChildren(child.props.children)
        : child,
    ) ?? []
  );
}

function getOverlayPosition(child: ReactNode) {
  if (
    isValidElement<CanvasOverlayProps>(child) &&
    child.type === CanvasOverlay
  ) {
    return child.props.position ?? defaultCanvasOverlayPosition;
  }
}

function groupOverlays(overlays: ReactNode) {
  const children = flattenOverlayChildren(overlays);
  const groups = new Map<CanvasOverlayPosition, ReactNode[]>();

  for (const child of children) {
    const position = getOverlayPosition(child);
    if (position === undefined) continue;
    const group = groups.get(position);
    if (group) group.push(child);
    else groups.set(position, [child]);
  }

  return children.map((child) => {
    const position = getOverlayPosition(child);
    if (position === undefined) return child;
    const group = groups.get(position);
    if (!group || group[0] !== child) return null;
    const stacked = group.length > 1;

    // Keep the wrapper stable so adding a peer doesn't remount existing controls.
    return (
      <div
        key={position}
        className={
          stacked
            ? "dn-base-ui-canvas-overlay-stack"
            : "dn-base-ui-canvas-overlay-slot"
        }
        data-position={stacked ? position : undefined}
      >
        {group}
      </div>
    );
  });
}

function CanvasPattern({
  background,
}: {
  background: NonNullable<CanvasBackground>;
}) {
  const patternId = `dn-canvas-pattern-${useId().replace(/:/g, "")}`;

  return (
    <svg
      className="dn-base-ui-canvas-background"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id={patternId}
          patternUnits="userSpaceOnUse"
          width="18"
          height="18"
        >
          {background === "dots" ? (
            <circle cx="9" cy="9" r="1" fill="currentColor" />
          ) : (
            <path d="M.5 18V.5H18" fill="none" stroke="currentColor" />
          )}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export const Canvas = forwardRef<HTMLDivElement, CanvasProps>(function Canvas(
  { background = "dots", children, className, depth = "2", overlays, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={["dn-base-ui-canvas", className].filter(Boolean).join(" ")}
      data-dn-depth={depth}
    >
      <div className="dn-base-ui-canvas-scene">
        {background && <CanvasPattern background={background} />}
        {children}
      </div>
      {overlays != null && (
        <div className="dn-base-ui-canvas-overlays">
          {groupOverlays(overlays)}
        </div>
      )}
    </div>
  );
});
