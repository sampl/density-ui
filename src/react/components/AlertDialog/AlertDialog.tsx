import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import "./AlertDialog.css";
import "../../shared/overlayMotion.css";
import { Button } from "../Button/Button";
import { Close } from "../Close/Close";
import { FormActions, type FormAction } from "../FormActions/FormActions";
import { Heading } from "../Heading/Heading";

export type AlertDialogButtonEmphasis = DensityEmphasis;
export type AlertDialogButtonSize = DensitySize;
export type AlertDialogPadding = DensityPadding;

export type AlertDialogProps = React.ComponentPropsWithoutRef<
  typeof BaseAlertDialog.Root
> & {
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  actions?: FormAction[];
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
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
    children,
    closeLabel = "Cancel",
    dismissable = false,
    emphasis,
    size,
    padding = "md",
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
        <BaseAlertDialog.Backdrop className="dn-base-ui-alert-dialog-backdrop dn-overlay-motion dn-overlay-motion-backdrop" />
        <BaseAlertDialog.Popup
          className="dn-base-ui-alert-dialog-popup dn-overlay-motion dn-overlay-motion-modal"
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
                  appearance="ghost"
                  emphasis="primary"
                  size={size}
                />
              }
            />
          ) : null}
          <Heading
            className="dn-base-ui-alert-dialog-heading"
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
          <FormActions>
            {actions != null ? (
              actions.map((action, index) => (
                <BaseAlertDialog.Close
                  key={index}
                  render={
                    <Button
                      color={action.color}
                      appearance={
                        action.appearance ??
                        (action.color || action.emphasis ? "filled" : "ghost")
                      }
                      emphasis={action.emphasis ?? "primary"}
                      size={size}
                    />
                  }
                >
                  {action.label}
                </BaseAlertDialog.Close>
              ))
            ) : (
              <BaseAlertDialog.Close
                render={
                  <Button appearance="ghost" emphasis="primary" size={size} />
                }
              >
                {closeLabel}
              </BaseAlertDialog.Close>
            )}
          </FormActions>
        </BaseAlertDialog.Popup>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
};

AlertDialog.displayName = "AlertDialog";
