import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "../Field/Field";
import { ListItem } from "../ListItem/ListItem";
import "./Combobox.css";

export type ComboboxInputEmphasis = DensityEmphasis;
export type ComboboxInputSize = DensitySize;
export type ComboboxPadding = DensityPadding;

export type ComboboxItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

type ComboboxInputGroupProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-labelledby"?: string;
  placeholder?: string;
  emphasis?: ComboboxInputEmphasis;
  size?: ComboboxInputSize;
};

const ComboboxInputGroup = (props: ComboboxInputGroupProps) => {
  const {
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
    "aria-labelledby": ariaLabelledBy,
    placeholder,
    emphasis: emphasis,
    size: size,
  } = props;

  return (
    <BaseCombobox.InputGroup>
      <BaseCombobox.Input
        className="dn-base-ui-combobox-input"
        id={id}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        aria-labelledby={ariaLabelledBy}
        placeholder={placeholder}
        data-dn-emphasis={emphasis}
        data-dn-typable=""
        data-dn-radius="sm"
        data-dn-size={size}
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
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  placeholder?: string;
  emptyLabel?: React.ReactNode;
  emphasis?: ComboboxInputEmphasis;
  size?: ComboboxInputSize;
  /** Controls the popup surface inset. */
  padding?: ComboboxPadding;
};

export const Combobox = (props: ComboboxProps) => {
  const {
    items,
    label,
    hint,
    errorMessage,
    fieldOrientation,
    placeholder,
    emptyLabel = "No results",
    emphasis,
    size,
    padding = true,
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
      emphasis={emphasis}
      size={size}
    />
  );

  return (
    <BaseCombobox.Root items={items} {...rootProps}>
      {label != null || hint != null || errorMessage != null ? (
        <Field
          label={label}
          hint={hint}
          errorMessage={errorMessage}
          orientation={fieldOrientation}
        >
          {inputGroup}
        </Field>
      ) : (
        inputGroup
      )}
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner>
          <BaseCombobox.Popup
            className="dn-base-ui-combobox-popup"
            data-dn-radius="sm"
            data-dn-shadow="md"
            data-dn-padding={padding ? undefined : "false"}
            data-dn-size={size}
          >
            <BaseCombobox.Empty className="dn-base-ui-combobox-empty">
              <div className="dn-base-ui-combobox-empty-message">
                {emptyLabel}
              </div>
            </BaseCombobox.Empty>
            <BaseCombobox.List className="dn-base-ui-combobox-list">
              {(item: ComboboxItem) => (
                <BaseCombobox.Item
                  key={item.value}
                  value={item}
                  disabled={item.disabled}
                  render={(itemProps, state) => (
                    <ListItem
                      {...itemProps}
                      as="div"
                      active={state.selected}
                      className="dn-base-ui-combobox-item"
                      title={item.label}
                      size={size}
                    />
                  )}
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
