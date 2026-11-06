import type * as React from "react";
import type { WindowProps } from "./Window";

type WindowControlsProps = Required<
  Pick<
    WindowProps,
    | "osControls"
    | "trafficLightsColor"
    | "maximized"
    | "closeLabel"
    | "minimizeLabel"
    | "zoomLabel"
    | "maximizeLabel"
    | "restoreLabel"
  >
> &
  Pick<WindowProps, "onClose" | "onMinimize" | "onZoom" | "onMaximize">;

type Control = {
  action: "close" | "minimize" | "zoom" | "maximize" | "restore";
  label: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export function WindowControls(props: WindowControlsProps) {
  const {
    osControls,
    trafficLightsColor,
    maximized,
    closeLabel,
    minimizeLabel,
    zoomLabel,
    maximizeLabel,
    restoreLabel,
    onClose,
    onMinimize,
    onZoom,
    onMaximize,
  } = props;
  const mac = osControls === "mac";
  const controls: Control[] = mac
    ? [
        { action: "close", label: closeLabel, onClick: onClose },
        { action: "minimize", label: minimizeLabel, onClick: onMinimize },
        { action: "zoom", label: zoomLabel, onClick: onZoom },
      ]
    : [
        { action: "minimize", label: minimizeLabel, onClick: onMinimize },
        {
          action: maximized ? "restore" : "maximize",
          label: maximized ? restoreLabel : maximizeLabel,
          onClick: onMaximize,
        },
        { action: "close", label: closeLabel, onClick: onClose },
      ];
  return (
    <div
      className={`dn-base-ui-window-controls dn-base-ui-window-controls-${osControls}`}
      role="group"
      aria-label="Window controls"
      data-dn-mac-traffic-lights-variant={mac ? trafficLightsColor : undefined}
      data-dn-window-maximized={!mac ? String(maximized) : undefined}
    >
      {controls.map(({ action, label, onClick }) => (
        <button
          key={action}
          type="button"
          aria-label={label}
          title={label}
          onClick={onClick}
          className={
            mac
              ? "dn-base-ui-mac-traffic-light"
              : "dn-base-ui-window-caption-button"
          }
          data-dn-mac-traffic-light={mac ? action : undefined}
          data-dn-mac-traffic-light-variant={
            mac ? trafficLightsColor : undefined
          }
          data-dn-window-action={action}
        >
          {mac ? null : (
            <svg
              aria-hidden="true"
              focusable="false"
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              stroke="currentColor"
              strokeLinejoin="round"
            >
              {action === "minimize" ? (
                <path d="M0 5.5h10" />
              ) : action === "close" ? (
                <path d="m.5.5 9 9m0-9-9 9" />
              ) : action === "restore" ? (
                <>
                  <path d="M2.5 2V.5h7V7H8" />
                  <path d="M.5 2.5h7v7h-7z" />
                </>
              ) : (
                <path d="M.5.5h9v9h-9z" />
              )}
            </svg>
          )}
        </button>
      ))}
    </div>
  );
}
