import * as React from "react";
import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type {
  DensityColor,
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import "./Drawer.css";
import { Button } from "../Button/Button";
import { Close } from "../Close/Close";
import { Heading } from "../Heading/Heading";

export type DrawerButtonEmphasis = DensityEmphasis;
export type DrawerButtonColor = DensityColor;
export type DrawerButtonSize = DensitySize;
export type DrawerPadding = DensityPadding;

export type DrawerAction = {
  label: React.ReactNode;
  color?: DrawerButtonColor;
  emphasis?: DrawerButtonEmphasis;
};

export type DrawerProps = React.ComponentPropsWithoutRef<
  typeof BaseDrawer.Root
> & {
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  actions?: DrawerAction[];
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
  dismissable?: boolean;
  emphasis?: DrawerButtonEmphasis;
  size?: DrawerButtonSize;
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
    dismissable = false,
    emphasis,
    size,
    padding = "xl",
    ...rootProps
  } = props;

  return (
    <BaseDrawer.Root swipeDirection="down" {...rootProps}>
      {trigger != null ? (
        <BaseDrawer.Trigger
          nativeButton={trigger.type === "button"}
          render={trigger}
        />
      ) : null}
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className="dn-base-ui-drawer-backdrop" />
        <BaseDrawer.Viewport className="dn-base-ui-drawer-viewport">
          <BaseDrawer.Popup
            className="dn-base-ui-drawer-popup"
            data-dn-emphasis={emphasis}
            data-dn-padding={padding}
            data-dn-radius="sm"
            data-dn-shadow="md"
            data-dn-size={size}
          >
            <div
              aria-hidden="true"
              className="dn-base-ui-drawer-handle"
              data-dn-radius="sm"
            />
            {dismissable ? (
              <BaseDrawer.Close
                render={
                  <Close
                    className="dn-base-ui-drawer-dismiss"
                    emphasis="ghost-primary"
                    size={size}
                  />
                }
              />
            ) : null}
            <BaseDrawer.Content
              className="dn-base-ui-drawer-content"
              data-base-ui-swipe-ignore=""
            >
              <Heading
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
                      render={
                        <Button
                          color={action.color}
                          emphasis={action["emphasis"] ?? "ghost-primary"}
                          size={size}
                        />
                      }
                    >
                      {action.label}
                    </BaseDrawer.Close>
                  ))}
                </div>
              ) : (
                <BaseDrawer.Close
                  render={
                    <Button
                      className="dn-base-ui-drawer-close"
                      emphasis="ghost-primary"
                      size={size}
                    />
                  }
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
