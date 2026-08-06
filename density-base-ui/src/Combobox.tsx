import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";

export type ComboboxButtonEmphasis = DensityEmphasis;
export type ComboboxButtonPresentation = Extract<DensityPresentation, "button">;
export type ComboboxButtonSize = DensitySize;
export type ComboboxInputEmphasis = DensityEmphasis;
export type ComboboxInputPresentation = Extract<DensityPresentation, "input">;
export type ComboboxInputSize = DensitySize;

export type ComboboxRootProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Root
>;
export type ComboboxInputProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Input
> & {
  "density-emphasis"?: ComboboxInputEmphasis;
  "density-presentation"?: ComboboxInputPresentation;
  "density-size"?: ComboboxInputSize;
};
export type ComboboxTriggerProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Trigger
> & {
  "density-emphasis"?: ComboboxButtonEmphasis;
  "density-presentation"?: ComboboxButtonPresentation;
  "density-size"?: ComboboxButtonSize;
};
export type ComboboxClearProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Clear
> & {
  "density-emphasis"?: ComboboxButtonEmphasis;
  "density-presentation"?: ComboboxButtonPresentation;
  "density-size"?: ComboboxButtonSize;
};
export type ComboboxChipProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Chip
> & {
  "density-emphasis"?: ComboboxButtonEmphasis;
  "density-presentation"?: ComboboxButtonPresentation;
  "density-size"?: ComboboxButtonSize;
};
export type ComboboxChipRemoveProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.ChipRemove
> & {
  "density-emphasis"?: ComboboxButtonEmphasis;
  "density-presentation"?: ComboboxButtonPresentation;
  "density-size"?: ComboboxButtonSize;
};
export type ComboboxItemProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Item
> & {
  "density-emphasis"?: ComboboxButtonEmphasis;
  "density-presentation"?: ComboboxButtonPresentation;
  "density-size"?: ComboboxButtonSize;
};
export type ComboboxLabelProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Label
>;
export type ComboboxValueProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Value
>;
export type ComboboxInputGroupProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.InputGroup
>;
export type ComboboxListProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.List
>;
export type ComboboxStatusProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Status
>;
export type ComboboxPortalProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Portal
>;
export type ComboboxBackdropProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Backdrop
>;
export type ComboboxPositionerProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Positioner
>;
export type ComboboxPopupProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Popup
>;
export type ComboboxArrowProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Arrow
>;
export type ComboboxIconProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Icon
>;
export type ComboboxGroupProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Group
>;
export type ComboboxGroupLabelProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.GroupLabel
>;
export type ComboboxItemIndicatorProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.ItemIndicator
>;
export type ComboboxChipsProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Chips
>;
export type ComboboxRowProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Row
>;
export type ComboboxCollectionProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Collection
>;
export type ComboboxEmptyProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Empty
>;
export type ComboboxSeparatorProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Separator
>;

const ComboboxRoot = (props: ComboboxRootProps) => {
  return <BaseCombobox.Root {...props} />;
};

const ComboboxInput = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Input>,
  ComboboxInputProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "primary",
    "density-presentation": presentation = "input",
    "density-size": size = "md",
    ...inputProps
  } = props;

  return (
    <BaseCombobox.Input
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...inputProps}
    />
  );
});

const ComboboxTrigger = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Trigger>,
  ComboboxTriggerProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...triggerProps
  } = props;

  return (
    <BaseCombobox.Trigger
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...triggerProps}
    />
  );
});

const ComboboxClear = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Clear>,
  ComboboxClearProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...clearProps
  } = props;

  return (
    <BaseCombobox.Clear
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...clearProps}
    />
  );
});

const ComboboxChip = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Chip>,
  ComboboxChipProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...chipProps
  } = props;

  return (
    <BaseCombobox.Chip
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...chipProps}
    />
  );
});

const ComboboxChipRemove = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.ChipRemove>,
  ComboboxChipRemoveProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...chipRemoveProps
  } = props;

  return (
    <BaseCombobox.ChipRemove
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...chipRemoveProps}
    />
  );
});

const ComboboxItem = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Item>,
  ComboboxItemProps
>((props, ref) => {
  const {
    "density-emphasis": emphasis = "ghost",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...itemProps
  } = props;

  return (
    <BaseCombobox.Item
      ref={ref}
      data-dn-emphasis={emphasis}
      data-dn-presentation={presentation}
      data-dn-size={size}
      {...itemProps}
    />
  );
});

const ComboboxLabel = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Label>,
  ComboboxLabelProps
>((props, ref) => {
  return <BaseCombobox.Label ref={ref} {...props} />;
});

const ComboboxValue = (props: ComboboxValueProps) => {
  return <BaseCombobox.Value {...props} />;
};

const ComboboxInputGroup = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.InputGroup>,
  ComboboxInputGroupProps
>((props, ref) => {
  return <BaseCombobox.InputGroup ref={ref} {...props} />;
});

const ComboboxList = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.List>,
  ComboboxListProps
>((props, ref) => {
  return <BaseCombobox.List ref={ref} {...props} />;
});

const ComboboxStatus = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Status>,
  ComboboxStatusProps
