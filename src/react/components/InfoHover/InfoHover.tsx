import * as React from "react";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import { Button } from "../Button/Button";
import "../../shared/iconButtonContent.css";
import { PopoverOverlay, type PopoverProps } from "../Popover/Popover";
import { Tooltip, type TooltipProps } from "../Tooltip/Tooltip";
import "./InfoHover.css";

type InfoHoverTriggerProps = {
  "aria-label"?: string;
  size?: DensitySize;
  emphasis?: DensityEmphasis;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

type InfoHoverTooltipProps = Omit<
  TooltipProps,
  "trigger" | "content" | "children" | "hoverDelay"
> & {
  tooltip: React.ReactNode;
  hoverDelay?: number;
  popover?: never;
};

type InfoHoverPopoverProps = Omit<
  PopoverProps,
  "trigger" | "children" | "size"
> & {
  popover: React.ReactNode;
  tooltip?: never;
  hoverDelay?: never;
};

export type InfoHoverProps = InfoHoverTriggerProps &
  (InfoHoverTooltipProps | InfoHoverPopoverProps);

function isTooltip(
  props: InfoHoverTooltipProps | InfoHoverPopoverProps,
): props is Omit<InfoHoverTooltipProps, "disabled"> {
  return "tooltip" in props;
}

export const InfoHover = React.forwardRef<HTMLButtonElement, InfoHoverProps>(
  function InfoHover(
    {
      "aria-label": accessibleLabel = "More information",
      size,
      emphasis,
      disabled,
      className,
      style,
      ...overlayProps
    },
    ref,
  ) {
    const trigger = (
      <Button
        ref={ref}
        aria-label={accessibleLabel}
        appearance="ghost"
        radius="full"
        square
        padding={false}
        size={size}
        emphasis={emphasis}
        disabled={disabled}
        className={["dn-base-ui-info-hover", className]
          .filter(Boolean)
          .join(" ")}
        style={style}
      >
        <span className="dn-icon-button-content" aria-hidden="true">
          <svg
            aria-hidden="true"
            focusable="false"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
          >
            <circle cx="8" cy="8" r="6" />
            <path d="M8 7v4" strokeLinecap="round" />
            <circle
              cx="8"
              cy="4.75"
              r="0.65"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </span>
      </Button>
    );

    if (isTooltip(overlayProps)) {
      const { tooltip, hoverDelay = 0, ...tooltipProps } = overlayProps;
      return (
        <Tooltip
          {...tooltipProps}
          trigger={trigger}
          content={tooltip}
          hoverDelay={hoverDelay}
        />
      );
    }

    const { popover, ...popoverProps } = overlayProps;
    return (
      <PopoverOverlay
        {...popoverProps}
        trigger={trigger}
        popupLabel={popoverProps.title == null ? accessibleLabel : undefined}
        size={size}
      >
        {popover}
      </PopoverOverlay>
    );
  },
);

InfoHover.displayName = "InfoHover";
