import { type ReactNode } from "react";
import type { DensityColor, DensityDepth, DensitySize } from "density-css";
import { Close } from "../Close/Close";
import "./Toast.css";

export type ToastSize = DensitySize;
export type ToastColor = DensityColor;
export type ToastDepth = DensityDepth;

export type ToastProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  childrenStart?: ReactNode;
  childrenEnd?: ReactNode;
  color?: ToastColor;
  dismissable?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  size?: ToastSize;
  depth?: ToastDepth;
};

export function Toast({
  title,
  subtitle,
  childrenStart,
  childrenEnd,
  color,
  dismissable = false,
  open = true,
  onOpenChange,
  size,
  depth = "4",
}: ToastProps) {
  if (!open) return null;

  return (
    <div
      className="dn-base-ui-toast"
      data-dn-color={color}
      data-dn-depth={depth}
      data-dn-padding="md"
      data-dn-radius="sm"
      data-dn-shadow="md"
      data-dn-size={size}
      role="status"
    >
      {childrenStart && (
        <div className="dn-base-ui-toast__start">{childrenStart}</div>
      )}
      <div className="dn-base-ui-toast__content">
        <div className="dn-base-ui-toast__title" data-dn-label-title>
          {title}
        </div>
        {subtitle && (
          <div
            className="dn-base-ui-toast__subtitle"
            data-dn-emphasis="secondary"
          >
            {subtitle}
          </div>
        )}
      </div>
      {childrenEnd && (
        <div className="dn-base-ui-toast__end">{childrenEnd}</div>
      )}
      {dismissable && (
        <Close
          className="dn-base-ui-toast__dismiss"
          emphasis="ghost-primary"
          onClick={() => onOpenChange?.(false)}
          size={size}
        />
      )}
    </div>
  );
}
