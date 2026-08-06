import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { DensityEmphasis, DensityLevel, DensityPresentation, DensitySize } from "density-css";
import React from "react";

export type DialogButtonEmphasis = DensityEmphasis;
export type DialogButtonPresentation = Extract<DensityPresentation, "button">;
export type DialogButtonSize = DensitySize;
export type DialogPopupLevel = DensityLevel;
export type DialogPopupPresentation = Extract<DensityPresentation, "card">;

export type DialogTriggerProps = BaseDialog.Trigger.Props & {
  "density-emphasis"?: DialogButtonEmphasis;
  "density-presentation"?: DialogButtonPresentation;
  "density-size"?: DialogButtonSize;
};

export type DialogCloseProps = BaseDialog.Close.Props & {
  "density-emphasis"?: DialogButtonEmphasis;
  "density-presentation"?: DialogButtonPresentation;
  "density-size"?: DialogButtonSize;
};

export type DialogPopupProps = BaseDialog.Popup.Props & {
  "density-level"?: DialogPopupLevel;
  "density-presentation"?: DialogPopupPresentation;
};

const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogTriggerProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BaseDialog.Trigger
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
      ref={ref}
    />
  );
});

DialogTrigger.displayName = "Dialog.Trigger";

const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...closeProps
  } = props;

  return (
    <BaseDialog.Close
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...closeProps}
      ref={ref}
    />
  );
});

DialogClose.displayName = "Dialog.Close";

const DialogPopup = React.forwardRef<HTMLDivElement, DialogPopupProps>((props, ref) => {
  const { "density-level": level = "3", "density-presentation": presentation = "card", ...popupProps } = props;

  return <BaseDialog.Popup data-dn-level={level} data-dn-presentation={presentation} {...popupProps} ref={ref} />;
});

DialogPopup.displayName = "Dialog.Popup";

export const Dialog = {
  Root: BaseDialog.Root,
  Trigger: DialogTrigger,
  Portal: BaseDialog.Portal,
  Backdrop: BaseDialog.Backdrop,
  Popup: DialogPopup,
  Title: BaseDialog.Title,
  Description: BaseDialog.Description,
  Close: DialogClose,
  Viewport: BaseDialog.Viewport,
};
