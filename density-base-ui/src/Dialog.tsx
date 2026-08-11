import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./Dialog.css";

export type DialogButtonEmphasis = DensityEmphasis;
export type DialogButtonPresentation = Extract<DensityPresentation, "button">;
export type DialogButtonSize = DensitySize;
export type DialogPopupLevel = DensityLevel;
export type DialogPopupPresentation = Extract<DensityPresentation, "card">;
export type DialogPadding = DensityPadding;

export type DialogAction = {
  label: React.ReactNode;
  emphasis?: DialogButtonEmphasis;
};

export type DialogProps = React.ComponentPropsWithoutRef<
  typeof BaseDialog.Root
> & {
  trigger: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: DialogAction[];
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
  emphasis?: DialogButtonEmphasis;
  presentation?: DialogButtonPresentation;
  size?: DialogButtonSize;
  level?: DialogPopupLevel;
  popupPresentation?: DialogPopupPresentation;
  padding?: DialogPadding;
};

export const Dialog = (props: DialogProps) => {
  const {
    trigger,
    title,
    description,
    actions,
    children,
    closeLabel = "Close",
    emphasis: emphasis = "secondary",
    presentation: presentation = "button",
    size: size = "md",
    level: level = "3",
    popupPresentation: popupPresentation = "card",
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BaseDialog.Root {...rootProps}>
      <BaseDialog.Trigger
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
      >
        {trigger}
      </BaseDialog.Trigger>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="dn-base-ui-dialog-backdrop" />
        <BaseDialog.Popup
          className="dn-base-ui-dialog-popup"
          data-dn-level={level}
          data-dn-presentation={popupPresentation}
          data-dn-padding={padding}
        >
          {title != null ? (
            <BaseDialog.Title className="dn-base-ui-dialog-title">
              {title}
            </BaseDialog.Title>
          ) : null}
          {description != null ? (
            <BaseDialog.Description className="dn-base-ui-dialog-description">
              {description}
            </BaseDialog.Description>
          ) : null}
          {children}
          {actions ? (
            <div className="dn-base-ui-dialog-actions">
              {actions.map((action, index) => (
                <BaseDialog.Close
                  key={index}
                  data-dn-emphasis={action["emphasis"] ?? "ghost"}
                  data-dn-presentation="button"
                  data-dn-size={size}
                >
                  {action.label}
                </BaseDialog.Close>
              ))}
            </div>
          ) : (
            <BaseDialog.Close
              className="dn-base-ui-dialog-close"
              data-dn-emphasis="ghost"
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
