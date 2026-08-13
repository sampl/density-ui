import * as React from "react";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type {
  DensityEmphasis,
  DensityDepth,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./AlertDialog.css";
import { SectionTitle } from "./SectionTitle";

export type AlertDialogButtonEmphasis = DensityEmphasis;
export type AlertDialogButtonPresentation = Extract<
  DensityPresentation,
  "button"
>;
export type AlertDialogButtonSize = DensitySize;
export type AlertDialogPopupDepth = DensityDepth;
export type AlertDialogPopupPresentation = Extract<
  DensityPresentation,
  "overlay"
>;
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
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  actions?: AlertDialogAction[];
  children?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  emphasis?: AlertDialogButtonEmphasis;
  presentation?: AlertDialogButtonPresentation;
  size?: AlertDialogButtonSize;
  depth?: AlertDialogPopupDepth;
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
    children,
    cancelLabel = "Cancel",
    emphasis,
    presentation: presentation = "button",
    size,
    depth = "1",
    popupPresentation: popupPresentation = "overlay",
    padding = "xl",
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
          data-dn-depth={depth}
          data-dn-emphasis={emphasis}
          data-dn-presentation={popupPresentation}
          data-dn-padding={padding}
          data-dn-size={size}
        >
          <SectionTitle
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
