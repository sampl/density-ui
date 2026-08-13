import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type {
  DensityEmphasis,
  DensityDepth,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./Dialog.css";
import { SectionTitle } from "./SectionTitle";

export type DialogButtonEmphasis = DensityEmphasis;
export type DialogButtonPresentation = Extract<DensityPresentation, "button">;
export type DialogButtonSize = DensitySize;
export type DialogPopupDepth = DensityDepth;
export type DialogPopupPresentation = Extract<DensityPresentation, "overlay">;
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
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  actions?: DialogAction[];
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
  emphasis?: DialogButtonEmphasis;
  presentation?: DialogButtonPresentation;
  size?: DialogButtonSize;
  depth?: DialogPopupDepth;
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
    presentation: presentation = "button",
    size,
    depth = "1",
    popupPresentation: popupPresentation = "overlay",
    padding = "xl",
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
          data-dn-depth={depth}
          data-dn-emphasis={emphasis}
          data-dn-presentation={popupPresentation}
          data-dn-padding={padding}
          data-dn-size={size}
        >
          <SectionTitle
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
