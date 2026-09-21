import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import {
  createRandom,
  formatSessionLabel,
  generateTrendSeries,
  hashSeed,
  toCartesianSeries,
} from "../src/data/chartDataGenerator.mjs";

const dataDirectory = fileURLToPath(new URL("../src/data/", import.meta.url));
const PRIMARY_POINT_COUNT = 240;

const tickerChanges = {
  ASTER: 1.4,
  NORTH: -0.6,
  HELIO: 2.1,
  METRO: 0.8,
  VTR: -1.1,
  ORBIT: 0.3,
  CIVIC: -0.4,
  VALE: 1,
  QUARTZ: 3.8,
  TIDE: -2.7,
  KERNEL: 0.9,
  EMBER: -1.8,
  BOLT: 4.2,
  PRISM: -0.9,
  FORGE: 1.7,
  RIDGE: -0.3,
  LUMEN: 2.6,
  AXIS: -1.4,
  NOVA: 0.5,
  FIELD: -0.8,
  CROWN: 3.1,
  MESA: -2.2,
  SPARK: 5.4,
  HARBOR: 0.2,
  ATLAS: -0.5,
  PULSE: 1.9,
};

const priceSeries = toCartesianSeries(
  generateTrendSeries({
    startValue: 178.8,
    endValue: 184.2,
    pointCount: PRIMARY_POINT_COUNT,
    seed: 2389,
    volatility: 0.006,
  }),
  (index) => formatSessionLabel(index),
);

const volumeRandom = createRandom(9128);
const volumeSeries = Array.from({ length: PRIMARY_POINT_COUNT }, (_, index) => {
  const openingBurst = 1 + 1.2 * Math.exp(-index / 18);
  const closingBurst = 1 + 0.8 * Math.exp(-(PRIMARY_POINT_COUNT - index) / 22);
  const cycle =
    0.72 + 0.28 * Math.sin((index / PRIMARY_POINT_COUNT) * Math.PI * 5) ** 2;
  return {
    label: formatSessionLabel(index),
    value: Math.round(
      (120 + volumeRandom() * 210) * openingBurst * closingBurst * cycle,
    ),
  };
});

const requestsSeries = toCartesianSeries(
  Array.from({ length: PRIMARY_POINT_COUNT }, (_, index) => {
    const random = createRandom(4261 + index)();
    return Math.round(
      17400 + index * 5 + Math.sin(index / 17) * 920 + (random - 0.5) * 460,
    );
  }),
  (index) => `${index - PRIMARY_POINT_COUNT + 1}m`,
);

const latencySeries = toCartesianSeries(
  Array.from({ length: PRIMARY_POINT_COUNT }, (_, index) => {
    const random = createRandom(8031 + index)();
    const incident =
      index > 112 && index < 145
        ? 28 * Math.sin(((index - 112) / 33) * Math.PI)
        : 0;
    return Number(
      (126 + Math.sin(index / 13) * 9 + incident + (random - 0.5) * 7).toFixed(
        1,
      ),
    );
  }),
  (index) => `${index - PRIMARY_POINT_COUNT + 1}m`,
);

const tickerSparklines = Object.fromEntries(
  Object.entries(tickerChanges).map(([symbol, change]) => {
    const endValue = 100;
    const startValue = endValue / (1 + change / 100);
    return [
      symbol,
      toCartesianSeries(
        generateTrendSeries({
          startValue,
          endValue,
          pointCount: 24,
          seed: hashSeed(symbol),
          volatility: 0.018,
        }),
        (index) => `${index + 1}`,
      ),
    ];
  }),
);

const telemetryLatencyBands = [
  { center: 86, offsets: [-8, -5, -3, -1, 1, 3, 5, 8] },
  { center: 112, offsets: [-11, -8, -6, -4, -2, 0, 2, 4, 6, 8, 11] },
  { center: 138, offsets: [-9, -6, -4, -2, 0, 2, 4, 6, 9] },
  { center: 192, offsets: [-7, -3, 0, 4, 8] },
  { center: 318, offsets: [-12, 5, 23] },
  { center: 466, offsets: [0, 37] },
];
const transitCadences = [
  { label: "Infrared", offsets: [0.12, -0.08, 0.06] },
  { label: "Visible", offsets: [-0.04, 0.09, -0.11] },
  { label: "Ultraviolet", offsets: [0.07, -0.05, 0.03] },
];
const transitBrightnessByHour = [
  { hour: -6, brightness: 100 },
  { hour: -5, brightness: 100.1 },
  { hour: -4, brightness: 99.9 },
  { hour: -3, brightness: 99.8 },
  { hour: -2, brightness: 98.7 },
  { hour: -1, brightness: 97.3 },
  { hour: 0, brightness: 96.8 },
  { hour: 1, brightness: 97.4 },
  { hour: 2, brightness: 98.8 },
  { hour: 3, brightness: 99.7 },
  { hour: 4, brightness: 100 },
  { hour: 5, brightness: 100.1 },
  { hour: 6, brightness: 99.9 },
];
const scientificChartData = {
  telemetryLatencySamples: telemetryLatencyBands.flatMap(
    ({ center, offsets }) => offsets.map((offset) => center + offset),
  ),
  exoplanetTransitObservations: transitBrightnessByHour.flatMap(
    ({ hour, brightness }, hourIndex) =>
      transitCadences.map(({ label, offsets }, cadenceIndex) => ({
        x: Number((hour + (cadenceIndex - 1) * 0.16).toFixed(2)),
        y: Number(
          (brightness + offsets[hourIndex % offsets.length]).toFixed(2),
        ),
        label: `${label} observation at ${hour} hours`,
      })),
  ),
};

const outputs = {
  "aster-labs-price-series.json": priceSeries,
  "aster-labs-volume-series.json": volumeSeries,
  "requests-series.json": requestsSeries,
  "p95-latency-series.json": latencySeries,
  "ticker-sparklines.json": tickerSparklines,
  "scientific-chart-data.json": scientificChartData,
};

await mkdir(dataDirectory, { recursive: true });
await Promise.all(
  Object.entries(outputs).map(([fileName, data]) =>
    writeFile(
      fileURLToPath(new URL(`../src/data/${fileName}`, import.meta.url)),
      `${JSON.stringify(data, null, 2)}\n`,
    ),
  ),
);
