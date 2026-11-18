export const densityEmphases = ["primary", "secondary", "tertiary"] as const;
export type DensityEmphasis = (typeof densityEmphases)[number];

export const densityEmphasisTiers = densityEmphases;
export type DensityEmphasisTier = DensityEmphasis;

export const densityAppearances = ["filled", "outline", "ghost"] as const;
export type DensityAppearance = (typeof densityAppearances)[number];
export const densityAppearanceAttribute = "data-dn-appearance";

export const densityHues = [
  "red",
  "yellow",
  "green",
  "blue",
  "purple",
] as const;
export const densityColors = [
  "destructive",
  "warning",
  "success",
  ...densityHues,
] as const;
export type DensityColor = (typeof densityColors)[number];

/** The DOM attribute that selects a status color or named hue. */
export const densityColorAttribute = "data-dn-color";

/** The boolean DOM attribute that marks a focusable clickable control. */
export const densityClickableAttribute = "data-dn-clickable";

/** The boolean DOM attribute that marks a typable native or accessible field. */
export const densityTypableAttribute = "data-dn-typable";

export const densityFontFamilies = ["default", "mono"] as const;
export type DensityFontFamily = (typeof densityFontFamilies)[number];

export const densityDepths = [-2, -1, 0, 1, 2] as const;
export type DensityDepth = (typeof densityDepths)[number];

export const densityColorModes = ["light", "dark"] as const;
export type DensityColorMode = (typeof densityColorModes)[number];

/** The DOM attribute that scopes a light or dark Density color mode. */
export const densityColorModeAttribute = "data-dn-color-mode";

/** The DOM attribute that selects an installed Density theme. */
export const densityThemeAttribute = "data-dn-theme";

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

/**
 * Padding is a local component switch. Size determines the normal inset; a
 * false value removes only the receiving component's inset.
 */
export type DensityPadding = boolean;

export const densityLayoutPaddings = ["sm", "md", "lg"] as const;
export type DensityLayoutPadding = (typeof densityLayoutPaddings)[number];

export const densityRowPaddings = [
  "none",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
] as const;
export type DensityRowPadding = (typeof densityRowPaddings)[number];

export const densityGaps = ["none", ...densitySizes] as const;
export type DensityGap = (typeof densityGaps)[number];

/** The outline treatment applied without changing the element's layout dimensions. */
export const densityBorders = ["none", "border"] as const;
export type DensityBorder = (typeof densityBorders)[number];

export const densityBorderEdges = [
  "block-start",
  "block-end",
  "inline-start",
  "inline-end",
] as const;
export type DensityBorderEdge = (typeof densityBorderEdges)[number];

export const densityRadii = ["none", ...densitySizes, "full"] as const;
export type DensityRadius = (typeof densityRadii)[number];

export const densityShadows = ["none", ...densitySizes] as const;
export type DensityShadow = (typeof densityShadows)[number];

export const densityLayouts = ["flex", "grid"] as const;
export type DensityLayout = (typeof densityLayouts)[number];

export const densityFlexModes = ["fill", "grow", "fixed"] as const;
export type DensityFlexMode = (typeof densityFlexModes)[number];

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
