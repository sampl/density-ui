import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { DensityLevel, DensityPresentation } from "density-css";
import React from "react";

export type TooltipPopupLevel = DensityLevel;
export type TooltipPopupPresentation = Extract<DensityPresentation, "card">;

export type TooltipPopupProps = BaseTooltip.Popup.Props & {
  "density-level"?: TooltipPopupLevel;
  "density-presentation"?: TooltipPopupPresentation;
};

const TooltipPopup = React.forwardRef<HTMLDivElement, TooltipPopupProps>((props, ref) => {
  const { "density-level": level = "3", "density-presentation": presentation = "card", ...popupProps } = props;

  return <BaseTooltip.Popup data-dn-level={level} data-dn-presentation={presentation} {...popupProps} ref={ref} />;
});

TooltipPopup.displayName = "Tooltip.Popup";

export const Tooltip = {
  Provider: BaseTooltip.Provider,
  Root: BaseTooltip.Root,
  Trigger: BaseTooltip.Trigger,
  Portal: BaseTooltip.Portal,
  Positioner: BaseTooltip.Positioner,
  Popup: TooltipPopup,
  Viewport: BaseTooltip.Viewport,
  Arrow: BaseTooltip.Arrow,
};
