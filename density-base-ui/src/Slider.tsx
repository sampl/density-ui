import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { DensitySize } from "density-css/contract";

export type SliderSize = DensitySize;

export type SliderProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Root
> & {
  label?: React.ReactNode;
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
    showValue = false,
    valueLabel,
    renderValue,
    "density-size": size = "md",
    ...rootProps
  } = props;

  return (
    <BaseSlider.Root ref={ref} data-dn-size={size} {...rootProps}>
      {children ?? (
        <>
          {label != null ? <BaseSlider.Label>{label}</BaseSlider.Label> : null}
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
});

Slider.displayName = "Slider";