>((props, ref) => {
  return <BaseCombobox.Status ref={ref} {...props} />;
});

const ComboboxPortal = (props: ComboboxPortalProps) => {
  return <BaseCombobox.Portal {...props} />;
};

const ComboboxBackdrop = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Backdrop>,
  ComboboxBackdropProps
>((props, ref) => {
  return <BaseCombobox.Backdrop ref={ref} {...props} />;
});

const ComboboxPositioner = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Positioner>,
  ComboboxPositionerProps
>((props, ref) => {
  return <BaseCombobox.Positioner ref={ref} {...props} />;
});

const ComboboxPopup = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Popup>,
  ComboboxPopupProps
>((props, ref) => {
  return <BaseCombobox.Popup ref={ref} {...props} />;
});

const ComboboxArrow = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Arrow>,
  ComboboxArrowProps
>((props, ref) => {
  return <BaseCombobox.Arrow ref={ref} {...props} />;
});

const ComboboxIcon = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Icon>,
  ComboboxIconProps
>((props, ref) => {
  return <BaseCombobox.Icon ref={ref} {...props} />;
});

const ComboboxGroup = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Group>,
  ComboboxGroupProps
>((props, ref) => {
  return <BaseCombobox.Group ref={ref} {...props} />;
});

const ComboboxGroupLabel = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.GroupLabel>,
  ComboboxGroupLabelProps
>((props, ref) => {
  return <BaseCombobox.GroupLabel ref={ref} {...props} />;
});

const ComboboxItemIndicator = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.ItemIndicator>,
  ComboboxItemIndicatorProps
>((props, ref) => {
  return <BaseCombobox.ItemIndicator ref={ref} {...props} />;
});

const ComboboxChips = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Chips>,
  ComboboxChipsProps
>((props, ref) => {
  return <BaseCombobox.Chips ref={ref} {...props} />;
});

const ComboboxRow = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Row>,
  ComboboxRowProps
>((props, ref) => {
  return <BaseCombobox.Row ref={ref} {...props} />;
});

const ComboboxCollection = (props: ComboboxCollectionProps) => {
  return <BaseCombobox.Collection {...props} />;
};

const ComboboxEmpty = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Empty>,
  ComboboxEmptyProps
>((props, ref) => {
  return <BaseCombobox.Empty ref={ref} {...props} />;
});

const ComboboxSeparator = React.forwardRef<
  React.ComponentRef<typeof BaseCombobox.Separator>,
  ComboboxSeparatorProps
>((props, ref) => {
  return <BaseCombobox.Separator ref={ref} {...props} />;
});

ComboboxRoot.displayName = "Combobox.Root";
ComboboxInput.displayName = "Combobox.Input";
ComboboxTrigger.displayName = "Combobox.Trigger";
ComboboxClear.displayName = "Combobox.Clear";
ComboboxChip.displayName = "Combobox.Chip";
ComboboxChipRemove.displayName = "Combobox.ChipRemove";
ComboboxItem.displayName = "Combobox.Item";
ComboboxLabel.displayName = "Combobox.Label";
ComboboxValue.displayName = "Combobox.Value";
ComboboxInputGroup.displayName = "Combobox.InputGroup";
ComboboxList.displayName = "Combobox.List";
ComboboxStatus.displayName = "Combobox.Status";
ComboboxPortal.displayName = "Combobox.Portal";
ComboboxBackdrop.displayName = "Combobox.Backdrop";
ComboboxPositioner.displayName = "Combobox.Positioner";
ComboboxPopup.displayName = "Combobox.Popup";
ComboboxArrow.displayName = "Combobox.Arrow";
ComboboxIcon.displayName = "Combobox.Icon";
ComboboxGroup.displayName = "Combobox.Group";
ComboboxGroupLabel.displayName = "Combobox.GroupLabel";
ComboboxItemIndicator.displayName = "Combobox.ItemIndicator";
ComboboxChips.displayName = "Combobox.Chips";
ComboboxRow.displayName = "Combobox.Row";
ComboboxCollection.displayName = "Combobox.Collection";
ComboboxEmpty.displayName = "Combobox.Empty";
ComboboxSeparator.displayName = "Combobox.Separator";

export const Combobox = {
  Root: ComboboxRoot,
  Input: ComboboxInput,
  Trigger: ComboboxTrigger,
  Clear: ComboboxClear,
  Chip: ComboboxChip,
  ChipRemove: ComboboxChipRemove,
  Item: ComboboxItem,
  Label: ComboboxLabel,
  Value: ComboboxValue,
  InputGroup: ComboboxInputGroup,
  List: ComboboxList,
  Status: ComboboxStatus,
  Portal: ComboboxPortal,
  Backdrop: ComboboxBackdrop,
  Positioner: ComboboxPositioner,
  Popup: ComboboxPopup,
  Arrow: ComboboxArrow,
  Icon: ComboboxIcon,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  ItemIndicator: ComboboxItemIndicator,
  Chips: ComboboxChips,
  Row: ComboboxRow,
  Collection: ComboboxCollection,
  Empty: ComboboxEmpty,
  Separator: ComboboxSeparator,
  useFilter: BaseCombobox.useFilter,
  useFilteredItems: BaseCombobox.useFilteredItems,
};
