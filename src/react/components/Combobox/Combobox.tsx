import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type {
  DensityAppearance,
  DensityEmphasis,
  DensitySize,
  DensityOrientation,
} from "../../../core/index";
import { Field, type FieldOrientation } from "../Field/Field";
import { ListRow } from "../List/ListRow";
import "./Combobox.css";
import "../../shared/overlayMotion.css";

export type ComboboxInputEmphasis = DensityEmphasis;
export type ComboboxInputSize = DensitySize;

export type ComboboxItem = {
  value: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  disabled?: boolean;
};

type ComboboxInputGroupProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-labelledby"?: string;
  placeholder?: string;
  appearance?: DensityAppearance;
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
    appearance,
    emphasis,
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
        data-dn-appearance={appearance}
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
  appearance?: DensityAppearance;
  emphasis?: ComboboxInputEmphasis;
  size?: ComboboxInputSize;
  textOrientation?: DensityOrientation;
};

const getTitleText = (value: React.ReactNode): string => {
  if (typeof value === "string" || typeof value === "number")
    return String(value);
  if (Array.isArray(value)) return value.map(getTitleText).join(" ");
  if (React.isValidElement<{ children?: React.ReactNode }>(value)) {
    return getTitleText(value.props.children);
  }
  return "";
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
    appearance,
    emphasis,
    size,
    textOrientation = "vertical",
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
      appearance={appearance}
      emphasis={emphasis}
      size={size}
    />
  );

  return (
    <BaseCombobox.Root
      items={items}
      itemToStringLabel={(item) =>
        typeof item === "object" && item !== null && "title" in item
          ? getTitleText(item.title as React.ReactNode)
          : typeof item === "string"
            ? item
            : ""
      }
      {...rootProps}
    >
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
            className="dn-base-ui-combobox-popup dn-overlay-motion dn-overlay-motion-anchored"
            data-dn-radius="sm"
            data-dn-shadow="md"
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
                    <ListRow
                      {...itemProps}
                      as="div"
                      active={state.selected}
                      className="dn-base-ui-combobox-item"
                      title={item.title}
                      subtitle={item.subtitle}
                      textOrientation={textOrientation}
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
