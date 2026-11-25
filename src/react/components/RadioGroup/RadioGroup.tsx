import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type {
  DensityEmphasis,
  DensityOrientation,
  DensitySize,
} from "../../../core/index";
import { Field, type FieldOrientation } from "../Field/Field";
import "./RadioGroup.css";
import "../../shared/choiceText.css";
import "../CheckboxGroup/CheckboxGroup.css";

export type RadioEmphasis = DensityEmphasis;
export type RadioSize = DensitySize;

export type RadioItem = {
  value: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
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
  textOrientation?: DensityOrientation;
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
    textOrientation = "vertical",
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
          data-dn-choice-has-subtitle={item.subtitle != null ? "" : undefined}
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
          <span
            className="dn-base-ui-radio-label dn-base-ui-choice-text"
            data-dn-title-pair=""
            data-dn-orientation={textOrientation}
          >
            <span data-dn-title-pair-title="">{item.title}</span>
            {item.subtitle != null ? (
              <span
                className="dn-base-ui-choice-subtitle"
                data-dn-title-pair-subtitle=""
              >
                {item.subtitle}
              </span>
            ) : null}
          </span>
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
