import * as React from "react";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import type { DensitySize } from "../../../core/index";
import { CheckboxCardContext } from "../../shared/choiceCard";
import { Checkbox } from "../Checkbox/Checkbox";
import type { CheckboxProps } from "../Checkbox/Checkbox";
import { Field, type FieldOrientation } from "../Field/Field";
import "./CheckboxGroup.css";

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
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  items?: CheckboxGroupItem[];
  size?: DensitySize;
  card?: boolean;
  checkboxProps?: Omit<
    CheckboxProps,
    | "value"
    | "children"
    | "label"
    | "hint"
    | "errorMessage"
    | "fieldOrientation"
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
    errorMessage,
    fieldOrientation,
    items,
    checkboxProps,
    size,
    card = false,
    className,
    ...groupProps
  } = props;
  const groupClassName = ["dn-base-ui-choice-group", className]
    .filter(Boolean)
    .join(" ");

  const checkboxGroup = (
    <BaseCheckboxGroup
      ref={ref}
      className={groupClassName}
      data-dn-size={size}
      {...groupProps}
    >
      <CheckboxCardContext.Provider value={card}>
        {children ??
          items?.map((item) => (
            <Checkbox
              key={item.value}
              value={item.value}
              disabled={item.disabled}
              {...checkboxProps}
              size={checkboxProps?.["size"] ?? size}
            >
              {item.label}
            </Checkbox>
          ))}
      </CheckboxCardContext.Provider>
    </BaseCheckboxGroup>
  );

  if (label == null && hint == null && errorMessage == null) {
    return checkboxGroup;
  }

  return (
    <Field
      label={label}
      hint={hint}
      errorMessage={errorMessage}
      orientation={fieldOrientation}
    >
      {checkboxGroup}
    </Field>
  );
});

CheckboxGroup.displayName = "CheckboxGroup";
