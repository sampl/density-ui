export const densityEmphases = [
  "primary",
  "secondary",
  "outline",
  "ghost-primary",
  "ghost-secondary",
  "ghost-tertiary",
] as const;
export type DensityEmphasis = (typeof densityEmphases)[number];

/** The boolean DOM attribute that marks a destructive presentation action. */
export const densityDestructiveAttribute = "data-dn-destructive";

export const densityFontFamilies = ["default", "mono"] as const;
export type DensityFontFamily = (typeof densityFontFamilies)[number];

export const densityPresentations = [
  "button",
  "button-group",
  "card",
  "content",
  "input",
  "label",
  "number",
  "overlay",
  "pill",
  "separator",
  "table",
  "physical-tab",
  "physical-tabs",
  "underline-tabs",
  "view",
] as const;
export type DensityPresentation = (typeof densityPresentations)[number];

/** The interchangeable presentations for navigation and tab controls. */
export const densityTabStyles = [
  "button",
  "physical-tab",
  "underline-tabs",
] as const;
export type DensityTabStyle = (typeof densityTabStyles)[number];

export const densityDepths = ["1", "2", "3", "4", "5", "6", "7"] as const;
export type DensityDepth = (typeof densityDepths)[number];

export const densityColorModes = ["light", "dark"] as const;
export type DensityColorMode = (typeof densityColorModes)[number];

/** The DOM attribute that scopes a light or dark Density color mode. */
export const densityColorModeAttribute = "data-dn-color-mode";

export const densitySizes = [
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
] as const;
export type DensitySize = (typeof densitySizes)[number];

export const densityPaddings = ["none", ...densitySizes] as const;
export type DensityPadding = (typeof densityPaddings)[number];

export const densityGaps = ["none", ...densitySizes] as const;
export type DensityGap = (typeof densityGaps)[number];

/** The outline treatment applied without changing the element's layout dimensions. */
export const densityBorders = ["none", "border"] as const;
export type DensityBorder = (typeof densityBorders)[number];

export const densityRadii = ["none", ...densitySizes, "full"] as const;
export type DensityRadius = (typeof densityRadii)[number];

export const densityShadows = ["none", ...densitySizes] as const;
export type DensityShadow = (typeof densityShadows)[number];

export const densityLayouts = ["flex", "grid"] as const;
export type DensityLayout = (typeof densityLayouts)[number];

export const densityOrientations = ["horizontal", "vertical"] as const;
export type DensityOrientation = (typeof densityOrientations)[number];

export const densityJustifications = [
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly",
] as const;
export type DensityJustification = (typeof densityJustifications)[number];

export const densityAlignments = [
  "start",
  "center",
  "end",
  "stretch",
  "baseline",
] as const;
export type DensityAlignment = (typeof densityAlignments)[number];

/** The boolean DOM attribute that marks an element as a hover/focus reveal host. */
export const densityRevealAttribute = "data-dn-reveal";

/** The DOM attribute that selects how a reveal target responds to its host. */
export const densityRevealTargetAttribute = "data-dn-reveal-target";

export const densityHoverVisibilities = [
  "always",
  "hover",
  "not-hover",
] as const;
export type DensityHoverVisibility = (typeof densityHoverVisibilities)[number];
