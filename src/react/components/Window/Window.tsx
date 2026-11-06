import * as React from "react";
import type {
  DensityBorder,
  DensityDepth,
  DensityPadding,
} from "../../../core/index";
import { View } from "../View/View";
import { WindowControls } from "./WindowControls";
import "./Window.css";

export type WindowPadding = DensityPadding;
export type WindowBorder = DensityBorder;
export type WindowDepth = DensityDepth;
export type WindowOsControls = "none" | "mac" | "windows";
export type WindowTrafficLightsColor = "color" | "gray";

export type WindowProps = React.ComponentPropsWithoutRef<"div"> & {
  border?: WindowBorder;
  depth?: WindowDepth;
  padding?: WindowPadding;
  header?: React.ReactNode;
  osControls?: WindowOsControls;
  trafficLightsColor?: WindowTrafficLightsColor;
  maximized?: boolean;
  closeLabel?: string;
  minimizeLabel?: string;
  zoomLabel?: string;
  maximizeLabel?: string;
  restoreLabel?: string;
  onClose?: React.MouseEventHandler<HTMLButtonElement>;
  onMinimize?: React.MouseEventHandler<HTMLButtonElement>;
  onZoom?: React.MouseEventHandler<HTMLButtonElement>;
  onMaximize?: React.MouseEventHandler<HTMLButtonElement>;
};

export const Window = React.forwardRef<HTMLDivElement, WindowProps>(
  (props, ref) => {
    const {
      className,
      children,
      border = "border",
      depth = "1",
      padding = true,
      header,
      osControls = "none",
      trafficLightsColor = "color",
      maximized = false,
      closeLabel = "Close",
      minimizeLabel = "Minimize",
      zoomLabel = "Zoom",
      maximizeLabel = "Maximize",
      restoreLabel = "Restore",
      onClose,
      onMinimize,
      onZoom,
      onMaximize,
      ...rootProps
    } = props;
    const controls =
      osControls === "none" ? null : (
        <WindowControls
          osControls={osControls}
          trafficLightsColor={trafficLightsColor}
          maximized={maximized}
          closeLabel={closeLabel}
          minimizeLabel={minimizeLabel}
          zoomLabel={zoomLabel}
          maximizeLabel={maximizeLabel}
          restoreLabel={restoreLabel}
          onClose={onClose}
          onMinimize={onMinimize}
          onZoom={onZoom}
          onMaximize={onMaximize}
        />
      );

    return (
      <View
        ref={ref}
        className={["dn-base-ui-window", className].filter(Boolean).join(" ")}
        border={border}
        depth={depth}
        padding={false}
        gap="none"
        data-dn-radius="sm"
        data-dn-shadow="md"
        data-dn-window-os-controls={osControls}
        {...rootProps}
      >
        {header != null || controls != null ? (
          <View
            className="dn-base-ui-window-header"
            orientation="horizontal"
            align="center"
            padding={false}
            gap="none"
          >
            {osControls === "mac" ? controls : null}
            <View
              className="dn-base-ui-window-header-content"
              padding={false}
              gap="none"
            >
              {header}
            </View>
            {osControls === "windows" ? controls : null}
          </View>
        ) : null}
        <View className="dn-base-ui-window-body" padding={padding} gap="none">
          {children}
        </View>
      </View>
    );
  },
);

Window.displayName = "Window";
