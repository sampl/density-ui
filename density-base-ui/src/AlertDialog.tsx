import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./AlertDialog.css";

export type AlertDialogButtonEmphasis = DensityEmphasis;
export type AlertDialogButtonPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type AlertDialogButtonSize = DensitySize;
export type AlertDialogPopupLevel = DensityLevel;
export type AlertDialogPopupPresentation = Extract<DensityPresentation, "card">;
export type AlertDialogPadding = DensityPadding;

export type AlertDialogAction = {
  label: React.ReactNode;
  emphasis?: AlertDialogButtonEmphasis;
};

export type AlertDialogProps = React.ComponentPropsWithoutRef<
  typeof BaseAlertDialog.Root
> & {
  trigger: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: AlertDialogAction[];
  children?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  emphasis?: AlertDialogButtonEmphasis;
  presentation?: AlertDialogButtonPresentation;
  size?: AlertDialogButtonSize;
  level?: AlertDialogPopupLevel;
  popupPresentation?: AlertDialogPopupPresentation;
  padding?: AlertDialogPadding;
};

export const AlertDialog = (props: AlertDialogProps) => {
  const {
    trigger,
    title,
    description,
    actions,
    children,
    cancelLabel = "Cancel",
    emphasis: emphasis = "secondary",
    presentation: presentation = "button",
    size: size = "md",
    level: level = "3",
    popupPresentation: popupPresentation = "card",
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BaseAlertDialog.Root {...rootProps}>
      <BaseAlertDialog.Trigger
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
      >
        {trigger}
      </BaseAlertDialog.Trigger>
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className="dn-base-ui-alert-dialog-backdrop" />
        <BaseAlertDialog.Popup
          className="dn-base-ui-alert-dialog-popup"
          data-dn-level={level}
          data-dn-presentation={popupPresentation}
          data-dn-padding={padding}
        >
          {title != null ? (
            <BaseAlertDialog.Title className="dn-base-ui-alert-dialog-title">
              {title}
            </BaseAlertDialog.Title>
          ) : null}
          {description != null ? (
            <BaseAlertDialog.Description className="dn-base-ui-alert-dialog-description">
              {description}
            </BaseAlertDialog.Description>
          ) : null}
          {children}
          {actions ? (
            <div className="dn-base-ui-alert-dialog-actions">
              {actions.map((action, index) => (
                <BaseAlertDialog.Close
                  key={index}
                  data-dn-emphasis={action["emphasis"] ?? "ghost"}
                  data-dn-presentation="button"
                  data-dn-size={size}
                >
                  {action.label}
                </BaseAlertDialog.Close>
              ))}
            </div>
          ) : (
            <BaseAlertDialog.Close
              className="dn-base-ui-alert-dialog-close"
              data-dn-emphasis="ghost"
              data-dn-presentation="button"
              data-dn-size={size}
            >
              {cancelLabel}
            </BaseAlertDialog.Close>
          )}
        </BaseAlertDialog.Popup>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
};

AlertDialog.displayName = "AlertDialog";
