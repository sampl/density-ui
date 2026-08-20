import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import "./Heading.css";

export type HeadingProps = {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  emphasis?: DensityEmphasis;
  size?: DensitySize;
};

export function Heading({
  title,
  subtitle,
  childrenStart,
  childrenEnd,
  emphasis,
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
      className="dn-base-ui-heading"
      data-dn-emphasis={emphasis}
      data-dn-padding="md"
      data-dn-size={size}
    >
      {childrenStart != null ? (
        <div className="dn-base-ui-heading-start">{childrenStart}</div>
      ) : null}
      <div className="dn-base-ui-heading-content">
        {title != null ? (
          <div
            className="dn-base-ui-heading-title"
            data-dn-presentation="label"
          >
            {title}
          </div>
        ) : null}
        {subtitle != null ? (
          <div
            className="dn-base-ui-heading-subtitle"
            data-dn-presentation="label"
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
