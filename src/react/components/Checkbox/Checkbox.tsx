import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type {
  DensityEmphasis,
  DensityOrientation,
  DensitySize,
} from "../../../core/index";
import { Checkmark } from "./Checkmark";
import { Field, type FieldOrientation } from "../Field/Field";
import "./Checkbox.css";
import "../../shared/choiceText.css";

export type CheckboxEmphasis = DensityEmphasis;
export type CheckboxSize = DensitySize;

export type CheckboxProps = Omit<
  React.ComponentPropsWithoutRef<typeof BaseCheckbox.Root>,
  "children" | "title"
> & {
  title?: React.ReactNode;
  label?: React.ReactNode;
  subtitle?: React.ReactNode;
  textOrientation?: DensityOrientation;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  emphasis?: CheckboxEmphasis;
  size?: CheckboxSize;
};

export const Checkbox = React.forwardRef<
  React.ComponentRef<typeof BaseCheckbox.Root>,
  CheckboxProps
>((props, ref) => {
  const {
    title,
    subtitle,
    textOrientation = "vertical",
    label,
    hint,
    errorMessage,
    fieldOrientation,
    emphasis,
    size,
    className,
    ...rootProps
  } = props;
  const rootClassName = ["dn-base-ui-checkbox", className]
    .filter(Boolean)
    .join(" ");

  const checkbox = (
    <BaseCheckbox.Root
      ref={ref}
      className={rootClassName}
      data-dn-emphasis={emphasis}
      data-dn-size={size}
      data-dn-choice-has-subtitle={subtitle != null ? "" : undefined}
      {...rootProps}
    >
      <span
        aria-hidden
        className="dn-base-ui-checkbox-control"
        data-dn-border="none"
        data-dn-radius="xs"
      >
        <BaseCheckbox.Indicator className="dn-base-ui-checkbox-indicator">
          {rootProps.indeterminate ? (
            <span aria-hidden="true">−</span>
          ) : (
            <Checkmark />
          )}
        </BaseCheckbox.Indicator>
      </span>
      {title != null || subtitle != null ? (
        <span
          className="dn-base-ui-checkbox-label dn-base-ui-choice-text"
          data-dn-title-pair=""
          data-dn-orientation={textOrientation}
        >
          <span data-dn-title-pair-title="">{title}</span>
          {subtitle != null ? (
            <span
              className="dn-base-ui-choice-subtitle"
              data-dn-title-pair-subtitle=""
            >
              {subtitle}
            </span>
          ) : null}
        </span>
      ) : null}
    </BaseCheckbox.Root>
  );

  if (label == null && hint == null && errorMessage == null) {
    return checkbox;
  }

  return (
    <Field
      label={label}
      hint={hint}
      errorMessage={errorMessage}
      orientation={fieldOrientation}
    >
      {checkbox}
    </Field>
  );
});

Checkbox.displayName = "Checkbox";
