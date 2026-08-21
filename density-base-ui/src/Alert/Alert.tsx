import { type ReactNode } from "react";
import type { DensityColor, DensitySize } from "density-css";
import { Close } from "../Close/Close";
import "./Alert.css";

export type AlertProps = {
  children: ReactNode;
  childrenStart?: ReactNode;
  childrenEnd?: ReactNode;
  color?: DensityColor;
  dismissable?: boolean;
  size?: DensitySize;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Alert({
  children,
  childrenStart,
  childrenEnd,
  color,
  dismissable = false,
  size,
  open = true,
  onOpenChange,
}: AlertProps) {
  if (!open) return null;

  return (
    <div
      className="dn-base-ui-alert"
      data-dn-color={color}
      data-dn-size={size}
      role="status"
    >
      {childrenStart && (
        <div className="dn-base-ui-alert__start">{childrenStart}</div>
      )}
      <div className="dn-base-ui-alert__content">{children}</div>
      {childrenEnd && (
        <div className="dn-base-ui-alert__end">{childrenEnd}</div>
      )}
      {dismissable && (
        <Close emphasis="ghost-primary" onClick={() => onOpenChange?.(false)} />
      )}
    </div>
  );
}
