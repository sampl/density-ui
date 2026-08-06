import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import type { DensitySize } from "density-css/contract";

export type SliderRootSize = DensitySize;
export type SliderRootProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Root
> & {
  "density-size"?: SliderRootSize;
};
export type SliderLabelProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Label
>;
export type SliderValueProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Value
>;
export type SliderControlProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Control
>;
export type SliderTrackProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Track
>;
export type SliderThumbProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Thumb
>;
export type SliderIndicatorProps = React.ComponentPropsWithoutRef<
  typeof BaseSlider.Indicator
>;

const SliderRoot = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Root>,
  SliderRootProps
>((props, ref) => {
  const { "density-size": size = "md", ...rootProps } = props;

  return <BaseSlider.Root ref={ref} data-dn-size={size} {...rootProps} />;
});

const SliderLabel = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Label>,
  SliderLabelProps
>((props, ref) => {
  return <BaseSlider.Label ref={ref} {...props} />;
});

const SliderValue = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Value>,
  SliderValueProps
>((props, ref) => {
  return <BaseSlider.Value ref={ref} {...props} />;
});

const SliderControl = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Control>,
  SliderControlProps
>((props, ref) => {
  return <BaseSlider.Control ref={ref} {...props} />;
});

const SliderTrack = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Track>,
  SliderTrackProps
>((props, ref) => {
  return <BaseSlider.Track ref={ref} {...props} />;
});

const SliderThumb = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Thumb>,
  SliderThumbProps
>((props, ref) => {
  return <BaseSlider.Thumb ref={ref} {...props} />;
});

const SliderIndicator = React.forwardRef<
  React.ComponentRef<typeof BaseSlider.Indicator>,
  SliderIndicatorProps
>((props, ref) => {
  return <BaseSlider.Indicator ref={ref} {...props} />;
});

SliderRoot.displayName = "Slider.Root";
SliderLabel.displayName = "Slider.Label";
SliderValue.displayName = "Slider.Value";
SliderControl.displayName = "Slider.Control";
SliderTrack.displayName = "Slider.Track";
SliderThumb.displayName = "Slider.Thumb";
SliderIndicator.displayName = "Slider.Indicator";

export const Slider = {
  Root: SliderRoot,
  Label: SliderLabel,
  Value: SliderValue,
  Control: SliderControl,
  Track: SliderTrack,
  Thumb: SliderThumb,
  Indicator: SliderIndicator,
};
