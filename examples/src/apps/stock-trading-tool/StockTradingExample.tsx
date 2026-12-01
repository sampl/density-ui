import {
  AreaChart,
  BarChart,
  Button,
  ButtonGroup,
  Fade,
  InfoHover,
  LineChart,
  Marquee,
  Text,
  Navigation,
  Stat,
  Table,
  View,
} from "density-ui/react";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";

import watchList from "./data/stock-watch-list.json";
import "../example-app-root.css";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import { useTradingSimulation } from "./useTradingSimulation";
import "./stock-trading.css";

const enableTradingSimulation = false;

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const tickerItems = watchList.map(({ symbol, price, change }) => (
  <View
    key={symbol}
    align="center"
    flex="fixed"
    orientation="horizontal"
    padding="none"
    width="auto"
  >
    <Text size="sm">{symbol}</Text>
    <Stat size="sm" monospace value={price} />
    <Stat
      size="sm"
      monospace
      color={change.startsWith("+") ? "success" : "destructive"}
      value={change}
    />
  </View>
));

const watchListColumns = [
  { key: "symbol", header: "Symbol" },
  { key: "company", header: "Company" },
  { key: "price", header: "Price" },
  { key: "trend", header: "Trend" },
  { key: "change", header: "Change" },
];

const featuredArticle = {
  headline: "Aster expands data center routing deal",
  minutesAgo: 1,
  source: "Market desk",
  body: "Aster Labs shares moved higher in early trading after announcing a three-year routing contract with a major cloud infrastructure buyer. Analysts cited improving margins and stronger recurring revenue visibility.",
};

const marketNews = [
  featuredArticle,
  { headline: "Quartz lifts its annual outlook", minutesAgo: 12 },
  { headline: "Vale Freight opens a new rail hub", minutesAgo: 28 },
  { headline: "Harbor Bank reports higher deposits", minutesAgo: 55 },
  { headline: "Helio wins a utility storage contract", minutesAgo: 60 },
  { headline: "Bolt Robotics expands its service network", minutesAgo: 120 },
  { headline: "Metro Grid starts its transmission upgrade", minutesAgo: 240 },
  { headline: "Atlas Network adds a regional fiber route", minutesAgo: 420 },
];

const marketNewsColumns = [
  { key: "headline", header: "Headline" },
  { key: "time", header: "Time" },
];

function formatNewsAge(minutesAgo: number) {
  return minutesAgo < 60
    ? `${minutesAgo}m ago`
    : `${Math.floor(minutesAgo / 60)}h ago`;
}

const marketNewsRows = marketNews.map(({ headline, minutesAgo }) => ({
  headline,
  time: (
    <Stat
      color={minutesAgo < 60 ? "success" : undefined}
      value={formatNewsAge(minutesAgo)}
    />
  ),
}));

function MarketNews() {
  return (
    <View
      role="region"
      aria-label="Market news"
      layout="grid"
      columns={2}
      padding="none"
      gap="none"
      rows={["fill"]}
    >
      <View
        border={["block-start", "block-end", "inline-start", "inline-end"]}
        depth={1}
        padding="none"
      >
        <Table
          columns={marketNewsColumns}
          rows={marketNewsRows}
          radius="none"
          size="sm"
          dividers
          hover
        />
      </View>
      <View
        padding="md"
        role="article"
        aria-label="Featured market news article"
        className="stock-trading-article"
        overflow="clip"
        border={["block-start", "block-end", "inline-start", "inline-end"]}
        depth={1}
      >
        <View padding="none" gap="xs" size="sm">
          <Text as="h2" title>
            {featuredArticle.headline}
          </Text>
          <Text emphasis="tertiary">
            {featuredArticle.source} ·{" "}
            {formatNewsAge(featuredArticle.minutesAgo)}
          </Text>
          <Text as="p" emphasis="secondary">
            {featuredArticle.body}
          </Text>
        </View>
        <Fade
          depth={1}
          direction="fade-out-bottom"
          size="7rem"
          className="stock-trading-article-fade"
        >
          <Button type="button" emphasis="secondary" size="sm">
            Read more
          </Button>
        </Fade>
      </View>
    </View>
  );
}

