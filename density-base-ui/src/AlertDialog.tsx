import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { DensityEmphasis, DensityLevel, DensityPresentation, DensitySize } from "density-css";
import React from "react";

export type AlertDialogButtonEmphasis = DensityEmphasis;
export type AlertDialogButtonPresentation = Extract<DensityPresentation, "button">;
export type AlertDialogButtonSize = DensitySize;
export type AlertDialogPopupLevel = DensityLevel;
export type AlertDialogPopupPresentation = Extract<DensityPresentation, "card">;

export type AlertDialogTriggerProps = BaseAlertDialog.Trigger.Props & {
  "density-emphasis"?: AlertDialogButtonEmphasis;
  "density-presentation"?: AlertDialogButtonPresentation;
  "density-size"?: AlertDialogButtonSize;
};

export type AlertDialogCloseProps = BaseAlertDialog.Close.Props & {
  "density-emphasis"?: AlertDialogButtonEmphasis;
  "density-presentation"?: AlertDialogButtonPresentation;
  "density-size"?: AlertDialogButtonSize;
};

export type AlertDialogPopupProps = BaseAlertDialog.Popup.Props & {
  "density-level"?: AlertDialogPopupLevel;
  "density-presentation"?: AlertDialogPopupPresentation;
};

const AlertDialogTrigger = React.forwardRef<HTMLButtonElement, AlertDialogTriggerProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BaseAlertDialog.Trigger
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
      ref={ref}
    />
  );
});

AlertDialogTrigger.displayName = "AlertDialog.Trigger";

const AlertDialogClose = React.forwardRef<HTMLButtonElement, AlertDialogCloseProps>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...closeProps
  } = props;

  return (
    <BaseAlertDialog.Close
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...closeProps}
      ref={ref}
    />
  );
});

AlertDialogClose.displayName = "AlertDialog.Close";

const AlertDialogPopup = React.forwardRef<HTMLDivElement, AlertDialogPopupProps>((props, ref) => {
  const { "density-level": level = "3", "density-presentation": presentation = "card", ...popupProps } = props;

  return <BaseAlertDialog.Popup data-dn-level={level} data-dn-presentation={presentation} {...popupProps} ref={ref} />;
});

AlertDialogPopup.displayName = "AlertDialog.Popup";

export const AlertDialog = {
  Root: BaseAlertDialog.Root,
  Trigger: AlertDialogTrigger,
  Portal: BaseAlertDialog.Portal,
  Backdrop: BaseAlertDialog.Backdrop,
  Popup: AlertDialogPopup,
  Title: BaseAlertDialog.Title,
  Description: BaseAlertDialog.Description,
  Close: AlertDialogClose,
  Viewport: BaseAlertDialog.Viewport,
};
