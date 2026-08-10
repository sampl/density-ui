import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { DensitySize } from "density-css/contract";
import { Field, type FieldOrientation } from "./Field";

export type SliderSize = DensitySize;

export type SliderProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Root
> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  showValue?: boolean;
  valueLabel?: React.ReactNode;
  renderValue?: () => React.ReactNode;
  "density-size"?: SliderSize;
};

export const Slider = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Root>,
  SliderProps
>((props, ref) => {
  const {
    children,
    label,
    hint,
    fieldOrientation,
    showValue = false,
    valueLabel,
    renderValue,
    "density-size": size = "md",
    ...rootProps
  } = props;

  const slider = (
    <BaseSlider.Root ref={ref} data-dn-size={size} {...rootProps}>
      {children ?? (
        <>
          {showValue ? (
            <BaseSlider.Value>
              {renderValue
                ? () => renderValue()
                : valueLabel != null
                  ? () => valueLabel
                  : undefined}
            </BaseSlider.Value>
          ) : null}
          <BaseSlider.Control>
            <BaseSlider.Track>
              <BaseSlider.Indicator />
              <BaseSlider.Thumb />
            </BaseSlider.Track>
          </BaseSlider.Control>
        </>
      )}
    </BaseSlider.Root>
  );

  if (label == null && hint == null) {
    return slider;
  }

  return (
    <Field label={label} hint={hint} orientation={fieldOrientation}>
      {slider}
    </Field>
  );
});

Slider.displayName = "Slider";
