import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type SelectButtonEmphasis = DensityEmphasis;
export type SelectButtonPresentation = Extract<DensityPresentation, "button">;
export type SelectButtonSize = DensitySize;

export type SelectRootProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Root
>;
export type SelectTriggerProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Trigger
> & {
  "density-emphasis"?: SelectButtonEmphasis;
  "density-presentation"?: SelectButtonPresentation;
  "density-size"?: SelectButtonSize;
};
export type SelectItemProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Item
> & {
  "density-emphasis"?: SelectButtonEmphasis;
  "density-presentation"?: SelectButtonPresentation;
  "density-size"?: SelectButtonSize;
};
export type SelectLabelProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Label
>;
export type SelectValueProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Value
>;
export type SelectIconProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Icon
>;
export type SelectPortalProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Portal
>;
export type SelectBackdropProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Backdrop
>;
export type SelectPositionerProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Positioner
>;
export type SelectPopupProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Popup
>;
export type SelectListProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.List
>;
export type SelectItemIndicatorProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.ItemIndicator
>;
export type SelectItemTextProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.ItemText
>;
export type SelectArrowProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Arrow
>;
export type SelectScrollDownArrowProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.ScrollDownArrow
>;
export type SelectScrollUpArrowProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.ScrollUpArrow
>;
export type SelectGroupProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Group
>;
export type SelectGroupLabelProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.GroupLabel
>;
export type SelectSeparatorProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Separator
>;

const SelectRoot = (props: SelectRootProps) => {
  return <BaseSelect.Root {...props} />;
};

const SelectTrigger = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Trigger>,
  SelectTriggerProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BaseSelect.Trigger
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
    />
  );
});

const SelectItem = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Item>,
  SelectItemProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...itemProps
  } = props;

  return (
    <BaseSelect.Item
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...itemProps}
    />
  );
});

const SelectLabel = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Label>,
  SelectLabelProps
>((props, ref) => {
  return <BaseSelect.Label ref={ref} {...props} />;
});

const SelectValue = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Value>,
  SelectValueProps
>((props, ref) => {
  return <BaseSelect.Value ref={ref} {...props} />;
});

const SelectIcon = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Icon>,
  SelectIconProps
>((props, ref) => {
  return <BaseSelect.Icon ref={ref} {...props} />;
});

const SelectPortal = (props: SelectPortalProps) => {
  return <BaseSelect.Portal {...props} />;
};

const SelectBackdrop = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Backdrop>,
  SelectBackdropProps
>((props, ref) => {
  return <BaseSelect.Backdrop ref={ref} {...props} />;
});

const SelectPositioner = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Positioner>,
  SelectPositionerProps
>((props, ref) => {
  return <BaseSelect.Positioner ref={ref} {...props} />;
});

const SelectPopup = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Popup>,
  SelectPopupProps
>((props, ref) => {
  return <BaseSelect.Popup ref={ref} {...props} />;
});

const SelectList = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.List>,
  SelectListProps
>((props, ref) => {
  return <BaseSelect.List ref={ref} {...props} />;
});

const SelectItemIndicator = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.ItemIndicator>,
  SelectItemIndicatorProps
>((props, ref) => {
  return <BaseSelect.ItemIndicator ref={ref} {...props} />;
});

const SelectItemText = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.ItemText>,
  SelectItemTextProps
>((props, ref) => {
  return <BaseSelect.ItemText ref={ref} {...props} />;
});

const SelectArrow = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Arrow>,
  SelectArrowProps
>((props, ref) => {
  return <BaseSelect.Arrow ref={ref} {...props} />;
});

const SelectScrollDownArrow = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.ScrollDownArrow>,
  SelectScrollDownArrowProps
>((props, ref) => {
  return <BaseSelect.ScrollDownArrow ref={ref} {...props} />;
});

const SelectScrollUpArrow = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.ScrollUpArrow>,
  SelectScrollUpArrowProps
>((props, ref) => {
  return <BaseSelect.ScrollUpArrow ref={ref} {...props} />;
});

const SelectGroup = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Group>,
  SelectGroupProps
>((props, ref) => {
  return <BaseSelect.Group ref={ref} {...props} />;
});

const SelectGroupLabel = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.GroupLabel>,
  SelectGroupLabelProps
>((props, ref) => {
  return <BaseSelect.GroupLabel ref={ref} {...props} />;
});

const SelectSeparator = React.forwardRef<
  React.ComponentRef<typeof BaseSelect.Separator>,
  SelectSeparatorProps
>((props, ref) => {
  return <BaseSelect.Separator ref={ref} {...props} />;
});

SelectRoot.displayName = "Select.Root";
SelectTrigger.displayName = "Select.Trigger";
SelectItem.displayName = "Select.Item";
SelectLabel.displayName = "Select.Label";
SelectValue.displayName = "Select.Value";
SelectIcon.displayName = "Select.Icon";
SelectPortal.displayName = "Select.Portal";
SelectBackdrop.displayName = "Select.Backdrop";
SelectPositioner.displayName = "Select.Positioner";
SelectPopup.displayName = "Select.Popup";
SelectList.displayName = "Select.List";
SelectItemIndicator.displayName = "Select.ItemIndicator";
SelectItemText.displayName = "Select.ItemText";
SelectArrow.displayName = "Select.Arrow";
SelectScrollDownArrow.displayName = "Select.ScrollDownArrow";
SelectScrollUpArrow.displayName = "Select.ScrollUpArrow";
SelectGroup.displayName = "Select.Group";
SelectGroupLabel.displayName = "Select.GroupLabel";
SelectSeparator.displayName = "Select.Separator";

export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Item: SelectItem,
  Label: SelectLabel,
  Value: SelectValue,
  Icon: SelectIcon,
  Portal: SelectPortal,
  Backdrop: SelectBackdrop,
  Positioner: SelectPositioner,
  Popup: SelectPopup,
  List: SelectList,
  ItemIndicator: SelectItemIndicator,
  ItemText: SelectItemText,
  Arrow: SelectArrow,
  ScrollDownArrow: SelectScrollDownArrow,
  ScrollUpArrow: SelectScrollUpArrow,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
  Separator: SelectSeparator,
};
