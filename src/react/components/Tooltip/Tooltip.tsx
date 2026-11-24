import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { DensityPadding, DensityRadius } from "../../../core/index";
import "./Tooltip.css";
import "../../shared/overlayMotion.css";

export type TooltipPadding = DensityPadding;
export type TooltipRadius = DensityRadius;

export type TooltipProps = React.ComponentPropsWithoutRef<
  typeof BaseTooltip.Root
> & {
  content: React.ReactNode;
  hoverDelay?: number;
  trigger: React.ReactElement;
  padding?: TooltipPadding;
  radius?: TooltipRadius;
};

export const Tooltip = (props: TooltipProps) => {
  const {
    trigger,
    content,
    hoverDelay,
    padding = true,
    radius = "sm",
    open,
    onOpenChange,
    ...rootProps
  } = props;

  // Keep the description tied to actual open state, including cancelled changes.
  const popupId = React.useId();
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(
    rootProps.defaultOpen ?? false,
  );
  const isOpen = !rootProps.disabled && (open ?? uncontrolledOpen);
  const triggerDescription = (trigger.props as React.AriaAttributes)[
    "aria-describedby"
  ];
  const describedBy =
    [triggerDescription, isOpen ? popupId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <BaseTooltip.Provider>
      <BaseTooltip.Root
        {...rootProps}
        open={open}
        onOpenChange={(nextOpen, details) => {
          onOpenChange?.(nextOpen, details);
          if (!details.isCanceled) setUncontrolledOpen(nextOpen);
        }}
      >
        <BaseTooltip.Trigger
          render={React.cloneElement(
            trigger as React.ReactElement<React.AriaAttributes>,
            { "aria-describedby": describedBy },
          )}
          delay={hoverDelay}
        />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner className="dn-base-ui-tooltip-positioner">
            <BaseTooltip.Popup
              id={popupId}
              role="tooltip"
              className="dn-base-ui-tooltip-popup dn-overlay-motion dn-overlay-motion-anchored"
              data-dn-padding={padding ? undefined : "false"}
              data-dn-radius={radius}
            >
              <BaseTooltip.Arrow className="dn-base-ui-tooltip-arrow" />
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
};

Tooltip.displayName = "Tooltip";
