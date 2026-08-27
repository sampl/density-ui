import * as React from "react";
import type {
  DensityEmphasis,
  DensityPadding,
  DensitySize,
} from "density-css/contract";
import "./Heading.css";

export type HeadingProps = {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  childrenStart?: React.ReactNode;
  childrenEnd?: React.ReactNode;
  emphasis?: DensityEmphasis;
  padding?: DensityPadding;
  size?: DensitySize;
};

export function Heading({
  title,
  subtitle,
  childrenStart,
  childrenEnd,
  emphasis,
  padding = true,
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
      data-dn-padding={padding ? undefined : "false"}
      data-dn-size={size}
    >
      {childrenStart != null ? (
        <div className="dn-base-ui-heading-start">{childrenStart}</div>
      ) : null}
      <div className="dn-base-ui-heading-content">
        {title != null ? (
          <div className="dn-base-ui-heading-title">{title}</div>
        ) : null}
        {subtitle != null ? (
          <div className="dn-base-ui-heading-subtitle">{subtitle}</div>
        ) : null}
      </div>
      {childrenEnd != null ? (
        <div className="dn-base-ui-heading-end">{childrenEnd}</div>
      ) : null}
    </div>
  );
}
