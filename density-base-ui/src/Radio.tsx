import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";
import "./Radio.css";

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
  fieldOrientation?: FieldOrientation;
  indicator?: React.ReactNode;
  renderItem?: (item: RadioItem) => React.ReactNode;
  emphasis?: RadioEmphasis;
  size?: RadioSize;
};

export type RadioProps = RadioGroupProps;

export const RadioGroup = React.forwardRef<
  React.ComponentRef<typeof BaseRadioGroup>,
  RadioGroupProps
>((props, ref) => {
  const {
    items,
    label,
    hint,
    fieldOrientation,
    indicator = "●",
    renderItem,
    emphasis: emphasis = "secondary",
    size: size = "md",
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
        >
          <span aria-hidden className="dn-base-ui-radio-control">
            <BaseRadio.Indicator className="dn-base-ui-radio-indicator">
              {indicator}
            </BaseRadio.Indicator>
          </span>
          {renderItem ? (
            renderItem(item)
          ) : (
            <span data-dn-presentation="label">{item.label}</span>
          )}
        </BaseRadio.Root>
      ))}
    </BaseRadioGroup>
  );

  if (label == null && hint == null) {
    return radioGroup;
  }

  return (
    <Field label={label} hint={hint} orientation={fieldOrientation}>
      {radioGroup}
    </Field>
  );
});

RadioGroup.displayName = "RadioGroup";

export const Radio = React.forwardRef<
  React.ComponentRef<typeof BaseRadioGroup>,
  RadioProps
>((props, ref) => <RadioGroup ref={ref} {...props} />);

Radio.displayName = "Radio";
