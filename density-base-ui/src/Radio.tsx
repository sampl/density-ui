import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import type {
  DensityEmphasis,
  DensityPresentation,
  DensitySize,
} from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";

export type RadioEmphasis = DensityEmphasis;
export type RadioPresentation = Extract<DensityPresentation, "button">;
export type RadioSize = DensitySize;

export type RadioItem = {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
};

export type RadioProps = React.ComponentPropsWithoutRef<
  typeof BaseRadioGroup
> & {
  items: RadioItem[];
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  indicator?: React.ReactNode;
  renderItem?: (item: RadioItem) => React.ReactNode;
  "density-emphasis"?: RadioEmphasis;
  "density-presentation"?: RadioPresentation;
  "density-size"?: RadioSize;
};

export const Radio = React.forwardRef<
  React.ComponentRef<typeof BaseRadioGroup>,
  RadioProps
>((props, ref) => {
  const {
    items,
    label,
    hint,
    fieldOrientation,
    indicator = "●",
    renderItem,
    "density-emphasis": emphasis = "secondary",
    "density-presentation": presentation = "button",
    "density-size": size = "md",
    ...groupProps
  } = props;

  const radioGroup = (
    <BaseRadioGroup ref={ref} {...groupProps}>
      {items.map((item) => (
        <BaseRadio.Root
          key={item.value}
          value={item.value}
          disabled={item.disabled}
          data-dn-emphasis={emphasis}
          data-dn-presentation={presentation}
          data-dn-size={size}
        >
          <BaseRadio.Indicator>{indicator}</BaseRadio.Indicator>
          {renderItem ? renderItem(item) : item.label}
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

Radio.displayName = "Radio";
