export const densityDepths = Object.freeze([-2, -1, 0, 1, 2]);

export const densityDepthStripeFallbacks = Object.freeze(
  Object.fromEntries([
    [-2, -1],
    [-1, 0],
    [0, -1],
    [1, 0],
    [2, 1],
  ]),
);

export const densityDepthStripeVariableNames = Object.freeze(
  densityDepths.map((depth) => `--dn-color-depth-stripe-${depth}`),
);

const depthColorNames = new Set(
  densityDepths.map((depth) => `--dn-color-depth-${depth}`),
);

export const readDepthColorReference = (value) => {
  const clean = value.replace(/\/\*[\s\S]*?\*\//g, "").trim();
  const reference = /^var\(\s*(--[A-Za-z0-9_-]+)\s*\)$/i.exec(clean)?.[1];
  return depthColorNames.has(reference) ? reference : undefined;
};
