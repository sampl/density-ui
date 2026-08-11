import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type {
  DensityEmphasis,
  DensityPadding,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";
import { ListItem } from "./ListItem";
import "./Combobox.css";

export type ComboboxButtonEmphasis = DensityEmphasis;
export type ComboboxButtonSize = DensitySize;
export type ComboboxInputEmphasis = DensityEmphasis;
export type ComboboxInputSize = DensitySize;
export type ComboboxPopupPresentation = Extract<
  DensityPresentation,
  "overlay"
>;
export type ComboboxPadding = DensityPadding;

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
  emphasis: ComboboxInputEmphasis;
  size: ComboboxInputSize;
};

const ComboboxInputGroup = (props: ComboboxInputGroupProps) => {
  const {
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    placeholder,
    trigger,
    emphasis: emphasis,
    size: size,
  } = props;

  return (
    <BaseCombobox.InputGroup className="dn-base-ui-combobox-input-group">
      <BaseCombobox.Input
        className="dn-base-ui-combobox-input"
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
        className="dn-base-ui-combobox-trigger"
        title={trigger}
        size={size}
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
  emphasis?: ComboboxInputEmphasis;
  size?: ComboboxInputSize;
  popupPresentation?: ComboboxPopupPresentation;
  padding?: ComboboxPadding;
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
    emphasis: emphasis = "primary",
    size: size = "md",
    popupPresentation: popupPresentation = "overlay",
    padding = "sm",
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
      emphasis={emphasis}
      size={size}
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
          <BaseCombobox.Popup
            className="dn-base-ui-combobox-popup"
            data-dn-presentation={popupPresentation}
            data-dn-padding={padding}
          >
            <BaseCombobox.Empty className="dn-base-ui-combobox-empty">
              {emptyLabel}
            </BaseCombobox.Empty>
            <BaseCombobox.List className="dn-base-ui-combobox-list">
              {(item: ComboboxItem) => (
                <ListItem
                  as={BaseCombobox.Item}
                  key={item.value}
                  className="dn-base-ui-combobox-item"
                  title={renderItem ? renderItem(item) : item.label}
                  childrenStart={
                    <BaseCombobox.ItemIndicator className="dn-base-ui-combobox-item-indicator">
                      {indicator}
                    </BaseCombobox.ItemIndicator>
                  }
                  value={item}
                  disabled={item.disabled}
                  size={size}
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
