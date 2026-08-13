import * as React from "react";
import type { DensityEmphasis, DensitySize } from "density-css/contract";
import "./SectionTitle.css";

export type SectionTitleProps = {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  emphasis?: DensityEmphasis;
  size?: DensitySize;
};

export function SectionTitle({
  title,
  subtitle,
  childrenStart,
  childrenEnd,
  emphasis,
  size,
}: SectionTitleProps) {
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
      className="dn-base-ui-section-title"
      data-dn-emphasis={emphasis}
      data-dn-padding="md"
      data-dn-size={size}
    >
      {childrenStart != null ? (
        <div className="dn-base-ui-section-title-start">{childrenStart}</div>
      ) : null}
      <div className="dn-base-ui-section-title-content">
        {title != null ? (
          <div
            className="dn-base-ui-section-title-title"
            data-dn-presentation="label"
          >
            {title}
          </div>
        ) : null}
        {subtitle != null ? (
          <div
            className="dn-base-ui-section-title-subtitle"
            data-dn-presentation="label"
          >
            {subtitle}
          </div>
        ) : null}
      </div>
      {childrenEnd != null ? (
        <div className="dn-base-ui-section-title-end">{childrenEnd}</div>
      ) : null}
    </div>
  );
}
