import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import type {
  DensityEmphasis,
  DensitySize,
} from "density-css/contract";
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
  "density-emphasis"?: SelectButtonEmphasis;
  "density-size"?: SelectButtonSize;
};

export const Select = (props: SelectProps) => {
  const {
    items,
    label,
    hint,
    fieldOrientation,
    placeholder,
    triggerLabel,
    indicator = "✓",
    icon = "⌄",
    renderItem,
    "density-emphasis": emphasis = "secondary",
    "density-size": size = "md",
    id,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    ...rootProps
  } = props;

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
      childrenEnd={<BaseSelect.Icon>{icon}</BaseSelect.Icon>}
      density-emphasis={emphasis}
      density-size={size}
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
                  density-emphasis="ghost"
                  density-size={size}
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
