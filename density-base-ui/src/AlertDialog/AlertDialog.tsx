import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type {
  DensityColor,
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import "./AlertDialog.css";
import { Button } from "../Button/Button";
import { Close } from "../Close/Close";
import { Heading } from "../Heading/Heading";

export type AlertDialogButtonEmphasis = DensityEmphasis;
export type AlertDialogButtonColor = DensityColor;
export type AlertDialogButtonSize = DensitySize;
export type AlertDialogPadding = DensityPadding;

export type AlertDialogAction = {
  label: React.ReactNode;
  color?: AlertDialogButtonColor;
  emphasis?: AlertDialogButtonEmphasis;
};

export type AlertDialogConfirmAction = AlertDialogAction;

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
  dismissable?: boolean;
  emphasis?: AlertDialogButtonEmphasis;
  size?: AlertDialogButtonSize;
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
    dismissable = false,
    emphasis,
    size,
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
          data-dn-padding={padding}
          data-dn-radius="sm"
          data-dn-shadow="md"
          data-dn-size={size}
        >
          {dismissable ? (
            <BaseAlertDialog.Close
              render={
                <Close
                  className="dn-base-ui-alert-dialog-dismiss"
                  emphasis="ghost-primary"
                  size={size}
                />
              }
            />
          ) : null}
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
                  render={
                    <Button
                      color={action.color}
                      emphasis={action["emphasis"] ?? "ghost-primary"}
                      size={size}
                    />
                  }
                >
                  {action.label}
                </BaseAlertDialog.Close>
              ))}
              {confirmAction != null ? (
                <BaseAlertDialog.Close
                  render={
                    <Button
                      color={confirmAction.color ?? "destructive"}
                      emphasis={confirmAction.emphasis ?? "ghost-primary"}
                      size={size}
                    />
                  }
                >
                  {confirmAction.label}
                </BaseAlertDialog.Close>
              ) : null}
            </div>
          ) : (
            <BaseAlertDialog.Close
              render={
                <Button
                  className="dn-base-ui-alert-dialog-close"
                  emphasis="ghost-primary"
                  size={size}
                />
              }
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
