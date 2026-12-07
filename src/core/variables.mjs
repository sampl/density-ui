import {
  densityGeneratedThemeVariables,
  densityThemeVariables,
  densityThemeVariableNames,
} from "../theme/index.mjs";
import { densityPaletteChannels } from "../theme/palette.mjs";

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
const paletteClickableEmphases = ["primary", "secondary", "outline", "ghost"];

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

// Creates the immutable metadata record shared by validation and documentation.
const createVariable = ({ name, category, description, owner, visibility }) =>
  Object.freeze({
    name,
    category,
    description,
    owner,
    visibility,
  });

const internalSizeVariables = internalSizeTokenNames.map((name) =>
  createVariable({
    name: `--dn-size-${name}`,
    category: "Size aliases",
    description: `Internal inherited size alias for ${name.replaceAll("-", " ")}.`,
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
);

const internalTokenVariables = [
  createVariable({
    name: "--dn-track-thickness",
    category: "Track geometry",
    description:
      "Internal local track thickness shared by meters, progress, and sliders.",
    owner: "src/react/shared/trackThickness.css",
    visibility: "internal",
  }),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((step) =>
    createVariable({
      name: `--dn-padding-${step}`,
      category: "Padding aliases",
      description: `Internal local padding length: ${step}/16 of the current control height, scaled by the theme padding factor.`,
      owner: "src/core/styles/internal.css",
      visibility: "internal",
    }),
  ),
  createVariable({
    name: "--dn-padding-scale",
    category: "Padding aliases",
    description:
      "Internal multiplier for local component insets, independent of size.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  ...["background-image", "shadow-edge", "shadow-elevation"].map((channel) =>
    createVariable({
      name: `--dn-effect-${channel}`,
      category: "Surface effect aliases",
      description: `Internal local ${channel.replaceAll("-", " ")} for the current surface or control state.`,
      owner: "src/core/styles/effects.css",
      visibility: "internal",
    }),
  ),
  createVariable({
    name: "--dn-reveal-transition",
    category: "Interaction aliases",
    description: "Internal motion added to controls within a hover reveal.",
    owner: "src/core/styles/reveal.css",
    visibility: "internal",
  }),
  createVariable({
    name: "--dn-layout-gap",
    category: "Layout aliases",
    description: "Internal alias for the explicit layout gap.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  createVariable({
    name: "--dn-color-palette-surface",
    category: "Color aliases",
    description: "Internal surface under the current palette.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  ...[
    "background-luminance",
    "contrast-b",
    "contrast-g",
    "contrast-limit",
    "contrast-neutral",
    "contrast-r",
    "encoded-luminance",
    "hue-luminance",
    "hue-weight",
    "luminance",
    "neutral",
  ].map((name) =>
    createVariable({
      name: `--dn-color-palette-${name}`,
      category: "Color aliases",
      description: `Internal ${name.replaceAll("-", " ")} used to adjust palette text contrast.`,
      owner: "src/core/styles/internal.css",
      visibility: "internal",
    }),
  ),
  createVariable({
    name: "--dn-color-current-hue",
    category: "Color aliases",
    description: "Internal alias for the selected named hue.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  ...[
    "primary-strength",
    "muted-foreground",
    "tertiary-strength",
    "text-primary-strength",
    "text-tertiary-strength",
  ].map((name) =>
    createVariable({
      name: `--dn-emphasis-${name}`,
      category: "Emphasis aliases",
      description: `Internal inherited emphasis alias for ${name.replaceAll("-", " ")}.`,
      owner: "src/core/styles/emphasis.css",
      visibility: "internal",
    }),
  ),
  ...["current", "step-down"].map((context) =>
    createVariable({
      name: `--dn-color-text-${context}`,
      category: "Color aliases",
      description: `Internal inherited foreground alias for ${context.replaceAll("-", " ")} text.`,
      owner: "src/core/styles/internal.css",
      visibility: "internal",
    }),
  ),
  createVariable({
    name: "--dn-shadow-focus",
    category: "Effects",
    description:
      "Internal focus-ring shadow derived from the theme focus color.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  createVariable({
    name: "--dn-color-border-edge",
    category: "Color aliases",
    description: "Internal debug color for logical surface borders.",
    owner: "src/core/styles/debug.css",
    visibility: "internal",
  }),
  createVariable({
    name: "--dn-color-depth-current",
    category: "Color aliases",
    description: "Internal alias for the selected depth surface.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  createVariable({
    name: "--dn-color-depth-adjacent",
    category: "Color aliases",
    description:
      "Internal inherited alias for the depth adjacent to the current surface.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  ...densityPaletteChannels.map((channel) =>
    createVariable({
      name: `--dn-color-current-${channel}`,
      category: "Color aliases",
      description: `Internal ${channel} alias for the selected palette.`,
      owner: "src/core/styles/internal.css",
      visibility: "internal",
    }),
  ),
  ...densityPaletteChannels.map((channel) =>
    createVariable({
      name: `--dn-color-current-surface-${channel}`,
      category: "Color aliases",
      description: `Internal ${channel} alias for the selected palette and emphasis surface.`,
      owner: "src/core/styles/internal.css",
      visibility: "internal",
    }),
  ),
  ...paletteClickableEmphases.flatMap((emphasis) =>
    clickableStates.flatMap((state) =>
      clickableChannels.map((channel) =>
        createVariable({
          name: `--dn-color-current-clickable-${emphasis}-${state}-${channel}`,
          category: "Color aliases",
          description: `Internal ${channel} alias for the selected palette's ${emphasis} clickable in its ${state} state.`,
          owner: "src/core/styles/internal.css",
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
      owner: "src/core/styles/clickable.css",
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
      owner: "src/core/styles/typable.css",
      visibility: "internal",
    }),
  ),
);

// Debug fragments are internal text, not theme configuration.
const debugAttributeVariables = [
  "active",
  "align",
  "appearance",
  "author",
  "avatar-ring",
  "border",
  "button-square",
  "chart-color",
  "chart-mark",
  "chart-slice",
  "chart-spark",
  "choice-card",
  "choice-has-subtitle",
  "choice-has-title",
  "clickable",
  "color",
  "debug-mode",
  "depth",
  "dismissable",
  "dividers",
  "emphasis",
  "empty",
  "fade-direction",
  "field-control-align",
  "field-hint-placement",
  "field-orientation",
  "flex",
  "font-family",
  "gap",
  "hierarchy",
  "icon",
  "icon-only",
  "indicator-style",
  "justify",
  "layout",
  "legend-color",
  "legend-orientation",
  "mac-traffic-light",
  "mac-traffic-light-variant",
  "mac-traffic-lights-variant",
  "map-marker-label-position",
  "meter-amount",
  "meter-fill",
  "meter-orientation",
  "meter-segmented",
  "meter-separated",
  "meter-track",
  "navigation-variant",
  "orientation",
  "padding",
  "pagination-style",
  "pulse",
  "radius",
  "resize-rail-orientation",
  "reveal",
  "reveal-layout",
  "reveal-target",
  "row-action",
  "row-hover",
  "row-interactive",
  "semantic-surface",
  "separator-gap",
  "shadow",
  "show-indicator",
  "size",
  "thickness",
  "stat-value-group",
  "table-scroll",
  "table-vertical-align",
  "tabs-equal-width",
  "tabs-label-title",
  "tabs-style",
  "text-title",
  "text-wrap",
  "theme",
  "title-pair",
  "title-pair-subtitle",
  "title-pair-title",
  "toggle-square",
  "tree-row",
  "typable",
  "view-align-content",
  "view-grid-columns",
  "view-grid-rows",
  "view-height",
  "view-justify-items",
  "view-overflow",
  "view-overflow-x",
  "view-overflow-y",
  "window-action",
  "window-maximized",
  "window-os-controls",
  "wrap",
  "zebra",
].map((attribute) =>
  createVariable({
    name: `--dn-debug-attribute-${attribute}`,
    category: "Debug fragments",
    description: `Internal debug label fragment for data-dn-${attribute}.`,
    owner: "src/core/styles/debug.css",
    visibility: "internal",
  }),
);

export const densityVariables = Object.freeze([
  ...densityThemeVariables,
  ...densityGeneratedThemeVariables,
  ...internalSizeVariables,
  ...internalTokenVariables,
  ...clickableAliases,
  ...typableAliases,
  ...debugAttributeVariables,
]);

export const densityVariableNames = Object.freeze(
  densityVariables.map((variable) => variable.name),
);

export { densityThemeVariables, densityThemeVariableNames };
