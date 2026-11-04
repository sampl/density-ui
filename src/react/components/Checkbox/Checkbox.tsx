import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import {
  CheckboxCardContext,
  choiceCardAttributes,
} from "../../shared/choiceCard";
import { Checkmark } from "./Checkmark";
import { Field, type FieldOrientation } from "../Field/Field";
import "./Checkbox.css";

export type CheckboxEmphasis = DensityEmphasis;
export type CheckboxSize = DensitySize;

export type CheckboxProps = React.ComponentPropsWithoutRef<
  typeof BaseCheckbox.Root
> & {
  label?: React.ReactNode;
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
  const card = React.useContext(CheckboxCardContext);
  const {
    children,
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
      {...(card ? choiceCardAttributes : undefined)}
      {...rootProps}
    >
      <span
        aria-hidden
        className="dn-base-ui-checkbox-control"
        data-dn-border="none"
        data-dn-radius="xs"
      >
        <BaseCheckbox.Indicator className="dn-base-ui-checkbox-indicator">
          <Checkmark />
        </BaseCheckbox.Indicator>
      </span>
      {children ? (
        <span className="dn-base-ui-checkbox-label">{children}</span>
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
