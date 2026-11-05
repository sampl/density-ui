import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { DensityPadding } from "../../../core/index";
import "./Tooltip.css";
import "../../shared/overlayMotion.css";

export type TooltipPadding = DensityPadding;

export type TooltipProps = React.ComponentPropsWithoutRef<
  typeof BaseTooltip.Root
> & {
  content: React.ReactNode;
  trigger: React.ReactElement;
  padding?: TooltipPadding;
};

export const Tooltip = (props: TooltipProps) => {
  const { trigger, content, padding = true, ...rootProps } = props;

  return (
    <BaseTooltip.Provider>
      <BaseTooltip.Root {...rootProps}>
        <BaseTooltip.Trigger render={trigger} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner className="dn-base-ui-tooltip-positioner">
            <BaseTooltip.Popup
              className="dn-base-ui-tooltip-popup dn-overlay-motion dn-overlay-motion-anchored"
              data-dn-padding={padding ? undefined : "false"}
              data-dn-radius="full"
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
