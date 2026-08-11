import * as React from "react";
import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./Drawer.css";

export type DrawerButtonEmphasis = DensityEmphasis;
export type DrawerButtonPresentation = Extract<DensityPresentation, "button">;
export type DrawerButtonSize = DensitySize;
export type DrawerPopupLevel = DensityLevel;
export type DrawerPopupPresentation = Extract<DensityPresentation, "card">;
export type DrawerPadding = DensityPadding;

export type DrawerAction = {
  label: React.ReactNode;
  "density-emphasis"?: DrawerButtonEmphasis;
};

export type DrawerProps = React.ComponentPropsWithoutRef<
  typeof BaseDrawer.Root
> & {
  trigger: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  actions?: DrawerAction[];
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
  "density-emphasis"?: DrawerButtonEmphasis;
  "density-presentation"?: DrawerButtonPresentation;
  "density-size"?: DrawerButtonSize;
  "density-level"?: DrawerPopupLevel;
  "density-popup-presentation"?: DrawerPopupPresentation;
  padding?: DrawerPadding;
};

export const Drawer = (props: DrawerProps) => {
  const {
    trigger,
    title,
    description,
    actions,
    children,
    closeLabel = "Close",
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    "density-level": level = "3",
    "density-popup-presentation": popupPresentation = "card",
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BaseDrawer.Root {...rootProps}>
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
            data-dn-level={level}
            data-dn-presentation={popupPresentation}
          >
            <BaseDrawer.Content
              className="dn-base-ui-drawer-content"
              data-dn-padding={padding}
            >
              {title != null ? (
                <BaseDrawer.Title className="dn-base-ui-drawer-title">
                  {title}
                </BaseDrawer.Title>
              ) : null}
              {description != null ? (
                <BaseDrawer.Description className="dn-base-ui-drawer-description">
                  {description}
                </BaseDrawer.Description>
              ) : null}
              {children}
              {actions ? (
                <div className="dn-base-ui-drawer-actions">
                  {actions.map((action, index) => (
                    <BaseDrawer.Close
                      key={index}
                      data-dn-emphasis={action["density-emphasis"] ?? "ghost"}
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
