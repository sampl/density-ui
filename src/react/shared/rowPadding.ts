import type * as React from "react";
import type { DensityRowPadding } from "../../core/index";

const rowPaddingScales: Record<DensityRowPadding, number> = {
  none: 0,
  xs: 0.5,
  sm: 0.75,
  md: 1,
  lg: 1.5,
  xl: 2,
};

export function getRowPaddingStyle(
  padding: DensityRowPadding,
): React.CSSProperties {
  // Components share the scale while owning their row or cell geometry.
  return {
    "--dn-row-padding-scale": rowPaddingScales[padding],
  } as React.CSSProperties;
}
