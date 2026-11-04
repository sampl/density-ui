import { forwardRef, type CSSProperties } from "react";
import type { DensitySize } from "../../../core/index";
import "./MapLocationDot.css";

export type MapLocationDotProps = {
  accuracyRadius?: number;
  pulsing?: boolean;
  size?: DensitySize;
  label?: string;
  className?: string;
  style?: CSSProperties;
};

export const MapLocationDot = forwardRef<HTMLSpanElement, MapLocationDotProps>(
  function MapLocationDot(
    {
      accuracyRadius = 0,
      pulsing = false,
      size,
      label = "Current location",
      className,
      style,
    },
    ref,
  ) {
    const accuracyDiameter = accuracyRadius * 2;

    return (
      <span
        ref={ref}
        className={["dn-base-ui-map-location-dot", className]
          .filter(Boolean)
          .join(" ")}
        style={style}
        data-dn-size={size}
        role="img"
        aria-label={label}
      >
        {Number.isFinite(accuracyDiameter) && accuracyDiameter > 0 && (
          <svg
            className="dn-base-ui-map-location-dot-accuracy"
            style={{ width: accuracyDiameter, height: accuracyDiameter }}
            aria-hidden="true"
          >
            <circle
              cx={accuracyRadius}
              cy={accuracyRadius}
              r={Math.max(0, accuracyRadius - 0.5)}
            />
          </svg>
        )}
        {pulsing && (
          <svg
            className="dn-base-ui-map-location-dot-pulse"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="7.5" />
          </svg>
        )}
        <svg
          className="dn-base-ui-map-location-dot-center"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="7" strokeWidth="2" />
        </svg>
      </span>
    );
  },
);
