export const densityPaletteHues = Object.freeze([
  "red",
  "yellow",
  "green",
  "blue",
  "purple",
]);

export const densityPaletteChannels = Object.freeze([
  "background",
  "border",
  "foreground",
]);

export const densityDerivedPaletteVariableNames = Object.freeze([
  ...densityPaletteHues.flatMap((hue) =>
    densityPaletteChannels.map((channel) => `--dn-color-${hue}-${channel}`),
  ),
  ...[1, 2, 3, 4, 5].map((slot) => `--dn-color-chart-series-${slot}`),
]);
