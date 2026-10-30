import assert from "node:assert/strict";
import { test } from "vitest";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { generateTrendSeries } from "./chartDataGenerator.mjs";

const dataPath = (fileName) =>
  fileURLToPath(new URL(`./${fileName}`, import.meta.url));
const primaryFiles = [
  "aster-labs-price-series.json",
  "aster-labs-volume-series.json",
  "requests-series.json",
  "p95-latency-series.json",
];
const watchListSymbols = [
  "ASTER",
  "NORTH",
  "HELIO",
  "METRO",
  "VTR",
  "ORBIT",
  "CIVIC",
  "VALE",
  "QUARTZ",
  "TIDE",
  "KERNEL",
  "EMBER",
  "BOLT",
  "PRISM",
  "FORGE",
  "RIDGE",
  "LUMEN",
  "AXIS",
  "NOVA",
  "FIELD",
  "CROWN",
  "MESA",
  "SPARK",
  "HARBOR",
  "ATLAS",
  "PULSE",
];

async function readJson(fileName) {
  return JSON.parse(await readFile(dataPath(fileName), "utf8"));
}

test("trend generation is stable for a given seed", () => {
  const options = {
    startValue: 80,
    endValue: 84,
    pointCount: 24,
    seed: 9304,
    volatility: 0.01,
  };

  assert.deepEqual(generateTrendSeries(options), generateTrendSeries(options));
});

test("primary example charts commit at least 200 deterministic data points", async () => {
  const series = await Promise.all(primaryFiles.map(readJson));
  for (const chartData of series) {
    assert.ok(chartData.length >= 200);
  }
});

test("every watch list ticker has valid sparkline data", async () => {
  const tickerSparklines = await readJson("ticker-sparklines.json");
  assert.deepEqual(
    Object.keys(tickerSparklines).sort(),
    [...watchListSymbols].sort(),
  );
  for (const symbol of watchListSymbols) {
    const data = tickerSparklines[symbol];
    assert.ok(data.length > 1);
    assert.ok(
      data.every(({ x, y }) => Number.isFinite(x) && Number.isFinite(y)),
    );
  }
});
