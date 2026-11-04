import { forwardRef, type CSSProperties } from "react";
import type { DensityEmphasis, DensitySize } from "../../../core/index";
import "./MapScale.css";

export type MapScaleProps = {
  metersPerPixel: number;
  maxWidth?: number;
  units?: "metric" | "imperial";
  size?: DensitySize;
  emphasis?: DensityEmphasis;
  className?: string;
  style?: CSSProperties;
};

const metersPerFoot = 0.3048;
const metersPerMile = 1609.344;
const formatDistance = new Intl.NumberFormat("en-US", {
  maximumSignificantDigits: 2,
});

function getScale(
  metersPerPixel: number,
  maxWidth: number,
  units: "metric" | "imperial",
) {
  const maxMeters = metersPerPixel * maxWidth;
  if (
    metersPerPixel <= 0 ||
    maxWidth <= 0 ||
    !Number.isFinite(maxMeters) ||
    maxMeters <= 0
  ) {
    return null;
  }

  const unit =
    units === "imperial"
      ? maxMeters >= metersPerMile
        ? { name: "mi", meters: metersPerMile }
        : { name: "ft", meters: metersPerFoot }
      : maxMeters >= 1000
        ? { name: "km", meters: 1000 }
        : { name: "m", meters: 1 };
  const maxDistance = maxMeters / unit.meters;
  const magnitude = 10 ** Math.floor(Math.log10(maxDistance));
  if (magnitude === 0) return null;

  const fraction = maxDistance / magnitude;
  const distance = magnitude * (fraction >= 5 ? 5 : fraction >= 2 ? 2 : 1);

  return {
    width: Math.min(maxWidth, (distance * unit.meters) / metersPerPixel),
    label: `${formatDistance.format(distance)} ${unit.name}`,
  };
}

export const MapScale = forwardRef<HTMLSpanElement, MapScaleProps>(
  function MapScale(
    {
      metersPerPixel,
      maxWidth = 120,
      units = "metric",
      size,
      emphasis,
      className,
      style,
    },
    ref,
  ) {
    const scale = getScale(metersPerPixel, maxWidth, units);
    if (!scale) return null;

    return (
      <span
        ref={ref}
        className={["dn-base-ui-map-scale", className]
          .filter(Boolean)
          .join(" ")}
        data-dn-size={size}
        data-dn-emphasis={emphasis}
        style={style}
        role="img"
        aria-label={`Map scale, ${scale.label}`}
      >
        <span>{scale.label}</span>
        <svg
          className="dn-base-ui-map-scale-line"
          style={{ width: scale.width }}
          aria-hidden="true"
        >
          <path d={`M.5 0V5.5H${Math.max(0.5, scale.width - 0.5)}V0`} />
        </svg>
      </span>
    );
  },
);
