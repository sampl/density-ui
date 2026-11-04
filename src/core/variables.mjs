/**
 * The public configuration contract for Density custom properties.
 *
 * CSS remains the source of each token's value. This registry owns the names
 * and documentation metadata shared by validation tooling and documentation.
 */
const clickableEmphases = ["primary", "secondary", "outline", "ghost"];
const clickableStates = [
  "normal",
  "hover",
  "active",
  "focus",
  "disabled",
  "selected",
  "selected-active",
];
const clickableChannels = ["background", "border", "foreground"];
const semanticColors = ["destructive", "warning", "success"];
const semanticClickableEmphases = ["primary", "secondary", "outline", "ghost"];
const typableEmphases = ["primary", "secondary", "outline", "ghost"];
const typableStates = ["normal", "focus", "disabled"];
const typableChannels = ["background", "border", "foreground"];
const semanticColorChannels = ["background", "border", "foreground"];

const colorTokenNames = [
  "accent",
  "accent-active",
  "accent-hover",
  "border",
  "border-strong",
  "border-translucent",
  "card-border",
  "card-shadow",
  "card-shadow-subtle",
  "chart-axis",
  "chart-grid",
  "chart-label",
  "chart-negative",
  "chart-positive",
  "chart-series-1",
  "chart-series-2",
  "chart-series-3",
  "chart-series-4",
  "chart-series-5",
  "chart-series-6",
  "primary",
  "primary-active",
  "primary-hover",
  "debug",
  "destructive",
  "destructive-background",
  "destructive-border",
  "destructive-foreground",
  "depth-1",
  "depth-2",
  "depth-3",
  "depth-4",
  "depth-5",
  "depth-6",
  "depth-7",
  "focus",
  "focus-shadow",
  "mac-traffic-close",
  "mac-traffic-close-border",
  "mac-traffic-minimize",
  "mac-traffic-minimize-border",
  "mac-traffic-zoom",
  "mac-traffic-zoom-border",
  "map-compass-north",
  "map-location",
  "surface",
  "surface-active",
  "surface-hover",
  "surface-hover-translucent",
  "surface-selected-translucent",
  "success-background",
  "success",
  "success-border",
  "success-foreground",
  "skeleton-translucent",
  "text",
  "text-inverted",
  "text-secondary",
  "text-tertiary",
  "warning-background",
  "warning",
  "warning-border",
  "warning-foreground",
];

const sizeTokenNames = [
  "2xs-font",
  "2xs-line",
  "3xl-font",
  "3xl-line",
  "2xl-font",
  "2xl-line",
  "lg-font",
  "lg-line",
  "md-font",
  "md-line",
  "sm-font",
  "sm-line",
  "xl-font",
  "xl-line",
  "xs-font",
  "xs-line",
];

const internalSizeTokenNames = [
  "current-font",
  "current-line",
  "current-title-font-weight",
  "current-title-line",
  "current-gap",
  "current-height",
  "step-down-font",
  "step-down-line",
];

// Builds consistent documentation from a Density token name and subject.
const toDescription = (name, subject) =>
  `${subject} ${name.replace(/^--dn-(?:color-|size-)?/, "").replaceAll("-", " ")}.`;

// Creates the immutable metadata record shared by validation and documentation.
const createVariable = ({
  name,
  category,
  description,
  owner,
  visibility,
}) => ({
  name,
  category,
  description,
  owner,
  visibility,
});

const colorVariables = [
  ...colorTokenNames.map((name) =>
    createVariable({
      name: `--dn-color-${name}`,
      category: name.startsWith("chart-") ? "Charts" : "Color",
      description: toDescription(`--dn-color-${name}`, "Configures the"),
      owner: "src/themes/*.css",
      visibility: "public",
    }),
  ),
  ...clickableEmphases.flatMap((emphasis) =>
    clickableStates.flatMap((state) =>
      clickableChannels.map((channel) =>
        createVariable({
          name: `--dn-color-clickable-${emphasis}-${state}-${channel}`,
          category: "Clickable colors",
          description: `Configures the ${channel} color for ${emphasis} clickables in their ${state} state.`,
          owner: "src/themes/*.css",
          visibility: "public",
        }),
      ),
    ),
  ),
  ...semanticColors.flatMap((color) =>
    semanticClickableEmphases.flatMap((emphasis) =>
      clickableStates.flatMap((state) =>
        clickableChannels.map((channel) =>
          createVariable({
            name: `--dn-color-clickable-${color}-${emphasis}-${state}-${channel}`,
            category: "Semantic clickable colors",
            description: `Configures the ${channel} color for ${color} ${emphasis} clickables in their ${state} state.`,
            owner: "src/themes/*.css",
            visibility: "public",
          }),
        ),
      ),
    ),
  ),
  ...typableEmphases.flatMap((emphasis) =>
    typableStates.flatMap((state) =>
      typableChannels.map((channel) =>
        createVariable({
          name: `--dn-color-typable-${emphasis}-${state}-${channel}`,
          category: "Typable colors",
          description: `Configures the ${channel} color for ${emphasis} typables in their ${state} state.`,
          owner: "src/themes/*.css",
          visibility: "public",
        }),
      ),
    ),
  ),
];

