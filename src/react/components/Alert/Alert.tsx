import { type ReactNode } from "react";
import type {
  DensityColor,
  DensityEmphasis,
  DensitySize,
} from "../../../core/index";
import { Close } from "../Close/Close";
import "./Alert.css";

export type AlertProps = {
  children: ReactNode;
  childrenStart?: ReactNode;
  childrenEnd?: ReactNode;
  color?: DensityColor;
  emphasis?: DensityEmphasis;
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
  emphasis,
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
      data-dn-semantic-surface=""
      data-dn-emphasis={emphasis}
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
        <Close
          className="dn-base-ui-alert__dismiss"
          appearance="ghost"
          emphasis="primary"
          onClick={() => onOpenChange?.(false)}
        />
      )}
    </div>
  );
}
