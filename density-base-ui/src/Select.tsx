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

export type SelectItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type SelectProps = React.ComponentPropsWithoutRef<
  typeof BaseSelect.Root
> & {
  items: SelectItem[];
  placeholder?: React.ReactNode;
  triggerLabel?: React.ReactNode;
  indicator?: React.ReactNode;
  icon?: React.ReactNode;
  renderItem?: (item: SelectItem) => React.ReactNode;
  "density-emphasis"?: SelectButtonEmphasis;
  "density-presentation"?: SelectButtonPresentation;
  "density-size"?: SelectButtonSize;
};

export const Select = (props: SelectProps) => {
  const {
    items,
    placeholder,
    triggerLabel,
    indicator = "✓",
    icon = "⌄",
    renderItem,
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...rootProps
  } = props;

  return (
    <BaseSelect.Root {...rootProps}>
      <BaseSelect.Trigger
        data-dn-emphasis={emphasis}
        data-dn-presentation={presentation}
        data-dn-size={size}
      >
        {triggerLabel}
        <BaseSelect.Value placeholder={placeholder} />
        <BaseSelect.Icon>{icon}</BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner>
          <BaseSelect.Popup>
            <BaseSelect.List>
              {items.map((item) => (
                <BaseSelect.Item
                  key={item.value}
                  value={item.value}
                  disabled={item.disabled}
                  data-dn-emphasis="ghost"
                  data-dn-presentation="button"
                  data-dn-size={size}
                >
                  <BaseSelect.ItemIndicator>
                    {indicator}
                  </BaseSelect.ItemIndicator>
                  <BaseSelect.ItemText>
                    {renderItem ? renderItem(item) : item.label}
                  </BaseSelect.ItemText>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
};

Select.displayName = "Select";
