import { Popover as BasePopover } from "@base-ui/react/popover";
import type { DensityEmphasis, DensityLevel, DensityPresentation, DensitySize } from "density-css";
import React from "react";

export type PopoverButtonEmphasis = DensityEmphasis;
export type PopoverButtonPresentation = Extract<DensityPresentation, "button">;
export type PopoverButtonSize = DensitySize;
export type PopoverPopupLevel = DensityLevel;
export type PopoverPopupPresentation = Extract<DensityPresentation, "card">;

export type PopoverTriggerProps = BasePopover.Trigger.Props & {
  "density-emphasis"?: PopoverButtonEmphasis;
  "density-presentation"?: PopoverButtonPresentation;
  "density-size"?: PopoverButtonSize;
};

export type PopoverCloseProps = BasePopover.Close.Props & {
  "density-emphasis"?: PopoverButtonEmphasis;
  "density-presentation"?: PopoverButtonPresentation;
  "density-size"?: PopoverButtonSize;
};

export type PopoverPopupProps = BasePopover.Popup.Props & {
  "density-level"?: PopoverPopupLevel;
  "density-presentation"?: PopoverPopupPresentation;
};

const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BasePopover.Trigger
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
      ref={ref}
    />
  );
});

PopoverTrigger.displayName = "Popover.Trigger";

const PopoverClose = React.forwardRef<HTMLButtonElement, PopoverCloseProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...closeProps
  } = props;

  return (
    <BasePopover.Close
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...closeProps}
      ref={ref}
    />
  );
});

PopoverClose.displayName = "Popover.Close";

const PopoverPopup = React.forwardRef<HTMLDivElement, PopoverPopupProps>((props, ref) => {
  const { "density-level": level = "3", "density-presentation": presentation = "card", ...popupProps } = props;

  return <BasePopover.Popup data-dn-level={level} data-dn-presentation={presentation} {...popupProps} ref={ref} />;
});

PopoverPopup.displayName = "Popover.Popup";

export const Popover = {
  Root: BasePopover.Root,
  Trigger: PopoverTrigger,
  Portal: BasePopover.Portal,
  Positioner: BasePopover.Positioner,
  Popup: PopoverPopup,
  Arrow: BasePopover.Arrow,
  Backdrop: BasePopover.Backdrop,
  Title: BasePopover.Title,
  Description: BasePopover.Description,
  Close: PopoverClose,
  Viewport: BasePopover.Viewport,
};
