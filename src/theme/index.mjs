/**
 * The public configuration contract for Density custom properties.
 *
 * CSS remains the source of each token's value. This registry owns the names
 * and documentation metadata shared by validation tooling and documentation.
 */
import { densityDepths } from "../core/depths.mjs";
import { densityDepthStripeFallbacks } from "./depths.mjs";
import { densityPaletteHues, densitySemanticHues } from "./palette.mjs";

export {
  densityDerivedPaletteVariableNames,
  densityGeneratedThemeVariables,
} from "./palette.mjs";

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
const clickableForegroundFallbacks = {
  primary: "--dn-color-text-inverted",
  secondary: "--dn-color-text",
  outline: "--dn-color-text",
  ghost: "--dn-color-text",
};
const typableEmphases = ["primary", "secondary", "outline", "ghost"];
const typableStates = ["normal", "focus", "disabled"];
const typableChannels = ["background", "border", "foreground"];

const colorTokenGroups = {
  accent: "accent",
  "accent-active": "accent",
  "accent-hover": "accent",
  border: "border",
  "border-strong": "border",
  "card-border": "card",
  "card-shadow": "card",
  "card-shadow-subtle": "card",
  "chart-axis": "chart",
  "chart-grid": "chart",
  "chart-label": "chart",
  "chart-negative": "chart",
  "chart-positive": "chart",
  debug: "debug",
  focus: "focus",
  "focus-shadow": "focus",
  item: "item",
  "mac-traffic-close": "os-specific",
  "mac-traffic-close-border": "os-specific",
  "mac-traffic-minimize": "os-specific",
  "mac-traffic-minimize-border": "os-specific",
  "mac-traffic-zoom": "os-specific",
  "mac-traffic-zoom-border": "os-specific",
  "map-compass-north": "map",
  "map-location": "map",
  "modal-backdrop": "surface",
  surface: "surface",
  "surface-active": "surface",
  "surface-hover": "surface",
  "surface-hover-translucent": "surface",
  "surface-selected-translucent": "surface",
  "skeleton-translucent": "surface",
  text: "text",
  "text-inverted": "text",
  "text-placeholder": "text",
  "text-secondary": "text",
  "text-tertiary": "text",
};

const generalColorFallbacks = {
  "text-placeholder": "--dn-color-text-tertiary",
  "border-strong": "--dn-color-border",
  "chart-axis": "--dn-color-border-strong",
  "chart-grid": "--dn-color-border",
  "chart-label": "--dn-color-text-secondary",
  "chart-negative": "--dn-color-destructive",
  "chart-positive": "--dn-color-success",
  "map-compass-north": "--dn-color-red",
  "map-location": "--dn-color-blue",
};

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
  categoryPath,
  description,
  owner,
  visibility,
  fallbackTo,
  initialValue,
  valueType,
}) =>
  Object.freeze({
    name,
    category,
    categoryPath: Object.freeze(categoryPath),
    description,
    owner,
    visibility,
    ...(fallbackTo && { fallbackTo }),
    ...(initialValue !== undefined && { initialValue }),
    valueType:
      valueType ??
      (name.startsWith("--dn-color-")
        ? "color"
        : name.startsWith("--dn-font-family")
          ? "font-family"
          : name.startsWith("--dn-shadow-")
            ? "shadow"
            : name === "--dn-padding-factor"
              ? "number"
              : "length"),
  });

