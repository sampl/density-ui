import { forwardRef, type HTMLAttributes } from "react";
import type { DensityPadding } from "../../../core/index";
import "./CanvasOverlay.css";

export type CanvasOverlayPosition =
  | "top-left"
  | "top"
  | "top-right"
  | "left"
  | "center"
  | "right"
  | "bottom-left"
  | "bottom"
  | "bottom-right";

export type CanvasOverlaySurface = "solid" | "translucent" | "transparent";

export const defaultCanvasOverlayPosition: CanvasOverlayPosition = "top-left";

export type CanvasOverlayProps = HTMLAttributes<HTMLDivElement> & {
  padding?: DensityPadding;
  position?: CanvasOverlayPosition;
  surface?: CanvasOverlaySurface;
};

export const CanvasOverlay = forwardRef<HTMLDivElement, CanvasOverlayProps>(
  function CanvasOverlay(
    {
      className,
      padding = false,
      position = defaultCanvasOverlayPosition,
      surface = "solid",
      ...props
    },
    ref,
  ) {
    const hasSurface = surface !== "transparent";

    return (
      <div
        {...props}
        ref={ref}
        className={["dn-base-ui-canvas-overlay", className]
          .filter(Boolean)
          .join(" ")}
        data-position={position}
        data-surface={surface}
        data-dn-border={hasSurface ? "border" : undefined}
        data-dn-depth={hasSurface ? "1" : undefined}
        data-dn-layout="flex"
        data-dn-orientation="vertical"
        data-dn-padding={padding ? undefined : "false"}
        data-dn-radius={hasSurface ? "sm" : undefined}
        data-dn-shadow={hasSurface ? "sm" : undefined}
      />
    );
  },
);
