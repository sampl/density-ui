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
  "density-presentation"?: ComboboxInputPresentation;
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
    "density-presentation": presentation = "input",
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
          data-dn-presentation={presentation}
          data-dn-size={size}
        />
        <BaseCombobox.Trigger
          data-dn-emphasis="secondary"
          data-dn-presentation="button"
          data-dn-size={size}
        >
          {trigger}
        </BaseCombobox.Trigger>
      </BaseCombobox.InputGroup>
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner>
          <BaseCombobox.Popup>
            <BaseCombobox.Empty>{emptyLabel}</BaseCombobox.Empty>
            <BaseCombobox.List>
              {(item: ComboboxItem) => (
                <BaseCombobox.Item
                  key={item.value}
                  value={item}
                  disabled={item.disabled}
                  data-dn-emphasis="ghost"
                  data-dn-presentation="button"
                  data-dn-size={size}
                >
                  <BaseCombobox.ItemIndicator>
                    {indicator}
                  </BaseCombobox.ItemIndicator>
                  {renderItem ? renderItem(item) : item.label}
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
};

Combobox.displayName = "Combobox";
