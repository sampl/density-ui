import type { HTMLAttributes, ReactNode } from "react";
import {
  Indicator,
  type IndicatorColor,
  type IndicatorSize,
  type IndicatorStyle,
} from "../Indicator/Indicator";
import { PopoverOverlay } from "../Popover/Popover";
import { Tooltip } from "../Tooltip/Tooltip";
import "./MapMarker.css";

type NamedMarker =
  { label: string | number; "aria-label"?: string } | { "aria-label": string };

export type MapMarkerIndicatorStyle = IndicatorStyle | "none";
export type MapMarkerLabelPosition = "top" | "right" | "bottom" | "left";

export type MapMarkerProps = Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children" | "color" | "popover"
> & {
  color?: IndicatorColor;
  size?: IndicatorSize;
  indicatorStyle?: MapMarkerIndicatorStyle;
  label?: string | number | null;
  labelPosition?: MapMarkerLabelPosition;
} & (
    | { tooltip?: never; popover?: never }
    | (NamedMarker & { tooltip: ReactNode; popover?: never })
    | (NamedMarker & { popover: ReactNode; tooltip?: never })
  );

export function MapMarker({
  className,
  color,
  size,
  indicatorStyle = "dot",
  label,
  labelPosition = "top",
  tooltip,
  popover,
  "aria-label": accessibleLabel,
  ...props
}: MapMarkerProps) {
  const hasIndicator = indicatorStyle !== "none";
  const hasLabel = label != null && String(label).trim() !== "";
  const labelContent = hasLabel ? (
    <span className="dn-base-ui-map-marker-label">{label}</span>
  ) : null;
  const contents = (
    <>
      {hasIndicator ? (
        <Indicator
          className="dn-base-ui-map-marker-indicator"
          color={color}
          indicatorStyle={indicatorStyle}
        />
      ) : null}
      {labelContent}
    </>
  );
  const visualClassName = "dn-base-ui-map-marker-visual";
  const name = accessibleLabel ?? (hasLabel ? String(label) : undefined);
  let visual = (
    <span
      className={visualClassName}
      role={accessibleLabel ? "img" : undefined}
      aria-label={accessibleLabel}
    >
      {contents}
    </span>
  );

  if (name && popover != null && typeof popover !== "boolean") {
    visual = (
      <PopoverOverlay
        openOnHover
        popupLabel={name}
        trigger={
          <button type="button" className={visualClassName} aria-label={name}>
            {contents}
          </button>
        }
      >
        {popover}
      </PopoverOverlay>
    );
  } else if (name && tooltip != null && typeof tooltip !== "boolean") {
    visual = (
      <Tooltip
        content={tooltip}
        trigger={
          <span
            role="img"
            tabIndex={0}
            className={visualClassName}
            aria-label={name}
          >
            {contents}
          </span>
        }
      />
    );
  }

  return (
    <span
      {...props}
      className={
        className
          ? `dn-base-ui-map-marker ${className}`
          : "dn-base-ui-map-marker"
      }
      data-dn-size={size}
      data-dn-map-marker-label-position={
        hasIndicator ? labelPosition : undefined
      }
    >
      {hasIndicator || hasLabel ? visual : null}
    </span>
  );
}
