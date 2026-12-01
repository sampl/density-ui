import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import "./Dialog.css";
import "../../shared/overlayMotion.css";
import { Button, type ButtonProps } from "../Button/Button";
import { Close } from "../Close/Close";
import { FormActions, type FormAction } from "../FormActions/FormActions";
import { Heading } from "../Heading/Heading";

export type DialogButtonEmphasis = DensityEmphasis;
export type DialogButtonSize = DensitySize;
export type DialogPadding = DensityPadding;

export type DialogProps = React.ComponentPropsWithoutRef<
  typeof BaseDialog.Root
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
  emphasis?: DialogButtonEmphasis;
  size?: DialogButtonSize;
  padding?: DialogPadding;
};

export const Dialog = (props: DialogProps) => {
  const {
    trigger,
    title,
    subtitle,
    childrenStart,
    childrenEnd,
    actions,
    children,
    closeLabel = "Close",
    dismissable = false,
    emphasis,
    size,
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BaseDialog.Root {...rootProps}>
      {trigger != null ? (
        <BaseDialog.Trigger
          nativeButton={
            trigger.type === "button" ||
            (trigger.type === Button &&
              React.isValidElement<ButtonProps>(trigger) &&
              trigger.props.nativeButton !== false)
          }
          render={trigger}
        />
      ) : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="dn-base-ui-dialog-backdrop dn-overlay-motion dn-overlay-motion-backdrop" />
        <BaseDialog.Popup
          className="dn-base-ui-dialog-popup dn-overlay-motion dn-overlay-motion-modal"
          data-dn-emphasis={emphasis}
          data-dn-padding={padding}
          data-dn-radius="sm"
          data-dn-shadow="md"
          data-dn-size={size}
        >
          {dismissable ? (
            <BaseDialog.Close
              render={
                <Close
                  className="dn-base-ui-dialog-dismiss"
                  appearance="ghost"
                  emphasis="primary"
                  size={size}
                />
              }
            />
          ) : null}
          <Heading
            className="dn-base-ui-dialog-heading"
            title={
              title != null ? (
                <BaseDialog.Title>{title}</BaseDialog.Title>
              ) : null
            }
            subtitle={
              subtitle != null ? (
                <BaseDialog.Description>{subtitle}</BaseDialog.Description>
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
                <BaseDialog.Close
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
                </BaseDialog.Close>
              ))
            ) : (
              <BaseDialog.Close
                render={
                  <Button appearance="ghost" emphasis="primary" size={size} />
                }
              >
                {closeLabel}
              </BaseDialog.Close>
            )}
          </FormActions>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};

Dialog.displayName = "Dialog";
