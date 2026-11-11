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
    ...rootProps
  } = props;

  return (
    <BaseTooltip.Provider>
      <BaseTooltip.Root {...rootProps}>
        <BaseTooltip.Trigger render={trigger} delay={hoverDelay} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner className="dn-base-ui-tooltip-positioner">
            <BaseTooltip.Popup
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
