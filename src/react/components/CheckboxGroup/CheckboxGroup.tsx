import * as React from "react";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import type { DensityOrientation, DensitySize } from "../../../core/index";
import { Checkbox } from "../Checkbox/Checkbox";
import type { CheckboxProps } from "../Checkbox/Checkbox";
import { Field, type FieldOrientation } from "../Field/Field";
import "./CheckboxGroup.css";

export type CheckboxGroupItem = {
  value: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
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
  textOrientation?: DensityOrientation;
  checkboxProps?: Omit<
    CheckboxProps,
    | "value"
    | "title"
    | "subtitle"
    | "children"
    | "label"
    | "hint"
    | "errorMessage"
    | "fieldOrientation"
    | "textOrientation"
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
    textOrientation = "vertical",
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
      {children ??
        items?.map((item) => (
          <Checkbox
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            {...checkboxProps}
            title={item.title}
            subtitle={item.subtitle}
            textOrientation={textOrientation}
            size={checkboxProps?.["size"] ?? size}
          />
        ))}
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
