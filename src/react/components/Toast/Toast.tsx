import { type ReactNode } from "react";
import type {
  DensityColor,
  DensityDepth,
  DensityOrientation,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import { Close } from "../Close/Close";
import "./Toast.css";

export type ToastSize = DensitySize;
export type ToastColor = DensityColor;
export type ToastDepth = DensityDepth;

export type ToastProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  textOrientation?: DensityOrientation;
  childrenStart?: ReactNode;
  childrenEnd?: ReactNode;
  color?: ToastColor;
  dismissable?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  padding?: DensityPadding;
  size?: ToastSize;
  depth?: ToastDepth;
};

export function Toast({
  title,
  subtitle,
  textOrientation = "vertical",
  childrenStart,
  childrenEnd,
  color,
  dismissable = false,
  open = true,
  onOpenChange,
  padding = "md",
  size,
  depth = 1,
}: ToastProps) {
  if (!open) return null;

  return (
    <div
      className="dn-base-ui-toast"
      data-dn-color={color}
      data-dn-depth={depth}
      data-dn-radius="sm"
      data-dn-shadow="md"
      data-dn-padding={padding}
      data-dn-size={size}
      role="status"
    >
      {childrenStart && (
        <div className="dn-base-ui-toast__start">{childrenStart}</div>
      )}
      <div
        className="dn-base-ui-toast__content"
        data-dn-title-pair=""
        data-dn-orientation={textOrientation}
      >
        <div
          className="dn-base-ui-toast__title"
          data-dn-text-title
          data-dn-title-pair-title=""
        >
          {title}
        </div>
        {subtitle != null && (
          <div
            className="dn-base-ui-toast__subtitle"
            data-dn-title-pair-subtitle=""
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
          appearance="ghost"
          emphasis="primary"
          onClick={() => onOpenChange?.(false)}
          size={size}
        />
      )}
    </div>
  );
}
