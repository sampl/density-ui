import { densityDepthStripeVariableNames } from "./depths.mjs";
import { densityThemeVariables } from "./index.mjs";

// Depth stripe fallbacks resolve at their point of use in Core's depth rules.
export const densityScopedColorDefaults = densityThemeVariables.filter(
  ({ name, fallbackTo, valueType }) =>
    valueType === "color" &&
    fallbackTo &&
    !densityDepthStripeVariableNames.includes(name),
);

export const densityScopedEffectDefaults = densityThemeVariables.filter(
  ({ valueType }) =>
    valueType === "background-image" || valueType === "shadow-list",
);
