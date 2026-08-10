import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type {
  DensityEmphasis,
  DensitySize,
} from "density-css/contract";
import { Item } from "./Item";

export type ComboboxButtonEmphasis = DensityEmphasis;
export type ComboboxButtonSize = DensitySize;
export type ComboboxInputEmphasis = DensityEmphasis;
export type ComboboxInputSize = DensitySize;

export type ComboboxItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type ComboboxProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Root
> & {
  items: ComboboxItem[];
  label?: React.ReactNode;
  placeholder?: string;
  emptyLabel?: React.ReactNode;
  trigger?: React.ReactNode;
  indicator?: React.ReactNode;
  renderItem?: (item: ComboboxItem) => React.ReactNode;
  "density-emphasis"?: ComboboxInputEmphasis;
  "density-size"?: ComboboxInputSize;
};

export const Combobox = (props: ComboboxProps) => {
  const {
    items,
    label,
    placeholder,
    emptyLabel = "No results",
    trigger = "⌄",
    indicator = "✓",
    renderItem,
    "density-emphasis": emphasis = "primary",
    "density-size": size = "md",
    ...rootProps
  } = props;

  return (
    <BaseCombobox.Root items={items} {...rootProps}>
      {label != null ? <BaseCombobox.Label>{label}</BaseCombobox.Label> : null}
      <BaseCombobox.InputGroup>
        <BaseCombobox.Input
          placeholder={placeholder}
          data-dn-emphasis={emphasis}
          data-dn-presentation="input"
          data-dn-size={size}
        />
        <Item
          as={BaseCombobox.Trigger}
          title={trigger}
          density-emphasis="secondary"
          density-size={size}
        />
      </BaseCombobox.InputGroup>
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner>
          <BaseCombobox.Popup>
            <BaseCombobox.Empty>{emptyLabel}</BaseCombobox.Empty>
            <BaseCombobox.List>
              {(item: ComboboxItem) => (
                <Item
                  as={BaseCombobox.Item}
                  key={item.value}
                  title={renderItem ? renderItem(item) : item.label}
                  childrenStart={
                    <BaseCombobox.ItemIndicator>
                      {indicator}
                    </BaseCombobox.ItemIndicator>
                  }
                  value={item}
                  disabled={item.disabled}
                  density-emphasis="ghost"
                  density-size={size}
                />
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
};

Combobox.displayName = "Combobox";
