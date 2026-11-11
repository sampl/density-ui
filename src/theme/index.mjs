/**
 * The public configuration contract for Density custom properties.
 *
 * CSS remains the source of each token's value. This registry owns the names
 * and documentation metadata shared by validation tooling and documentation.
 */
import { densityDepths } from "./depths.mjs";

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
const authoredPaletteHues = ["red", "yellow", "green"];
const paletteClickableEmphases = ["primary", "secondary", "outline", "ghost"];
const typableEmphases = ["primary", "secondary", "outline", "ghost"];
const typableStates = ["normal", "focus", "disabled"];
const typableChannels = ["background", "border", "foreground"];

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
  "red",
  "red-background",
  "red-border",
  "red-foreground",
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
  "modal-backdrop",
  "surface",
  "surface-active",
  "surface-hover",
  "surface-hover-translucent",
  "surface-selected-translucent",
  "green-background",
  "green",
  "green-border",
  "green-foreground",
  "skeleton-translucent",
  "text",
  "text-inverted",
  "text-secondary",
  "text-tertiary",
  "yellow-background",
  "yellow",
  "yellow-border",
  "yellow-foreground",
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
  optional,
}) =>
  Object.freeze({
    name,
    category,
    description,
    owner,
    visibility,
    ...(optional ? { optional } : {}),
    valueType: name.startsWith("--dn-color-")
      ? "color"
      : name.startsWith("--dn-font-family")
        ? "font-family"
        : name.startsWith("--dn-shadow-")
          ? "shadow"
          : name === "--dn-padding-factor"
            ? "number"
            : "length",
  });

const colorVariables = [
  ...["blue", "purple"].map((name) =>
    createVariable({
      name: `--dn-color-${name}`,
      category: "Color",
      description: `Overrides the default ${name} hue for UI and chart colors.`,
      owner: "src/core/styles/internal.css",
      visibility: "public",
      optional: true,
    }),
  ),
  ...["blue", "purple"].map((hue) =>
    createVariable({
      name: `--dn-color-${hue}-background`,
      category: "Color",
      description: `Overrides the tinted ${hue} surface background.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
      optional: true,
    }),
  ),
  ...colorTokenNames.map((name) =>
    createVariable({
      name: `--dn-color-${name}`,
      category: name.startsWith("chart-") ? "Charts" : "Color",
      description: toDescription(`--dn-color-${name}`, "Configures the"),
      owner: "src/theme/themes/*.css",
      visibility: "public",
    }),
  ),
  ...densityDepths.map((depth) =>
    createVariable({
      name: `--dn-color-depth-${depth}`,
      category: "Color",
      description: `Configures the surface color for depth ${depth}.`,
      owner: "src/theme/themes/*.css",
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
          owner: "src/theme/themes/*.css",
          visibility: "public",
        }),
      ),
    ),
  ),
  ...authoredPaletteHues.flatMap((color) =>
    paletteClickableEmphases.flatMap((emphasis) =>
      clickableStates.flatMap((state) =>
        clickableChannels.map((channel) =>
          createVariable({
            name: `--dn-color-clickable-${color}-${emphasis}-${state}-${channel}`,
            category: "Palette clickable colors",
            description: `Configures the ${channel} color for ${color} ${emphasis} clickables in their ${state} state.`,
            owner: "src/theme/themes/*.css",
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
          owner: "src/theme/themes/*.css",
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
      owner: "src/theme/themes/*.css",
      visibility: "public",
    }),
  ),
  createVariable({
    name: "--dn-font-family",
    category: "Typography",
    description: "Configures the interface font family.",
    owner: "src/theme/themes/*.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-font-family-mono",
    category: "Typography",
    description: "Configures the monospaced font family.",
    owner: "src/theme/themes/*.css",
    visibility: "public",
  }),
  ...["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "full"].map((size) =>
    createVariable({
      name: `--dn-radius-${size}`,
      category: "Shape",
      description: `Configures the ${size} corner radius.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
    }),
  ),
  ...["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"].map((size) =>
    createVariable({
      name: `--dn-shadow-${size}`,
      category: "Effects",
      description: `Configures the ${size} surface shadow.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
    }),
  ),
  createVariable({
    name: "--dn-radius-control",
    category: "Shape",
    description: "Legacy control corner-radius alias.",
    owner: "src/theme/themes/*.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-padding-factor",
    category: "Sizing and typography",
    description:
      "Scales normal component padding without changing control height.",
    owner: "src/theme/themes/*.css",
    visibility: "public",
  }),
];

export const densityThemeVariables = Object.freeze([
  ...colorVariables,
  ...themeFoundationVariables,
]);

export const densityThemeVariableNames = Object.freeze(
  densityThemeVariables.map((variable) => variable.name),
);

// These are supported color combinations, independent of component rendering.
// An optional backdrop names the opaque surface under a translucent background.
const contrastPair = (foreground, background, minimum, description) =>
  Object.freeze({
    id: `${foreground}-on-${background}`,
    foreground,
    background,
    minimum,
    description,
  });

export const densityThemeContrastPairs = Object.freeze([
  ...densityDepths.flatMap((depth) => {
    const background = `--dn-color-depth-${depth}`;
    return [
      ...["text", "text-secondary", "text-tertiary"].map((text) =>
        contrastPair(
          `--dn-color-${text}`,
          background,
          4.5,
          `${text.replaceAll("-", " ")} can appear on depth ${depth}.`,
        ),
      ),
      contrastPair(
        "--dn-color-focus",
        background,
        3,
        `Focus indicators can appear on depth ${depth}.`,
      ),
    ];
  }),
  ...clickableStates
    .filter((state) => state !== "disabled")
    .map((state) =>
      contrastPair(
        `--dn-color-clickable-primary-${state}-foreground`,
        `--dn-color-clickable-primary-${state}-background`,
        4.5,
        `Primary clickable text must be readable in its ${state} state.`,
      ),
    ),
  ...authoredPaletteHues.map((color) =>
    contrastPair(
      `--dn-color-${color}-foreground`,
      `--dn-color-${color}-background`,
      4.5,
      `${color} foreground must be readable on its matching background.`,
    ),
  ),
]);

// The built-in Density themes available to applications and documentation.
export const densityThemes = Object.freeze(
  [
    { id: "density-modern", name: "Density Modern" },
    { id: "density-acid", name: "Acid" },
    { id: "density-one-dark", name: "One Dark" },
    { id: "density-solarized", name: "Solarized" },
    { id: "density-gruvbox", name: "Gruvbox" },
    { id: "density-dracula", name: "Dracula" },
    { id: "density-catppuccin", name: "Catppuccin" },
    { id: "density-nord", name: "Nord" },
    { id: "density-redmond-95", name: "Redmond 95", colorModes: ["light"] },
  ].map((theme) =>
    Object.freeze({
      ...theme,
      colorModes: Object.freeze(theme.colorModes ?? ["light", "dark"]),
    }),
  ),
);
