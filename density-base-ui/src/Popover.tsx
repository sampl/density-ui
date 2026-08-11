import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import type {
  DensityEmphasis,
  DensityLevel,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import "./Popover.css";

export type PopoverButtonEmphasis = DensityEmphasis;
export type PopoverButtonPresentation = Extract<DensityPresentation, "button">;
export type PopoverButtonSize = DensitySize;
export type PopoverPopupLevel = DensityLevel;
export type PopoverPopupPresentation = Extract<DensityPresentation, "card">;
export type PopoverPadding = DensityPadding;

export type PopoverProps = React.ComponentPropsWithoutRef<
  typeof BasePopover.Root
> & {
  trigger: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  closeLabel?: React.ReactNode;
  "density-emphasis"?: PopoverButtonEmphasis;
  "density-presentation"?: PopoverButtonPresentation;
  "density-size"?: PopoverButtonSize;
  "density-level"?: PopoverPopupLevel;
  "density-popup-presentation"?: PopoverPopupPresentation;
  padding?: PopoverPadding;
};

export const Popover = (props: PopoverProps) => {
  const {
    trigger,
    title,
    description,
    children,
    closeLabel,
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    "density-level": level = "3",
    "density-popup-presentation": popupPresentation = "card",
    padding = "md",
    ...rootProps
  } = props;

  return (
    <BasePopover.Root {...rootProps}>
      <BasePopover.Trigger
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
      >
        {trigger}
      </BasePopover.Trigger>
      <BasePopover.Portal>
        <BasePopover.Positioner className="dn-base-ui-popover-positioner">
          <BasePopover.Popup
            className="dn-base-ui-popover-popup"
            data-dn-level={level}
            data-dn-presentation={popupPresentation}
            data-dn-padding={padding}
          >
            <BasePopover.Arrow className="dn-base-ui-popover-arrow" />
            {title != null ? (
              <BasePopover.Title className="dn-base-ui-popover-title">
                {title}
              </BasePopover.Title>
            ) : null}
            {description != null ? (
              <BasePopover.Description className="dn-base-ui-popover-description">
                {description}
              </BasePopover.Description>
            ) : null}
            {children}
            {closeLabel != null ? (
              <BasePopover.Close
                className="dn-base-ui-popover-close"
                data-dn-emphasis="ghost"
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
