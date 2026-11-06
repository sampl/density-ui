// Colors are resolved to sRGB before evaluating declared token relationships.
const composite = (foreground, background) => {
  const alpha = foreground[3] + background[3] * (1 - foreground[3]);
  if (alpha === 0) return [0, 0, 0, 0];
  return [0, 1, 2]
    .map(
      (index) =>
        (foreground[index] * foreground[3] +
          background[index] * background[3] * (1 - foreground[3])) /
        alpha,
    )
    .concat(alpha);
};

const luminance = (color) =>
  color
    .slice(0, 3)
    .map((channel) => {
      const value = Math.min(255, Math.max(0, channel)) / 255;
      return value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    })
    .reduce(
      (sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index],
      0,
    );

export const contrastRatio = (foreground, background, backdrop) => {
  if (background[3] < 1) {
    if (!backdrop || backdrop[3] < 1) return null;
    background = composite(background, backdrop);
  }
  const renderedForeground = composite(foreground, background);
  const first = luminance(renderedForeground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};