const themeFoundationVariables = [
  ...sizeTokenNames.map((name) =>
    createVariable({
      name: `--dn-size-${name}`,
      category: "Sizing and typography",
      description: toDescription(`--dn-size-${name}`, "Configures the"),
      owner: "src/themes/*.css",
      visibility: "public",
    }),
  ),
  createVariable({
    name: "--dn-font-family",
    category: "Typography",
    description: "Configures the interface font family.",
    owner: "src/themes/*.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-font-family-mono",
    category: "Typography",
    description: "Configures the monospaced font family.",
    owner: "src/themes/*.css",
    visibility: "public",
  }),
  ...["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "full"].map((size) =>
    createVariable({
      name: `--dn-radius-${size}`,
      category: "Shape",
      description: `Configures the ${size} corner radius.`,
      owner: "src/themes/*.css",
      visibility: "public",
    }),
  ),
  ...["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"].map((size) =>
    createVariable({
      name: `--dn-shadow-${size}`,
      category: "Effects",
      description: `Configures the ${size} surface shadow.`,
      owner: "src/themes/*.css",
      visibility: "public",
    }),
  ),
  createVariable({
    name: "--dn-radius-control",
    category: "Shape",
    description: "Legacy control corner-radius alias.",
    owner: "src/themes/*.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-padding-factor",
    category: "Sizing and typography",
    description:
      "Scales normal component padding without changing control height.",
    owner: "src/themes/*.css",
    visibility: "public",
  }),
];

const internalSizeVariables = internalSizeTokenNames.map((name) =>
  createVariable({
    name: `--dn-size-${name}`,
    category: "Size aliases",
    description: `Internal inherited size alias for ${name.replaceAll("-", " ")}.`,
    owner: "src/internal.css",
    visibility: "internal",
  }),
);

const internalTokenVariables = [
  ...["current", "step-down"].map((context) =>
    createVariable({
      name: `--dn-color-text-${context}`,
      category: "Color aliases",
      description: `Internal inherited foreground alias for ${context.replaceAll("-", " ")} text.`,
      owner: "src/internal.css",
      visibility: "internal",
    }),
  ),
  createVariable({
    name: "--dn-shadow-focus",
    category: "Effects",
    description:
      "Internal focus-ring shadow derived from the theme focus color.",
    owner: "src/internal.css",
    visibility: "internal",
  }),
  createVariable({
    name: "--dn-color-depth-adjacent",
    category: "Color aliases",
    description:
      "Internal inherited alias for the depth adjacent to the current surface.",
    owner: "src/internal.css",
    visibility: "internal",
  }),
  ...semanticColorChannels.map((channel) =>
    createVariable({
      name: `--dn-color-current-${channel}`,
      category: "Color aliases",
      description: `Internal ${channel} alias for the current semantic status color.`,
      owner: "src/internal.css",
      visibility: "internal",
    }),
  ),
  ...semanticColorChannels.map((channel) =>
    createVariable({
      name: `--dn-color-current-surface-${channel}`,
      category: "Color aliases",
      description: `Internal ${channel} alias for the current semantic color and emphasis surface.`,
      owner: "src/internal.css",
      visibility: "internal",
    }),
  ),
  ...semanticClickableEmphases.flatMap((emphasis) =>
    clickableStates.flatMap((state) =>
      clickableChannels.map((channel) =>
        createVariable({
          name: `--dn-color-current-clickable-${emphasis}-${state}-${channel}`,
          category: "Color aliases",
          description: `Internal ${channel} alias for the current semantic color's ${emphasis} clickable in its ${state} state.`,
          owner: "src/internal.css",
          visibility: "internal",
        }),
      ),
    ),
  ),
];

const clickableAliasStates = [
  "",
  "normal-",
  "hover-",
  "active-",
  "focus-",
  "disabled-",
  "selected-",
  "selected-active-",
];
const clickableAliases = clickableAliasStates.flatMap((state) =>
  ["background", "border", "foreground"].map((channel) =>
    createVariable({
      name: `--dn-clickable-${state}${channel}`,
      category: "Button aliases",
      description: `Internal ${channel} alias for the clickable ${state ? state.slice(0, -1) : "default"} state.`,
      owner: "src/clickable.css",
      visibility: "internal",
    }),
  ),
);

const typableAliases = ["", "normal-", "focus-", "disabled-"].flatMap((state) =>
  ["background", "border", "foreground"].map((channel) =>
    createVariable({
      name: `--dn-typable-${state}${channel}`,
      category: "Typable aliases",
      description: `Internal ${channel} alias for the typable ${state ? state.slice(0, -1) : "default"} state.`,
      owner: "src/typable.css",
      visibility: "internal",
    }),
  ),
);

export const densityThemeVariables = Object.freeze([
  ...colorVariables,
  ...themeFoundationVariables,
]);

export const densityVariables = Object.freeze([
  ...densityThemeVariables,
  ...internalSizeVariables,
  ...internalTokenVariables,
  ...clickableAliases,
  ...typableAliases,
]);

export const densityVariableNames = Object.freeze(
  densityVariables.map((variable) => variable.name),
);

export const densityThemeVariableNames = Object.freeze(
  densityThemeVariables.map((variable) => variable.name),
);
