/**
 * The public configuration contract for Density custom properties.
 *
 * CSS remains the source of each token's value. This registry owns the names
 * and documentation metadata shared by validation tooling and documentation.
 */
const buttonEmphases = ["primary", "secondary", "outline", "ghost"];
const buttonStates = [
  "normal",
  "hover",
  "active",
  "focus",
  "disabled",
  "selected",
  "selected-active",
];
const buttonChannels = ["background", "border", "icon", "text"];

const colorTokenNames = [
  "accent",
  "accent-active",
  "accent-hover",
  "border",
  "border-strong",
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
  "control-primary",
  "control-primary-active",
  "control-primary-hover",
  "debug",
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
  "surface",
  "surface-active",
  "surface-hover",
  "text",
  "text-inverted",
  "text-secondary",
];

const sizeTokenNames = [
  "2xs-font",
  "2xs-line",
  "3xl-font",
  "3xl-line",
  "2xl-font",
  "2xl-line",
  "control-font",
  "control-gap",
  "control-height",
  "control-line",
  "control-pad",
  "current-font",
  "current-line",
  "current-control-font",
  "current-control-gap",
  "current-control-height",
  "current-control-line",
  "step-down-font",
  "step-down-line",
  "step-down-control-font",
  "step-down-control-gap",
  "step-down-control-height",
  "step-down-control-line",
  "label-font",
  "label-line",
  "lg-font",
  "lg-line",
  "md-font",
  "md-line",
  "number-font",
  "number-line",
  "sm-font",
  "sm-line",
  "xl-font",
  "xl-line",
  "xs-font",
  "xs-line",
];

const toDescription = (name, subject) =>
  `${subject} ${name.replace(/^--dn-(?:color-|size-)?/, "").replaceAll("-", " ")}.`;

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
      owner: "src/colors.css",
      visibility: "public",
    }),
  ),
  ...buttonEmphases.flatMap((emphasis) =>
    buttonStates.flatMap((state) =>
      buttonChannels.map((channel) =>
        createVariable({
          name: `--dn-color-button-${emphasis}-${state}-${channel}`,
          category: "Button colors",
          description: `Configures the ${channel} color for ${emphasis} buttons in their ${state} state.`,
          owner: "src/colors.css",
          visibility: "public",
        }),
      ),
    ),
  ),
];

const foundationVariables = [
  ...sizeTokenNames.map((name) =>
    createVariable({
      name: `--dn-size-${name}`,
      category: "Sizing and typography",
      description: toDescription(`--dn-size-${name}`, "Configures the"),
      owner: "src/sizes.css",
      visibility: "public",
    }),
  ),
  createVariable({
    name: "--dn-font-family",
    category: "Typography",
    description: "Configures the interface font family.",
    owner: "src/tokens.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-font-family-mono",
    category: "Typography",
    description: "Configures the monospaced font family.",
    owner: "src/tokens.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-radius-control",
    category: "Shape",
    description: "Configures the control corner radius.",
    owner: "src/tokens.css",
    visibility: "public",
  }),
  createVariable({
    name: "--dn-shadow-focus",
    category: "Effects",
    description: "Configures the focus-ring shadow.",
    owner: "src/tokens.css",
    visibility: "public",
  }),
];

const buttonAliasStates = [
  "",
  "hover-",
  "active-",
  "focus-",
  "disabled-",
  "selected-",
  "selected-active-",
];
const buttonAliases = buttonAliasStates.flatMap((state) =>
  ["background", "border", "icon", "text"].map((channel) =>
    createVariable({
      name: `--dn-button-${state}${channel}`,
      category: "Button aliases",
      description: `Internal ${channel} alias for the button ${state ? state.slice(0, -1) : "default"} state.`,
      owner: "src/presentation-button.css",
      visibility: "internal",
    }),
  ),
);

const emphasisAliases = [
  "--dn-emphasis-content-color",
  "--dn-emphasis-input-background",
  "--dn-emphasis-input-border",
  "--dn-emphasis-label-color",
  "--dn-emphasis-pill-background",
  "--dn-emphasis-pill-border",
  "--dn-emphasis-pill-color",
].map((name) =>
  createVariable({
    name,
    category: "Emphasis aliases",
    description: `Internal inherited emphasis alias for ${name.slice("--dn-emphasis-".length).replaceAll("-", " ")}.`,
    owner: "src/presentation-*.css",
    visibility: "internal",
  }),
);

export const densityVariables = Object.freeze([
  ...colorVariables,
  ...foundationVariables,
  ...buttonAliases,
  ...emphasisAliases,
]);

export const densityVariableNames = Object.freeze(
  densityVariables.map((variable) => variable.name),
);
