import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type {
  DensityEmphasis,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./Dialog.css";
import { Heading } from "../Heading/Heading";

export type DialogButtonEmphasis = DensityEmphasis;
export type DialogButtonPresentation = Extract<DensityPresentation, "button">;
export type DialogButtonSize = DensitySize;
export type DialogPopupPresentation = Extract<DensityPresentation, "overlay">;
export type DialogPadding = DensityPadding;

export type DialogAction = {
  label: React.ReactNode;
  emphasis?: DialogButtonEmphasis;
  destructive?: boolean;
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
  emphasis?: DialogButtonEmphasis;
  size?: DialogButtonSize;
  popupPresentation?: DialogPopupPresentation;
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
    emphasis,
    size,
    popupPresentation: popupPresentation = "overlay",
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
          data-dn-presentation={popupPresentation}
          data-dn-padding={padding}
          data-dn-radius="sm"
          data-dn-shadow="md"
          data-dn-size={size}
        >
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
                  data-dn-emphasis={action["emphasis"] ?? "ghost-primary"}
                  data-dn-presentation="button"
                  data-dn-size={size}
                  data-dn-destructive={action.destructive ? "" : undefined}
                >
                  {action.label}
                </BaseDialog.Close>
              ))}
            </div>
          ) : (
            <BaseDialog.Close
              className="dn-base-ui-dialog-close"
              data-dn-emphasis="ghost-primary"
              data-dn-presentation="button"
              data-dn-size={size}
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
