import { type ReactNode } from "react";
import type {
  DensityColor,
  DensityEmphasis,
  DensityOrientation,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import { Close } from "../Close/Close";
import "./Alert.css";

export type AlertProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  textOrientation?: DensityOrientation;
  childrenStart?: ReactNode;
  childrenEnd?: ReactNode;
  color?: DensityColor;
  emphasis?: DensityEmphasis;
  dismissable?: boolean;
  padding?: DensityPadding;
  size?: DensitySize;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function Alert({
  title,
  subtitle,
  textOrientation = "vertical",
  childrenStart,
  childrenEnd,
  color,
  emphasis,
  dismissable = false,
  padding = "md",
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
      data-dn-padding={padding}
      data-dn-size={size}
      role="status"
    >
      {childrenStart && (
        <div className="dn-base-ui-alert__start">{childrenStart}</div>
      )}
      <div
        className="dn-base-ui-alert__content"
        data-dn-title-pair=""
        data-dn-orientation={textOrientation}
      >
        <div className="dn-base-ui-alert__title" data-dn-title-pair-title="">
          {title}
        </div>
        {subtitle != null ? (
          <div
            className="dn-base-ui-alert__subtitle"
            data-dn-title-pair-subtitle=""
          >
            {subtitle}
          </div>
        ) : null}
      </div>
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
