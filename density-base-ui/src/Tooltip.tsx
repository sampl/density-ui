import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type {
  DensityDepth,
  DensityPadding,
  DensityPresentation,
} from "density-css/contract";
import "./Tooltip.css";

export type TooltipPopupDepth = DensityDepth;
export type TooltipPopupPresentation = Extract<DensityPresentation, "pill">;
export type TooltipPadding = DensityPadding;

export type TooltipProps = React.ComponentPropsWithoutRef<
  typeof BaseTooltip.Root
> & {
  content: React.ReactNode;
  children: React.ReactNode;
  depth?: TooltipPopupDepth;
  presentation?: TooltipPopupPresentation;
  padding?: TooltipPadding;
};

export const Tooltip = (props: TooltipProps) => {
  const {
    children,
    content,
    depth = "1",
    presentation: presentation = "pill",
    padding = "sm",
    ...rootProps
  } = props;

  return (
    <BaseTooltip.Provider>
      <BaseTooltip.Root {...rootProps}>
        <BaseTooltip.Trigger className="dn-base-ui-tooltip-trigger">
          {children}
        </BaseTooltip.Trigger>
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner className="dn-base-ui-tooltip-positioner">
            <BaseTooltip.Popup
              className="dn-base-ui-tooltip-popup"
              data-dn-depth={depth}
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
