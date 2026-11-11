import {
  densityThemeVariables,
  densityThemeVariableNames,
} from "../theme/index.mjs";
import { densityDepthStripeVariableNames } from "../theme/depths.mjs";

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
const paletteColorChannels = ["background", "border", "foreground"];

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
    name: "--dn-layout-gap",
    category: "Layout aliases",
    description: "Internal alias for the explicit layout gap.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  createVariable({
    name: "--dn-color-current-background-default",
    category: "Color aliases",
    description:
      "Internal fallback for a palette without an authored background.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  createVariable({
    name: "--dn-color-current-hue",
    category: "Color aliases",
    description: "Internal alias for the selected named hue.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  ...["primary-strength", "muted-foreground"].map((name) =>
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
    name: "--dn-color-depth-current",
    category: "Color aliases",
    description: "Internal alias for the selected depth surface.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  ...densityDepthStripeVariableNames.map((name) =>
    createVariable({
      name,
      category: "Color aliases",
      description: "Optional theme override for the stripe on a depth surface.",
      owner: "src/core/styles/internal.css",
      visibility: "internal",
    }),
  ),
  createVariable({
    name: "--dn-color-depth-adjacent",
    category: "Color aliases",
    description:
      "Internal inherited alias for the depth adjacent to the current surface.",
    owner: "src/core/styles/internal.css",
    visibility: "internal",
  }),
  ...paletteColorChannels.map((channel) =>
    createVariable({
      name: `--dn-color-current-${channel}`,
      category: "Color aliases",
      description: `Internal ${channel} alias for the selected palette.`,
      owner: "src/core/styles/internal.css",
      visibility: "internal",
    }),
  ),
  ...paletteColorChannels.map((channel) =>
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

const clickableGhostForeground = createVariable({
  name: "--dn-clickable-ghost-tier-foreground",
  category: "Button aliases",
  description: "Internal foreground alias for the current ghost emphasis.",
  owner: "src/core/styles/clickable.css",
  visibility: "internal",
});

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

export const densityVariables = Object.freeze([
  ...densityThemeVariables,
  ...internalSizeVariables,
  ...internalTokenVariables,
  ...clickableAliases,
  clickableGhostForeground,
  ...typableAliases,
]);

export const densityVariableNames = Object.freeze(
  densityVariables.map((variable) => variable.name),
);

export { densityThemeVariables, densityThemeVariableNames };
