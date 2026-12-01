import * as React from "react";
import type {
  DensityEmphasis,
  DensityPadding,
  DensityOrientation,
  DensitySize,
} from "../../../core/index";
import "./Heading.css";

export type HeadingProps = {
  className?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  textOrientation?: DensityOrientation;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  emphasis?: DensityEmphasis;
  padding?: DensityPadding;
  size?: DensitySize;
};

export function Heading({
  className,
  title,
  subtitle,
  textOrientation = "vertical",
  childrenStart,
  childrenEnd,
  emphasis,
  padding = "md",
  size,
}: HeadingProps) {
  if (
    title == null &&
    subtitle == null &&
    childrenStart == null &&
    childrenEnd == null
  ) {
    return null;
  }

  return (
    <div
      className={["dn-base-ui-heading", className].filter(Boolean).join(" ")}
      data-dn-layout="flex"
      data-dn-orientation="horizontal"
      data-dn-align="start"
      data-dn-emphasis={emphasis}
      data-dn-padding={padding}
      data-dn-size={size}
    >
      {childrenStart != null ? (
        <div className="dn-base-ui-heading-start">{childrenStart}</div>
      ) : null}
      <div
        className="dn-base-ui-heading-content"
        data-dn-title-pair=""
        data-dn-orientation={textOrientation}
      >
        {title != null ? (
          <div className="dn-base-ui-heading-title" data-dn-title-pair-title="">
            {title}
          </div>
        ) : null}
        {subtitle != null ? (
          <div
            className="dn-base-ui-heading-subtitle"
            data-dn-title-pair-subtitle=""
          >
            {subtitle}
          </div>
        ) : null}
      </div>
      {childrenEnd != null ? (
        <div className="dn-base-ui-heading-end">{childrenEnd}</div>
      ) : null}
    </div>
  );
}
