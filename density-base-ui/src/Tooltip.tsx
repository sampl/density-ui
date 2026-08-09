import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type {
  DensityLevel,
  DensityPresentation,
} from "density-css/contract";

export type TooltipPopupLevel = DensityLevel;
export type TooltipPopupPresentation = Extract<DensityPresentation, "card">;

export type TooltipProps = React.ComponentPropsWithoutRef<
  typeof BaseTooltip.Root
> & {
  content: React.ReactNode;
  children: React.ReactNode;
  "density-level"?: TooltipPopupLevel;
  "density-presentation"?: TooltipPopupPresentation;
};

export const Tooltip = (props: TooltipProps) => {
  const {
    children,
    content,
    "density-level": level = "3",
    "density-presentation": presentation = "card",
    ...rootProps
  } = props;

  return (
    <BaseTooltip.Provider>
      <BaseTooltip.Root {...rootProps}>
        <BaseTooltip.Trigger>{children}</BaseTooltip.Trigger>
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner>
            <BaseTooltip.Popup
              data-dn-level={level}
              data-dn-presentation={presentation}
            >
              <BaseTooltip.Arrow />
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
};

Tooltip.displayName = "Tooltip";
