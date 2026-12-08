import type {
  DensityAppearance,
  DensityOrientation,
} from "../../../core/index";
import { forwardRef, useId, type HTMLAttributes } from "react";
import { Button, type ButtonEmphasis, type ButtonSize } from "../Button/Button";
import { ButtonGroup } from "../ButtonGroup/ButtonGroup";
import { Slider, type SliderProps } from "../Slider/Slider";
import "./Zoom.css";

export type ZoomProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "color"
> & {
  appearance?: DensityAppearance;
  emphasis?: ButtonEmphasis;
  orientation?: DensityOrientation;
  size?: ButtonSize;
  slider?: boolean;
  sliderProps?: Omit<
    SliderProps,
    "children" | "orientation" | "label" | "hint" | "errorMessage" | "showFill"
  >;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  zoomInDisabled?: boolean;
  zoomOutDisabled?: boolean;
  zoomInLabel?: string;
  zoomOutLabel?: string;
};

function ZoomIcon({ plus = false }: { plus?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="dn-base-ui-zoom-icon"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    >
      <path d={plus ? "M3 8h10M8 3v10" : "M3 8h10"} />
    </svg>
  );
}

export const Zoom = forwardRef<HTMLDivElement, ZoomProps>(function Zoom(
  {
    "aria-label": label = "Zoom controls",
    appearance,
    emphasis,
    orientation = "vertical",
    size,
    slider = false,
    sliderProps,
    onZoomIn,
    onZoomOut,
    zoomInDisabled = false,
    zoomOutDisabled = false,
    zoomInLabel = "Zoom in",
    zoomOutLabel = "Zoom out",
    className,
    ...groupProps
  },
  ref,
) {
  const sliderLabelId = useId();
  const customSliderLabelId = sliderProps?.["aria-labelledby"];
  const zoomIn = (
    <Button
      square
      radius="sm"
      aria-label={zoomInLabel}
      title={zoomInLabel}
      size={size}
      appearance={appearance}
      emphasis={emphasis}
      disabled={zoomInDisabled}
      onClick={onZoomIn}
    >
      <ZoomIcon plus />
    </Button>
  );
  const zoomOut = (
    <Button
      square
      radius="sm"
      aria-label={zoomOutLabel}
      title={zoomOutLabel}
      size={size}
      appearance={appearance}
      emphasis={emphasis}
      disabled={zoomOutDisabled}
      onClick={onZoomOut}
    >
      <ZoomIcon />
    </Button>
  );

  return (
    <ButtonGroup
      {...groupProps}
      ref={ref}
      aria-label={label}
      className={["dn-base-ui-zoom", className].filter(Boolean).join(" ")}
      data-dn-gap={slider ? "xs" : undefined}
      data-dn-orientation={orientation}
    >
      {orientation === "vertical" ? zoomIn : zoomOut}
      {slider && (
        <Slider
          {...sliderProps}
          orientation={orientation}
          showFill={false}
          aria-labelledby={customSliderLabelId ?? sliderLabelId}
        />
      )}
      {orientation === "vertical" ? zoomOut : zoomIn}
      {slider && customSliderLabelId == null && (
        <span id={sliderLabelId} hidden>
          {sliderProps?.["aria-label"] ?? "Zoom"}
        </span>
      )}
    </ButtonGroup>
  );
});
