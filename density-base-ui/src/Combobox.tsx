import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type {
  DensityEmphasis,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";
import { ListItem } from "./ListItem";

export type ComboboxButtonEmphasis = DensityEmphasis;
export type ComboboxButtonSize = DensitySize;
export type ComboboxInputEmphasis = DensityEmphasis;
export type ComboboxInputSize = DensitySize;

export type ComboboxItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

type ComboboxInputGroupProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  placeholder?: string;
  trigger: React.ReactNode;
  "density-emphasis": ComboboxInputEmphasis;
  "density-size": ComboboxInputSize;
};

const ComboboxInputGroup = (props: ComboboxInputGroupProps) => {
  const {
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    placeholder,
    trigger,
    "density-emphasis": emphasis,
    "density-size": size,
  } = props;

  return (
    <BaseCombobox.InputGroup>
      <BaseCombobox.Input
        id={id}
        aria-describedby={ariaDescribedBy}
        aria-labelledby={ariaLabelledBy}
        placeholder={placeholder}
        data-dn-emphasis={emphasis}
        data-dn-presentation="input"
        data-dn-size={size}
      />
      <ListItem
        as={BaseCombobox.Trigger}
        title={trigger}
        density-emphasis="secondary"
        density-size={size}
      />
    </BaseCombobox.InputGroup>
  );
};

export type ComboboxProps = React.ComponentPropsWithoutRef<
  typeof BaseCombobox.Root
> & {
  items: ComboboxItem[];
  id?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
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
    hint,
    fieldOrientation,
    placeholder,
    emptyLabel = "No results",
    trigger = "⌄",
    indicator = "✓",
    renderItem,
    "density-emphasis": emphasis = "primary",
    "density-size": size = "md",
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    ...rootProps
  } = props;

  const inputGroup = (
    <ComboboxInputGroup
      id={id}
      aria-describedby={ariaDescribedBy}
      aria-labelledby={ariaLabelledBy}
      placeholder={placeholder}
      trigger={trigger}
      density-emphasis={emphasis}
      density-size={size}
    />
  );

  return (
    <BaseCombobox.Root items={items} {...rootProps}>
      {label != null || hint != null ? (
        <Field label={label} hint={hint} orientation={fieldOrientation}>
          {inputGroup}
        </Field>
      ) : (
        inputGroup
      )}
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner>
          <BaseCombobox.Popup>
            <BaseCombobox.Empty>{emptyLabel}</BaseCombobox.Empty>
            <BaseCombobox.List>
              {(item: ComboboxItem) => (
                <ListItem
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
