export const densityEmphases = [
  "primary",
  "secondary",
  "outline",
  "ghost",
] as const;
export type DensityEmphasis = (typeof densityEmphases)[number];

export const densityPresentations = ["button", "input"] as const;
export type DensityPresentation = (typeof densityPresentations)[number];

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
