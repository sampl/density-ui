import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";
import { ListItem } from "./ListItem";
import "./Select.css";

export type SelectButtonEmphasis = DensityEmphasis;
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
  id?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  placeholder?: React.ReactNode;
  triggerLabel?: React.ReactNode;
  indicator?: React.ReactNode;
  icon?: React.ReactNode;
  renderItem?: (item: SelectItem) => React.ReactNode;
  emphasis?: SelectButtonEmphasis;
  size?: SelectButtonSize;
};

const defaultSelectIcon = (
  <svg
    aria-hidden="true"
    className="dn-base-ui-select-caret"
    fill="none"
    focusable="false"
    viewBox="0 0 16 16"
  >
    <path
      d="M4 6l4 4 4-4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

export const Select = (props: SelectProps) => {
  const {
    items,
    label,
    hint,
    fieldOrientation,
    placeholder,
    triggerLabel,
    indicator = "✓",
    icon = defaultSelectIcon,
    renderItem,
    size: size = "md",
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    ...rootProps
  } = props;
  delete rootProps.emphasis;

  const trigger = (
    <ListItem
      as={BaseSelect.Trigger}
      id={id}
      aria-describedby={ariaDescribedBy}
      aria-labelledby={ariaLabelledBy}
      title={
        <>
          {triggerLabel}
          <BaseSelect.Value placeholder={placeholder} />
        </>
      }
      childrenEnd={
        <BaseSelect.Icon className="dn-base-ui-select-icon">
          {icon}
        </BaseSelect.Icon>
      }
      size={size}
    />
  );

  return (
    <BaseSelect.Root {...rootProps}>
      {label != null || hint != null ? (
        <Field label={label} hint={hint} orientation={fieldOrientation}>
          {trigger}
        </Field>
      ) : (
        trigger
      )}
      <BaseSelect.Portal>
        <BaseSelect.Positioner className="dn-base-ui-select-positioner">
          <BaseSelect.Popup className="dn-base-ui-select-popup">
            <BaseSelect.List className="dn-base-ui-select-list">
              {items.map((item) => (
                <ListItem
                  as={BaseSelect.Item}
                  key={item.value}
                  title={
                    <BaseSelect.ItemText className="dn-base-ui-select-text">
                      {renderItem ? renderItem(item) : item.label}
                    </BaseSelect.ItemText>
                  }
                  childrenStart={
                    <BaseSelect.ItemIndicator className="dn-base-ui-select-indicator">
                      {indicator}
                    </BaseSelect.ItemIndicator>
                  }
                  value={item.value}
                  disabled={item.disabled}
                  className="dn-base-ui-select-item"
                  size={size}
                />
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
};

Select.displayName = "Select";
