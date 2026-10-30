/**
 * Creates repeatable chart data for examples without depending on runtime data.
 */
export function createRandom(seed) {
  let randomState = seed >>> 0;

  return () => {
    randomState += 0x6d2b79f5;
    let mixedState = randomState;
    mixedState = Math.imul(mixedState ^ (mixedState >>> 15), mixedState | 1);
    mixedState ^=
      mixedState + Math.imul(mixedState ^ (mixedState >>> 7), mixedState | 61);

    return ((mixedState ^ (mixedState >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateTrendSeries({
  startValue,
  endValue,
  pointCount,
  seed,
  volatility,
}) {
  if (pointCount === 0) return [];
  if (pointCount === 1) return [Number(startValue.toFixed(1))];

  const random = createRandom(seed);
  const shocks = Array.from({ length: pointCount - 1 }, () => random() * 2 - 1);
  const averageShock =
    shocks.reduce((total, shock) => total + shock, 0) / shocks.length;
  const trendPerPoint = Math.log(endValue / startValue) / (pointCount - 1);
  let currentValue = startValue;

  return Array.from({ length: pointCount }, (_, index) => {
    if (index > 0) {
      currentValue *= Math.exp(
        trendPerPoint + (shocks[index - 1] - averageShock) * volatility,
      );
    }

    return Number(
      (index === pointCount - 1 ? endValue : currentValue).toFixed(1),
    );
  });
}

export function formatSessionLabel(index, minutesPerPoint = 2) {
  const sessionMinute = 9 * 60 + 30 + index * minutesPerPoint;
  return `${Math.floor(sessionMinute / 60)}:${String(sessionMinute % 60).padStart(2, "0")}`;
}

export function toCartesianSeries(values, labelForIndex) {
  return values.map((value, index) => ({
    label: labelForIndex(index),
    x: index,
    y: value,
  }));
}

export function hashSeed(value) {
  return [...value].reduce(
    (seed, character) => Math.imul(seed ^ character.charCodeAt(0), 16777619),
    2166136261,
  );
}
