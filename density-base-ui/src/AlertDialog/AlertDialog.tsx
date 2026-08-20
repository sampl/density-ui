import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type {
  DensityEmphasis,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./AlertDialog.css";
import { Heading } from "../Heading/Heading";

export type AlertDialogButtonEmphasis = DensityEmphasis;
export type AlertDialogButtonPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type AlertDialogButtonSize = DensitySize;
export type AlertDialogPopupPresentation = Extract<
  DensityPresentation,
  "overlay"
>;
export type AlertDialogPadding = DensityPadding;

export type AlertDialogAction = {
  label: React.ReactNode;
  emphasis?: AlertDialogButtonEmphasis;
};

export type AlertDialogConfirmAction = AlertDialogAction & {
  destructive?: boolean;
};

export type AlertDialogProps = React.ComponentPropsWithoutRef<
  typeof BaseAlertDialog.Root
> & {
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  actions?: AlertDialogAction[];
  confirmAction?: AlertDialogConfirmAction;
  children?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  emphasis?: AlertDialogButtonEmphasis;
  size?: AlertDialogButtonSize;
  popupPresentation?: AlertDialogPopupPresentation;
  padding?: AlertDialogPadding;
};

export const AlertDialog = (props: AlertDialogProps) => {
  const {
    trigger,
    title,
    subtitle,
    childrenStart,
    childrenEnd,
    actions,
    confirmAction,
    children,
    cancelLabel = "Cancel",
    emphasis,
    size,
    popupPresentation: popupPresentation = "overlay",
    padding = "xl",
    ...rootProps
  } = props;

  return (
    <BaseAlertDialog.Root {...rootProps}>
      {trigger != null ? (
        <BaseAlertDialog.Trigger
          nativeButton={trigger.type === "button"}
          render={trigger}
        />
      ) : null}
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className="dn-base-ui-alert-dialog-backdrop" />
        <BaseAlertDialog.Popup
          className="dn-base-ui-alert-dialog-popup"
          data-dn-emphasis={emphasis}
          data-dn-presentation={popupPresentation}
          data-dn-padding={padding}
          data-dn-radius="sm"
          data-dn-shadow="md"
          data-dn-size={size}
        >
          <Heading
            title={
              title != null ? (
                <BaseAlertDialog.Title>{title}</BaseAlertDialog.Title>
              ) : null
            }
            subtitle={
              subtitle != null ? (
                <BaseAlertDialog.Description>
                  {subtitle}
                </BaseAlertDialog.Description>
              ) : null
            }
            childrenStart={childrenStart}
            childrenEnd={childrenEnd}
            emphasis={emphasis}
            size={size}
          />
          {children}
          {actions != null || confirmAction != null ? (
            <div className="dn-base-ui-alert-dialog-actions">
              {actions?.map((action, index) => (
                <BaseAlertDialog.Close
                  key={index}
                  data-dn-emphasis={action["emphasis"] ?? "ghost-primary"}
                  data-dn-presentation="button"
                  data-dn-size={size}
                >
                  {action.label}
                </BaseAlertDialog.Close>
              ))}
              {confirmAction != null ? (
                <BaseAlertDialog.Close
                  data-dn-emphasis={confirmAction.emphasis ?? "ghost-primary"}
                  data-dn-presentation="button"
                  data-dn-size={size}
                  data-dn-destructive={
                    confirmAction.destructive === false ? undefined : ""
                  }
                >
                  {confirmAction.label}
                </BaseAlertDialog.Close>
              ) : null}
            </div>
          ) : (
            <BaseAlertDialog.Close
              className="dn-base-ui-alert-dialog-close"
              data-dn-emphasis="ghost-primary"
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
