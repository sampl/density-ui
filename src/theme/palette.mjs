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

export const densitySemanticHues = Object.freeze({
  destructive: "red",
  warning: "yellow",
  success: "green",
});

const chartSeriesHues = ["blue", "purple", "green", "yellow", "red"];

export const densityGeneratedThemeVariables = Object.freeze([
  ...densityPaletteHues.flatMap((hue) =>
    densityPaletteChannels.map((channel) =>
      Object.freeze({
        name: `--dn-color-${hue}-${channel}`,
        category: "Palette colors",
        categoryPath: Object.freeze(["color", "named", hue]),
        description: `Derives the ${hue} ${channel} from the theme palette.`,
        owner: "src/core/styles/internal.css",
        visibility: "public",
        valueType: "color",
        generatedFrom: `--dn-color-${hue}`,
      }),
    ),
  ),
  ...chartSeriesHues.map((hue, index) =>
    Object.freeze({
      name: `--dn-color-chart-series-${index + 1}`,
      category: "Palette colors",
      categoryPath: Object.freeze(["color", "chart"]),
      description: `Derives chart series ${index + 1} from the ${hue} hue.`,
      owner: "src/core/styles/internal.css",
      visibility: "public",
      valueType: "color",
      generatedFrom: `--dn-color-${hue}`,
    }),
  ),
]);

export const densityDerivedPaletteVariableNames = Object.freeze(
  densityGeneratedThemeVariables.map(({ name }) => name),
);
