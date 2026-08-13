import * as React from "react";
import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type {
  DensityEmphasis,
  DensityDepth,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./Drawer.css";
import { SectionTitle } from "./SectionTitle";

export type DrawerButtonEmphasis = DensityEmphasis;
export type DrawerButtonPresentation = Extract<DensityPresentation, "button">;
export type DrawerButtonSize = DensitySize;
export type DrawerPopupDepth = DensityDepth;
export type DrawerPopupPresentation = Extract<DensityPresentation, "overlay">;
export type DrawerPadding = DensityPadding;

export type DrawerAction = {
  label: React.ReactNode;
  emphasis?: DrawerButtonEmphasis;
};

export type DrawerProps = React.ComponentPropsWithoutRef<
  typeof BaseDrawer.Root
> & {
  trigger: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  actions?: DrawerAction[];
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
  emphasis?: DrawerButtonEmphasis;
  presentation?: DrawerButtonPresentation;
  size?: DrawerButtonSize;
  depth?: DrawerPopupDepth;
  popupPresentation?: DrawerPopupPresentation;
  padding?: DrawerPadding;
};

export const Drawer = (props: DrawerProps) => {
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
    <BaseDrawer.Root swipeDirection="down" {...rootProps}>
      <BaseDrawer.Trigger
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
      >
        {trigger}
      </BaseDrawer.Trigger>
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className="dn-base-ui-drawer-backdrop" />
        <BaseDrawer.Viewport className="dn-base-ui-drawer-viewport">
          <BaseDrawer.Popup
            className="dn-base-ui-drawer-popup"
            data-dn-depth={depth}
            data-dn-emphasis={emphasis}
            data-dn-presentation={popupPresentation}
            data-dn-padding={padding}
            data-dn-size={size}
          >
            <div aria-hidden="true" className="dn-base-ui-drawer-handle" />
            <BaseDrawer.Content
              className="dn-base-ui-drawer-content"
              data-base-ui-swipe-ignore=""
            >
              <SectionTitle
                title={
                  title != null ? (
                    <BaseDrawer.Title>{title}</BaseDrawer.Title>
                  ) : null
                }
                subtitle={
                  subtitle != null ? (
                    <BaseDrawer.Description>{subtitle}</BaseDrawer.Description>
                  ) : null
                }
                childrenStart={childrenStart}
                childrenEnd={childrenEnd}
                emphasis={emphasis}
                size={size}
              />
              {children}
              {actions ? (
                <div className="dn-base-ui-drawer-actions">
                  {actions.map((action, index) => (
                    <BaseDrawer.Close
                      key={index}
                      data-dn-emphasis={action["emphasis"] ?? "ghost"}
                      data-dn-presentation="button"
                      data-dn-size={size}
                    >
                      {action.label}
                    </BaseDrawer.Close>
                  ))}
                </div>
              ) : (
                <BaseDrawer.Close
                  className="dn-base-ui-drawer-close"
                  data-dn-emphasis="ghost"
                  data-dn-presentation="button"
                  data-dn-size={size}
                >
                  {closeLabel}
                </BaseDrawer.Close>
              )}
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
};

Drawer.displayName = "Drawer";
