import * as React from "react";
import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type DrawerButtonEmphasis = DensityEmphasis;
export type DrawerButtonPresentation = Extract<DensityPresentation, "button">;
export type DrawerButtonSize = DensitySize;
export type DrawerPopupLevel = DensityLevel;
export type DrawerPopupPresentation = Extract<DensityPresentation, "card">;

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
        <BaseDrawer.Backdrop />
        <BaseDrawer.Popup
          data-dn-level={level}
          data-dn-presentation={popupPresentation}
        >
          <BaseDrawer.Content>
            {title != null ? (
              <BaseDrawer.Title>{title}</BaseDrawer.Title>
            ) : null}
            {description != null ? (
              <BaseDrawer.Description>{description}</BaseDrawer.Description>
            ) : null}
            {children}
            {actions ? (
              <div>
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
                data-dn-emphasis="ghost"
                data-dn-presentation="button"
                data-dn-size={size}
              >
                {closeLabel}
              </BaseDrawer.Close>
            )}
          </BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
};

Drawer.displayName = "Drawer";
