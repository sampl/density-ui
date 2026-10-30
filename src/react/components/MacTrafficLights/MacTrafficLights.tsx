import * as React from "react";
import "./MacTrafficLights.css";

export type MacTrafficLightAction = "close" | "minimize" | "zoom";
export type MacTrafficLightsVariant = "color" | "gray";

export type MacTrafficLightsProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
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
    variant = "color",
    closeLabel = "Close",
    minimizeLabel = "Minimize",
    zoomLabel = "Zoom",
    onClose,
    onMinimize,
    onZoom,
    role = "group",
    style,
    className,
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
      className={["dn-base-ui-mac-traffic-lights", className]
        .filter(Boolean)
        .join(" ")}
      aria-label={ariaLabel}
      data-dn-mac-traffic-lights
      data-dn-mac-traffic-lights-variant={variant}
      role={role}
      style={style}
      {...rootProps}
    >
      {lights.map((light) => (
        <button
          key={light.action}
          aria-label={light.label}
          className="dn-base-ui-mac-traffic-light"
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
