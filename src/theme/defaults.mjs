import { densityDepthStripeVariableNames } from "./depths.mjs";
import { densityThemeVariables } from "./index.mjs";

// Depth stripe fallbacks resolve at their point of use in Core's depth rules.
export const densityScopedColorDefaults = densityThemeVariables.filter(
  ({ name, fallbackTo }) =>
    fallbackTo && !densityDepthStripeVariableNames.includes(name),
);
