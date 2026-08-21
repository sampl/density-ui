import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type {
  DensityColor,
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import "./Dialog.css";
import { Button } from "../Button/Button";
import { Close } from "../Close/Close";
import { Heading } from "../Heading/Heading";

export type DialogButtonEmphasis = DensityEmphasis;
export type DialogButtonColor = DensityColor;
export type DialogButtonSize = DensitySize;
export type DialogPadding = DensityPadding;

export type DialogAction = {
  label: React.ReactNode;
  color?: DialogButtonColor;
  emphasis?: DialogButtonEmphasis;
};

export type DialogProps = React.ComponentPropsWithoutRef<
  typeof BaseDialog.Root
> & {
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  actions?: DialogAction[];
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
    padding = "xl",
    ...rootProps
  } = props;

  return (
    <BaseDialog.Root {...rootProps}>
      {trigger != null ? (
        <BaseDialog.Trigger
          nativeButton={trigger.type === "button"}
          render={trigger}
        />
      ) : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="dn-base-ui-dialog-backdrop" />
        <BaseDialog.Popup
          className="dn-base-ui-dialog-popup"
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
                  emphasis="ghost-primary"
                  size={size}
                />
              }
            />
          ) : null}
          <Heading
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
          {actions ? (
            <div className="dn-base-ui-dialog-actions">
              {actions.map((action, index) => (
                <BaseDialog.Close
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
                </BaseDialog.Close>
              ))}
            </div>
          ) : (
            <BaseDialog.Close
              render={
                <Button
                  className="dn-base-ui-dialog-close"
                  emphasis="ghost-primary"
                  size={size}
                />
              }
            >
              {closeLabel}
            </BaseDialog.Close>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};

Dialog.displayName = "Dialog";
