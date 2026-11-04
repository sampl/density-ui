import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import { choiceCardAttributes } from "../../shared/choiceCard";
import { Field, type FieldOrientation } from "../Field/Field";
import "./RadioGroup.css";

export type RadioEmphasis = DensityEmphasis;
export type RadioSize = DensitySize;

export type RadioItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type RadioGroupProps = React.ComponentPropsWithoutRef<
  typeof BaseRadioGroup
> & {
  items: RadioItem[];
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  emphasis?: RadioEmphasis;
  size?: RadioSize;
  card?: boolean;
};

export const RadioGroup = React.forwardRef<
  React.ComponentRef<typeof BaseRadioGroup>,
  RadioGroupProps
>((props, ref) => {
  const {
    items,
    label,
    hint,
    errorMessage,
    fieldOrientation,
    emphasis,
    size,
    card,
    className,
    ...groupProps
  } = props;
  const groupClassName = ["dn-base-ui-choice-group", className]
    .filter(Boolean)
    .join(" ");

  const radioGroup = (
    <BaseRadioGroup
      ref={ref}
      className={groupClassName}
      data-dn-size={size}
      {...groupProps}
    >
      {items.map((item) => (
        <BaseRadio.Root
          key={item.value}
          className="dn-base-ui-radio"
          value={item.value}
          disabled={item.disabled}
          data-dn-emphasis={emphasis}
          data-dn-size={size}
          {...(card ? choiceCardAttributes : undefined)}
        >
          <span
            aria-hidden
            className="dn-base-ui-radio-control"
            data-dn-border="none"
            data-dn-radius="full"
          >
            <BaseRadio.Indicator
              className="dn-base-ui-radio-indicator"
              data-dn-radius="full"
            />
          </span>
          <span className="dn-base-ui-radio-label">{item.label}</span>
        </BaseRadio.Root>
      ))}
    </BaseRadioGroup>
  );

  if (label == null && hint == null && errorMessage == null) {
    return radioGroup;
  }

  return (
    <Field
      label={label}
      hint={hint}
      errorMessage={errorMessage}
      orientation={fieldOrientation}
    >
      {radioGroup}
    </Field>
  );
});

RadioGroup.displayName = "RadioGroup";
