import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type {
  DensityLevel,
  DensityPadding,
  DensityPresentation,
} from "density-css/contract";
import "./Tooltip.css";

export type TooltipPopupLevel = DensityLevel;
export type TooltipPopupPresentation = Extract<DensityPresentation, "card">;
export type TooltipPadding = DensityPadding;

export type TooltipProps = React.ComponentPropsWithoutRef<
  typeof BaseTooltip.Root
> & {
  content: React.ReactNode;
  children: React.ReactNode;
  "density-level"?: TooltipPopupLevel;
  "density-presentation"?: TooltipPopupPresentation;
  padding?: TooltipPadding;
};

export const Tooltip = (props: TooltipProps) => {
  const {
    children,
    content,
    "density-level": level = "3",
    "density-presentation": presentation = "card",
    padding = "sm",
    ...rootProps
  } = props;

  return (
    <BaseTooltip.Provider>
      <BaseTooltip.Root {...rootProps}>
        <BaseTooltip.Trigger>{children}</BaseTooltip.Trigger>
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner className="dn-base-ui-tooltip-positioner">
            <BaseTooltip.Popup
              className="dn-base-ui-tooltip-popup"
              data-dn-level={level}
              data-dn-presentation={presentation}
              data-dn-padding={padding}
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