const colorVariables = [
  ...densityPaletteHues.map((hue) =>
    createVariable({
      name: `--dn-color-${hue}`,
      category: "Color",
      categoryPath: ["color", "named", hue],
      description: `Configures the ${hue} hue for controls and chart marks.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
    }),
  ),
  ...Object.entries(densitySemanticHues).map(([role, hue]) =>
    createVariable({
      name: `--dn-color-${role}`,
      category: "Color",
      categoryPath: ["color", "semantic"],
      description: `Overrides the hue for ${role} controls and chart marks.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
      fallbackTo: `--dn-color-${hue}`,
    }),
  ),
  ...Object.entries(colorTokenGroups).map(([name, group]) =>
    createVariable({
      name: `--dn-color-${name}`,
      category: group === "chart" ? "Charts" : "Color",
      categoryPath: group === "chart" ? ["color", group] : ["general", group],
      description:
        name === "modal-backdrop"
          ? "Configures the translucent modal backdrop color."
          : name === "item"
            ? "Configures the neutral fill for contained items within a surface."
            : toDescription(`--dn-color-${name}`, "Configures the"),
      owner: "src/theme/themes/*.css",
      visibility: "public",
      fallbackTo: generalColorFallbacks[name],
    }),
  ),
  ...densityDepths.map((depth) =>
    createVariable({
      name: `--dn-color-depth-${depth}`,
      category: "Color",
      categoryPath: ["general", "depth"],
      description: `Configures the surface color for depth ${depth}.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
      ...(depth === 0
        ? {}
        : { fallbackTo: `--dn-color-depth-${depth - Math.sign(depth)}` }),
    }),
  ),
  ...densityDepths.map((depth) =>
    createVariable({
      name: `--dn-color-depth-stripe-${depth}`,
      category: "Color",
      categoryPath: ["general", "depth"],
      description: `Overrides the stripe color on the depth ${depth} surface.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
      fallbackTo: `--dn-color-depth-${densityDepthStripeFallbacks[depth]}`,
    }),
  ),
  ...clickableEmphases.flatMap((emphasis) =>
    clickableStates.flatMap((state) =>
      clickableChannels.map((channel) =>
        createVariable({
          name: `--dn-color-clickable-${emphasis}-${state}-${channel}`,
          category: "Clickable colors",
          categoryPath: ["clickable", emphasis, state],
          description: `Configures the ${channel} color for ${emphasis} clickables in their ${state} state.`,
          owner: "src/theme/themes/*.css",
          visibility: "public",
          fallbackTo:
            state !== "disabled" && channel === "foreground"
              ? clickableForegroundFallbacks[emphasis]
              : channel === "border" &&
                  ["primary", "secondary"].includes(emphasis)
                ? `--dn-color-clickable-${emphasis}-${state}-background`
                : undefined,
        }),
      ),
    ),
  ),
  ...typableEmphases.flatMap((emphasis) =>
    typableStates.flatMap((state) =>
      typableChannels.map((channel) =>
        createVariable({
          name: `--dn-color-typable-${emphasis}-${state}-${channel}`,
          category: "Typable colors",
          categoryPath: ["typable", emphasis, state],
          description: `Configures the ${channel} color for ${emphasis} typables in their ${state} state.`,
          owner: "src/theme/themes/*.css",
          visibility: "public",
          fallbackTo: channel === "foreground" ? "--dn-color-text" : undefined,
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
      categoryPath: ["sizing-and-typography"],
      description: toDescription(`--dn-size-${name}`, "Configures the"),
      owner: "src/theme/themes/*.css",
      visibility: "public",
    }),
  ),
  createVariable({
    name: "--dn-font-family",
    category: "Typography",
    categoryPath: ["typography"],
    description: "Configures the interface font family.",
    owner: "src/theme/themes/*.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-font-family-mono",
    category: "Typography",
    categoryPath: ["typography"],
    description: "Configures the monospaced font family.",
    owner: "src/theme/themes/*.css",
    visibility: "public",
  }),
  ...["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "full"].map((size) =>
    createVariable({
      name: `--dn-radius-${size}`,
      category: "Shape",
      categoryPath: ["shape"],
      description: `Configures the ${size} corner radius.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
    }),
  ),
  ...["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"].map((size) =>
    createVariable({
      name: `--dn-shadow-${size}`,
      category: "Effects",
      categoryPath: ["effects"],
      description: `Configures the ${size} surface shadow.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
    }),
  ),
  createVariable({
    name: "--dn-radius-control",
    category: "Shape",
    categoryPath: ["shape"],
    description: "Legacy control corner-radius alias.",
    owner: "src/theme/themes/*.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-padding-factor",
    category: "Sizing and typography",
    categoryPath: ["sizing-and-typography"],
    description:
      "Scales component padding without changing typography or content size.",
    owner: "src/theme/themes/*.css",
    visibility: "public",
  }),
];

const effectStateFallbacks = {
  hover: "normal",
  focus: "normal",
  active: "normal",
  selected: "active",
  "selected-active": "selected",
};

// Color stays independently usable for mixing and contrast; images and shadow
// lists describe the physical finish shared by all filled emphasis levels.
const effectVariables = [
  ...densityDepths.map((depth) => ["depth", String(depth)]),
  ...clickableStates.map((state) => ["clickable", state]),
  ...typableStates.map((state) => ["typable", state]),
].flatMap(([kind, state]) => {
  const fallbackState =
    kind === "depth" ? undefined : effectStateFallbacks[state];
  const channels = [
    ["background-image", "", "background-image", "none"],
    ["shadow", "-edge", "shadow-list", "0 0 0 0 transparent"],
    ["shadow", "-elevation", "shadow-list", "0 0 0 0 transparent"],
  ];
  return channels.map(([prefix, suffix, valueType, neutral]) =>
    createVariable({
      name: `--dn-${prefix}-${kind}-${state}${suffix}`,
      category: "Effects",
      categoryPath: ["effects", kind, state],
      description: `Configures the ${prefix === "shadow" ? `${suffix.slice(1)} shadow` : "background image"} for ${kind} ${state}.`,
      owner: "src/theme/themes/*.css",
      visibility: "public",
      valueType,
      ...(fallbackState
        ? { fallbackTo: `--dn-${prefix}-${kind}-${fallbackState}${suffix}` }
        : { initialValue: neutral }),
    }),
  );
});

export const densityThemeVariables = Object.freeze([
  ...colorVariables,
  ...themeFoundationVariables,
  ...effectVariables,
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
  contrastPair(
    "--dn-color-text",
    "--dn-color-item",
    4.5,
    "Text must remain readable on contained item backgrounds.",
  ),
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
]);

// The built-in Density themes available to applications and documentation.
export const densityThemes = Object.freeze(
  [
    {
      id: "density-modern-light",
      name: "Density Modern light",
      colorMode: "light",
    },
    {
      id: "density-modern-dark",
      name: "Density Modern",
      colorMode: "dark",
    },
    {
      id: "density-acid-dark",
      name: "Acid",
      colorMode: "dark",
    },
    {
      id: "density-one-dark-light",
      name: "One Dark light",
      colorMode: "light",
      draft: true,
    },
    {
      id: "density-one-dark-dark",
      name: "One Dark",
      colorMode: "dark",
    },
    {
      id: "density-solarized-light",
      name: "Solarized light",
      colorMode: "light",
      draft: true,
    },
    {
      id: "density-solarized-dark",
      name: "Solarized",
      colorMode: "dark",
    },
    {
      id: "density-gruvbox-light",
      name: "Gruvbox light",
      colorMode: "light",
      draft: true,
    },
    {
      id: "density-gruvbox-dark",
      name: "Gruvbox",
      colorMode: "dark",
    },
    {
      id: "density-dracula-light",
      name: "Dracula light",
      colorMode: "light",
      draft: true,
    },
    {
      id: "density-dracula-dark",
      name: "Dracula",
      colorMode: "dark",
    },
    {
      id: "density-catppuccin-light",
      name: "Catppuccin light",
      colorMode: "light",
      draft: true,
    },
    {
      id: "density-catppuccin-dark",
      name: "Catppuccin",
      colorMode: "dark",
    },
    {
      id: "density-nord-light",
      name: "Nord light",
      colorMode: "light",
      draft: true,
    },
    {
      id: "density-nord-dark",
      name: "Nord",
      colorMode: "dark",
    },
    {
      id: "density-redmond-95",
      name: "Redmond 95",
      colorMode: "light",
      draft: true,
    },
    {
      id: "density-studio-light",
      name: "[DRAFT] Studio light",
      colorMode: "light",
      draft: true,
    },
    {
      id: "density-studio-dark",
      name: "[DRAFT] Studio",
      colorMode: "dark",
      draft: true,
    },
    {
      id: "density-sculpted-dark",
      name: "[DRAFT] Sculpted",
      colorMode: "dark",
      draft: true,
    },
    {
      id: "density-onyx-dark",
      name: "Onyx",
      colorMode: "dark",
    },
  ].map((theme) => Object.freeze(theme)),
);

const publishedThemes = Object.freeze(
  densityThemes.filter(({ draft }) => !draft),
);
const localThemePickerHosts = new Set([
  "localhost",
  "localhost.",
  "127.0.0.1",
  "::1",
  "[::1]",
]);

// Visibility only affects picker choices; explicit defaults still resolve from
// the complete catalog, including a draft theme used by a published example.
export const getDensityThemePickerThemes = (hostname) =>
  localThemePickerHosts.has(hostname.toLowerCase())
    ? densityThemes
    : publishedThemes;
