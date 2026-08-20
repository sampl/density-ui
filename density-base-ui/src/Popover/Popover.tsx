import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import type {
  DensityEmphasis,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./Popover.css";
import { Heading } from "../Heading/Heading";

export type PopoverButtonEmphasis = DensityEmphasis;
export type PopoverButtonPresentation = Extract<DensityPresentation, "button">;
export type PopoverButtonSize = DensitySize;
export type PopoverPopupPresentation = Extract<DensityPresentation, "overlay">;
export type PopoverPadding = DensityPadding;

export type PopoverProps = React.ComponentPropsWithoutRef<
  typeof BasePopover.Root
> & {
  trigger: React.ReactElement;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
  size?: PopoverButtonSize;
  popupPresentation?: PopoverPopupPresentation;
  padding?: PopoverPadding;
};

export const Popover = (props: PopoverProps) => {
  const {
    trigger,
    title,
    subtitle,
    children,
    closeLabel,
    size,
    popupPresentation: popupPresentation = "overlay",
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BasePopover.Root {...rootProps}>
      <BasePopover.Trigger
        nativeButton={trigger.type === "button"}
        render={trigger}
      />
      <BasePopover.Portal>
        <BasePopover.Positioner className="dn-base-ui-popover-positioner">
          <BasePopover.Popup
            className="dn-base-ui-popover-popup"
            data-dn-presentation={popupPresentation}
            data-dn-padding={padding}
            data-dn-radius="sm"
            data-dn-shadow="md"
          >
            <BasePopover.Arrow className="dn-base-ui-popover-arrow" />
            <Heading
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
                className="dn-base-ui-popover-close"
                data-dn-emphasis="ghost-primary"
                data-dn-presentation="button"
                data-dn-size={size}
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
