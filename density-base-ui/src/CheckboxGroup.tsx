import * as React from "react";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { Checkbox } from "./Checkbox";
import type { CheckboxProps } from "./Checkbox";
import { Field, type FieldOrientation } from "./Field";

export type CheckboxGroupItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type CheckboxGroupProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckboxGroup
> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  items?: CheckboxGroupItem[];
  renderItem?: (item: CheckboxGroupItem) => React.ReactNode;
  checkboxProps?: Omit<
    CheckboxProps,
    "value" | "children" | "label" | "hint" | "fieldOrientation"
  >;
};

export const CheckboxGroup = React.forwardRef<
  React.ComponentRef<typeof BaseCheckboxGroup>,
  CheckboxGroupProps
>((props, ref) => {
  const {
    children,
    label,
    hint,
    fieldOrientation,
    items,
    renderItem,
    checkboxProps,
    ...groupProps
  } = props;

  const checkboxGroup = (
    <BaseCheckboxGroup ref={ref} {...groupProps}>
      {children ??
        items?.map((item) => (
          <Checkbox
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            {...checkboxProps}
          >
            {renderItem ? renderItem(item) : item.label}
          </Checkbox>
        ))}
    </BaseCheckboxGroup>
  );

  if (label == null && hint == null) {
    return checkboxGroup;
  }

  return (
    <Field label={label} hint={hint} orientation={fieldOrientation}>
      {checkboxGroup}
    </Field>
  );
});

CheckboxGroup.displayName = "CheckboxGroup";