const terminalTabs = [
  { id: "overview", label: "Overview" },
  { id: "orders", label: "Orders" },
  { id: "portfolio", label: "Portfolio" },
  { id: "alerts", label: "Alerts" },
];

function useChartHeight(fallbackHeight: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(fallbackHeight);

  useEffect(() => {
    const plot = ref.current;
    if (!plot || typeof ResizeObserver === "undefined") return;

    // The chart needs a numeric height to lay out its axes and marks.
    const observer = new ResizeObserver(([entry]) => {
      const plotHeight = entry?.contentRect.height;
      if (plotHeight !== undefined && Number.isFinite(plotHeight)) {
        setHeight(Math.max(1, Math.floor(plotHeight)));
      }
    });
    observer.observe(plot);
    return () => observer.disconnect();
  }, []);

  return { ref, height };
}

export default function StockTradingExample() {
  const watchListId = useId();
  const [{ "watch-list": watchListWidth }, setPaneSize] =
    useExamplePaneSizes("stock-trading-tool");
  const pricePlot = useChartHeight(280);
  const volumePlot = useChartHeight(80);
  const { stocks, priceSeries, volumeSeries } = useTradingSimulation(
    enableTradingSimulation,
  );
  const [asterLabs] = stocks;
  const watchListRows = stocks.map(
    ({ symbol, name, priceCents, sparkline, change }) => {
      const isGain = change.startsWith("+");

      return {
        symbol: <Text>{symbol}</Text>,
        company: <Text>{name}</Text>,
        price: (
          <Stat
            monospace
            size="sm"
            value={priceFormatter.format(priceCents / 100)}
          />
        ),
        trend: (
          <View className="stock-trading-sparkline" padding="none">
            <LineChart
              aria-label={`${symbol} intraday trend`}
              color={isGain ? "positive" : "negative"}
              data={sparkline}
              padding="none"
              spark
              yDomain="data"
            />
          </View>
        ),
        change: (
          <Stat
            color={isGain ? "success" : "destructive"}
            monospace
            size="sm"
            value={change}
          />
        ),
      };
    },
  );

  return (
    <View
      role="region"
      layout="grid"
      columns={1}
      padding="none"
      gap="none"
      className="example-app-root stock-trading"
      rows={["auto", "auto", "fill", "auto"]}
      overflow="clip"
      aria-label="Trading terminal example"
      depth={0}
    >
      <View border="border" depth={0} padding="none">
        <Marquee
          aria-label="Stock ticker"
          className="stock-trading-ticker"
          gap="3xl"
          speed={40}
        >
          {tickerItems}
        </Marquee>
      </View>
      {/* eslint-disable-next-line examples/no-layout-html-elements -- Keep the ticker and toolbar inside the native page header. */}
      <header>
        <View
          padding="md"
          aria-label="Trading toolbar"
          className="stock-trading-toolbar"
          depth={0}
          size="sm"
          orientation="horizontal"
          align="center"
          justify="between"
          border={["block-start", "block-end", "inline-start", "inline-end"]}
          gap="xl"
        >
          <Navigation
            aria-label="Terminal navigation"
            activeId="overview"
            items={terminalTabs}
          />
          <View
            className="example-bar-group"
            orientation="horizontal"
            align="center"
            gap="md"
            padding="none"
          >
            <Button
              type="button"
              size="sm"
              appearance="ghost"
              emphasis="primary"
            >
              Export
            </Button>
            <Button
              type="button"
              size="sm"
              appearance="ghost"
              emphasis="primary"
            >
              Deposit
            </Button>
            <Button type="button" size="sm" emphasis="primary">
              New order
            </Button>
          </View>
        </View>
      </header>
      <View
        layout="grid"
        padding="none"
        gap="none"
        // eslint-disable-next-line examples/no-raw-styles -- Pass the saved watch list width to the responsive workspace grid.
        style={
          {
            "--stock-watch-list-width":
              watchListWidth === undefined ? undefined : `${watchListWidth}px`,
          } as CSSProperties
        }
        className="stock-trading-workspace"
        rows={["fill"]}
        overflow="clip"
      >
        <View
          id={watchListId}
          aria-label="Watch list"
          border="border"
          depth={1}
          padding="none"
          role="complementary"
        >
          <Table
            className="stock-trading-watch-list-content"
            columns={watchListColumns}
            rows={watchListRows}
            isRowActive={(_, index) =>
              stocks[index].symbol === asterLabs.symbol
            }
            size="sm"
            dividers
            hover
            padding="md"
          />
        </View>
        <ExampleResizeRail
          label="Resize watch list"
          controls={watchListId}
          orientation="vertical"
          controlledSide="before"
          minRem={12}
          otherMinRem={20}
          onResize={(width) => setPaneSize("watch-list", width)}
        />
        <View
          role="main"
          depth={-1}
          layout="grid"
          padding="none"
          gap="none"
          className="stock-trading-main"
        >
          <View
            padding="md"
            gap="none"
            className="stock-trading-chart-card"
            overflow="clip"
            aria-label="Aster Labs price chart"
            border="border"
            depth={-1}
          >
            <View
              layout="grid"
              padding="none"
              rows={["auto", "fill"]}
              flex="grow"
            >
              <View
                layout="flex"
                orientation="horizontal"
                align="start"
                justify="between"
                gap="3xl"
                padding="none"
                className="stock-trading-chart-header"
              >
                <View
                  className="stock-trading-company-actions"
                  orientation="horizontal"
                  align="center"
                  gap="md"
                  padding="none"
                  wrap
                >
                  <View
                    className="stock-trading-company-identity"
                    gap="2xs"
                    padding="none"
                  >
                    <Text size="lg" title>
                      {asterLabs.name}
                    </Text>
                    <Text emphasis="secondary" fontFamily="mono" size="sm">
                      {asterLabs.symbol}
                    </Text>
                  </View>
                  <ButtonGroup aria-label="Aster Labs orders" size="sm">
                    <Button
                      type="button"
                      appearance="outline"
                      emphasis="primary"
                    >
                      Buy
                    </Button>
                    <Button
                      type="button"
                      appearance="outline"
                      emphasis="primary"
                    >
                      Sell
                    </Button>
                  </ButtonGroup>
                </View>
                <View align="end" gap="2xs" padding="none" width="auto">
                  <Stat
                    color="success"
                    monospace
                    size="sm"
                    label="Today"
                    value="+2.56"
                    unit="%"
                  />
                  <Stat
                    monospace
                    size="3xl"
                    value={priceFormatter.format(asterLabs.priceCents / 100)}
                  />
                </View>
              </View>
              <View
                layout="grid"
                gap="xl"
                padding="none"
                className="stock-trading-chart-stack"
              >
                <View ref={pricePlot.ref} padding="none">
                  <AreaChart
                    aria-label="Aster Labs intraday price"
                    color="positive"
                    data={priceSeries}
                    animate
                    size="xs"
                    emphasis="secondary"
                    height={pricePlot.height}
                    padding="none"
                    yDomain="data"
                  />
                </View>
                <View ref={volumePlot.ref} padding="none">
                  <BarChart
                    aria-label="Aster Labs intraday volume"
                    color="chart-2"
                    data={volumeSeries}
                    animate
                    height={volumePlot.height}
                    padding="none"
                    showXAxisLabels={false}
                    size="xs"
                    emphasis="secondary"
                  />
                </View>
              </View>
            </View>
            <Fade depth={-1} direction="fade-out-bottom" />
          </View>
          <MarketNews />
        </View>
      </View>
      <View depth={0} padding="none" border="border" emphasis="tertiary">
        <View
          padding="md"
          aria-label="Trading status"
          className="example-centered-bar stock-trading-toolbar"
          size="sm"
          border="none"
          layout="grid"
          orientation="horizontal"
          align="center"
          gap="none"
        >
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
          >
            <Text size="xs">Connected</Text>
            <InfoHover
              aria-label="About connection status"
              tooltip="This demo uses fictional market data. No live trading service is connected."
              size="2xs"
            />
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
          >
            <Stat
              monospace
              size="sm"
              label="NYSE delayed"
              value="15"
              unit="ms"
            />
            <Stat monospace size="sm" label="Buying power" value="$48,120" />
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
          >
            <Stat monospace size="sm" label="Risk usage" value="31" unit="%" />
          </View>
        </View>
      </View>
    </View>
  );
}
