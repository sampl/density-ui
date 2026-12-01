import * as React from "react";
import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import "./Drawer.css";
import "../../shared/overlayMotion.css";
import { Button, type ButtonProps } from "../Button/Button";
import { Close } from "../Close/Close";
import { FormActions, type FormAction } from "../FormActions/FormActions";
import { Heading } from "../Heading/Heading";

export type DrawerButtonEmphasis = DensityEmphasis;
export type DrawerButtonSize = DensitySize;
export type DrawerPadding = DensityPadding;

export type DrawerProps = React.ComponentPropsWithoutRef<
  typeof BaseDrawer.Root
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
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BaseDrawer.Root swipeDirection="down" {...rootProps}>
      {trigger != null ? (
        <BaseDrawer.Trigger
          nativeButton={
            trigger.type === "button" ||
            (trigger.type === Button &&
              React.isValidElement<ButtonProps>(trigger) &&
              trigger.props.nativeButton !== false)
          }
          render={trigger}
        />
      ) : null}
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className="dn-base-ui-drawer-backdrop dn-overlay-motion dn-overlay-motion-drawer-backdrop" />
        <BaseDrawer.Viewport className="dn-base-ui-drawer-viewport">
          <BaseDrawer.Popup
            className="dn-base-ui-drawer-popup dn-overlay-motion dn-overlay-motion-drawer"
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
                    appearance="ghost"
                    emphasis="primary"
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
                className="dn-base-ui-drawer-heading"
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
              <FormActions className="dn-base-ui-drawer-form-actions">
                {actions != null ? (
                  actions.map((action, index) => (
                    <BaseDrawer.Close
                      key={index}
                      render={
                        <Button
                          color={action.color}
                          appearance={
                            action.appearance ??
                            (action.color || action.emphasis
                              ? "filled"
                              : "ghost")
                          }
                          emphasis={action.emphasis ?? "primary"}
                          size={size}
                        />
                      }
                    >
                      {action.label}
                    </BaseDrawer.Close>
                  ))
                ) : (
                  <BaseDrawer.Close
                    render={
                      <Button
                        appearance="ghost"
                        emphasis="primary"
                        size={size}
                      />
                    }
                  >
                    {closeLabel}
                  </BaseDrawer.Close>
                )}
              </FormActions>
            </BaseDrawer.Content>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
};

Drawer.displayName = "Drawer";
