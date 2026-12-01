import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import type {
  DensityDepth,
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "../../../core/index";
import "./Popover.css";
import "../../shared/overlayMotion.css";
import { Button, type ButtonProps } from "../Button/Button";
import { Close } from "../Close/Close";
import { Heading } from "../Heading/Heading";

export type PopoverButtonEmphasis = DensityEmphasis;
export type PopoverButtonSize = DensitySize;
export type PopoverPadding = DensityPadding;

export type PopoverProps = React.ComponentPropsWithoutRef<
  typeof BasePopover.Root
> & {
  trigger: React.ReactElement;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
  dismissable?: boolean;
  size?: PopoverButtonSize;
  padding?: PopoverPadding;
  depth?: DensityDepth;
};

export const Popover = (props: PopoverProps) => <PopoverOverlay {...props} />;

export const PopoverOverlay = (
  props: PopoverProps & { openOnHover?: boolean; popupLabel?: string },
) => {
  const {
    trigger,
    openOnHover,
    popupLabel,
    title,
    subtitle,
    children,
    closeLabel,
    dismissable = false,
    size,
    padding = "md",
    depth,
    ...rootProps
  } = props;

  return (
    <BasePopover.Root {...rootProps}>
      <BasePopover.Trigger
        nativeButton={
          trigger.type === "button" ||
          (trigger.type === Button &&
            React.isValidElement<ButtonProps>(trigger) &&
            trigger.props.nativeButton !== false)
        }
        openOnHover={openOnHover}
        render={trigger}
      />
      <BasePopover.Portal>
        <BasePopover.Positioner className="dn-base-ui-popover-positioner">
          <BasePopover.Popup
            aria-label={popupLabel}
            className="dn-base-ui-popover-popup dn-overlay-motion dn-overlay-motion-anchored"
            data-dn-depth={depth}
            data-dn-padding={padding}
            data-dn-size={size}
            data-dn-radius="sm"
            data-dn-shadow="md"
          >
            <BasePopover.Arrow className="dn-base-ui-popover-arrow" />
            {dismissable ? (
              <BasePopover.Close
                render={
                  <Close
                    className="dn-base-ui-popover-dismiss"
                    appearance="ghost"
                    emphasis="primary"
                    size={size}
                  />
                }
              />
            ) : null}
            <Heading
              className="dn-base-ui-popover-heading"
              title={
                title != null ? (
                  <BasePopover.Title>{title}</BasePopover.Title>
                ) : null
              }
              subtitle={
                subtitle != null ? (
                  <BasePopover.Description>{subtitle}</BasePopover.Description>
                ) : null
              }

              size={size}
            />
            {children}
            {closeLabel != null ? (
              <BasePopover.Close
                render={
                  <Button
                    className="dn-base-ui-popover-close"
                    appearance="ghost"
                    emphasis="primary"
                    size={size}
                  />
                }
              >
                {closeLabel}
              </BasePopover.Close>
            ) : null}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
};

Popover.displayName = "Popover";
