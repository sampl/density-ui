import { useEffect, useState } from "react";

import asterLabsPriceSeries from "../../data/aster-labs-price-series.json";
import asterLabsVolumeSeries from "../../data/aster-labs-volume-series.json";
import watchList from "./data/stock-watch-list.json";
import tickerSparklines from "./data/ticker-sparklines.json";

const tickerSparklineData: Record<
  string,
  Array<{ label: string; x: number; y: number }>
> = tickerSparklines;

const initialSnapshot = {
  stocks: watchList.map(({ symbol, name, price, change }) => {
    const startingPriceCents = Math.round(
      Number(price.slice(1).replaceAll(",", "")) * 100,
    );

    return {
      symbol,
      name,
      change,
      startingPriceCents,
      priceCents: startingPriceCents,
      sparkline: tickerSparklineData[symbol],
    };
  }),
  priceSeries: asterLabsPriceSeries,
  volumeSeries: asterLabsVolumeSeries,
};

type TradingSnapshot = typeof initialSnapshot;

function advanceTradingSnapshot(
  previous: TradingSnapshot,
  priceSamples: number[],
  volumeSample: number,
): TradingSnapshot {
  const stocks = previous.stocks.map((stock, index) => {
    const step = (priceSamples[index] * 2 - 1) * 0.005;
    const priceCents = Math.max(1, Math.round(stock.priceCents * (1 + step)));
    const x = stock.sparkline[stock.sparkline.length - 1].x + 1;

    return {
      ...stock,
      priceCents,
      sparkline: [
        ...stock.sparkline.slice(1),
        {
          label: String(x + 1),
          x,
          y: (priceCents / stock.startingPriceCents) * 100,
        },
      ],
    };
  });
  const x = previous.priceSeries[previous.priceSeries.length - 1].x + 1;
  // Continue the seed data's two-minute sampling from 9:30.
  const minute = (9 * 60 + 30 + x * 2) % (24 * 60);
  const label = `${Math.floor(minute / 60)}:${String(minute % 60).padStart(2, "0")}`;

  return {
    stocks,
    priceSeries: [
      ...previous.priceSeries.slice(1),
      { label, x, y: stocks[0].priceCents / 100 },
    ],
    volumeSeries: [
      ...previous.volumeSeries.slice(1),
      { label, value: 100 + Math.floor(volumeSample * 371) },
    ],
  };
}

export function useTradingSimulation(enabled: boolean) {
  const [snapshot, setSnapshot] = useState(initialSnapshot);

  useEffect(() => {
    if (!enabled) return;

    const intervalId = window.setInterval(() => {
      // Sample outside the state updater so a React retry uses the same tick.
      const priceSamples = initialSnapshot.stocks.map(() => Math.random());
      const volumeSample = Math.random();
      setSnapshot((previous) =>
        advanceTradingSnapshot(previous, priceSamples, volumeSample),
      );
    }, 3000);
    return () => window.clearInterval(intervalId);
  }, [enabled]);

  return snapshot;
}
