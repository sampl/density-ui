import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import type {
  DensityEmphasis,
  DensityRadius,
  DensitySize,
} from "../../../core/index";
import { Field, type FieldOrientation } from "../Field/Field";
import type { TrackThickness } from "../../shared/trackThickness";
import "../../shared/trackThickness.css";
import "./Slider.css";

export type SliderSize = DensitySize;
export type SliderRadius = DensityRadius;
export type SliderEmphasis = DensityEmphasis;

export type SliderProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Root
> & {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  errorMessage?: React.ReactNode;
  fieldOrientation?: FieldOrientation;
  showFill?: boolean;
  showValue?: boolean;
  valueLabel?: React.ReactNode;
  size?: SliderSize;
  thickness?: TrackThickness;
  radius?: SliderRadius;
  emphasis?: SliderEmphasis;
};

export const Slider = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Root>,
  SliderProps
>((props, ref) => {
  const {
    children,
    label,
    hint,
    errorMessage,
    fieldOrientation,
    showFill = true,
    showValue = false,
    valueLabel,
    size,
    thickness = "sm",
    radius = "md",
    emphasis,
    className,
    ...rootProps
  } = props;
  const rootClassName = ["dn-base-ui-slider", className]
    .filter(Boolean)
    .join(" ");

  const slider = (
    <BaseSlider.Root
      ref={ref}
      className={rootClassName}
      data-dn-size={size}
      data-dn-thickness={thickness}
      data-dn-emphasis={emphasis}
      {...rootProps}
    >
      {children ?? (
        <>
          {showValue ? (
            <BaseSlider.Value className="dn-base-ui-slider-value">
              {valueLabel != null ? () => valueLabel : undefined}
            </BaseSlider.Value>
          ) : null}
          <BaseSlider.Control className="dn-base-ui-slider-control">
            <BaseSlider.Track
              className="dn-base-ui-slider-track"
              data-dn-radius={radius}
              style={
                {
                  "--dn-slider-radius":
                    radius === "none" ? "0px" : `var(--dn-radius-${radius})`,
                } as React.CSSProperties
              }
            >
              {showFill ? (
                <BaseSlider.Indicator className="dn-base-ui-slider-indicator" />
              ) : null}
              <BaseSlider.Thumb
                className="dn-base-ui-slider-thumb"
                data-dn-radius={radius}
                data-dn-shadow="2xs"
              />
            </BaseSlider.Track>
          </BaseSlider.Control>
        </>
      )}
    </BaseSlider.Root>
  );

  if (label == null && hint == null && errorMessage == null) {
    return slider;
  }

  return (
    <Field
      label={label}
      hint={hint}
      errorMessage={errorMessage}
      orientation={fieldOrientation}
    >
      {slider}
    </Field>
  );
});

Slider.displayName = "Slider";
