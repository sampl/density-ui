import * as React from "react";
import type { DensitySize } from "density-css/contract";

export type MacTrafficLightAction = "close" | "minimize" | "zoom";
export type MacTrafficLightsSize = DensitySize;
export type MacTrafficLightsVariant = "color" | "gray";

export type MacTrafficLightsProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  "density-size"?: MacTrafficLightsSize;
  variant?: MacTrafficLightsVariant;
  closeLabel?: string;
  minimizeLabel?: string;
  zoomLabel?: string;
  onClose?: React.MouseEventHandler<HTMLButtonElement>;
  onMinimize?: React.MouseEventHandler<HTMLButtonElement>;
  onZoom?: React.MouseEventHandler<HTMLButtonElement>;
};

type TrafficLightConfig = {
  action: MacTrafficLightAction;
  label: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export const MacTrafficLights = React.forwardRef<
  HTMLDivElement,
  MacTrafficLightsProps
>((props, ref) => {
  const {
    "aria-label": ariaLabel = "Window controls",
    "density-size": size = "md",
    variant = "color",
    closeLabel = "Close",
    minimizeLabel = "Minimize",
    zoomLabel = "Zoom",
    onClose,
    onMinimize,
    onZoom,
    role = "group",
    style,
    ...rootProps
  } = props;
  const lights: TrafficLightConfig[] = [
    { action: "close", label: closeLabel, onClick: onClose },
    { action: "minimize", label: minimizeLabel, onClick: onMinimize },
    { action: "zoom", label: zoomLabel, onClick: onZoom },
  ];

  return (
    <div
      ref={ref}
      aria-label={ariaLabel}
      data-dn-mac-traffic-lights
      data-dn-mac-traffic-lights-variant={variant}
      data-dn-size={size}
      role={role}
      style={style}
      {...rootProps}
    >
      {lights.map((light) => (
        <button
          key={light.action}
          aria-label={light.label}
          data-dn-mac-traffic-light={light.action}
          data-dn-mac-traffic-light-variant={variant}
          onClick={light.onClick}
          title={light.label}
          type="button"
        />
      ))}
    </div>
  );
});

MacTrafficLights.displayName = "MacTrafficLights";
