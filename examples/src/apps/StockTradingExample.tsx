import {
  AreaChart,
  BarChart,
  Button,
  Fade,
  Input,
  LineChart,
  Marquee,
  Text,
  Navigation,
  Panel,
  Stat,
  Table,
  Toolbar,
  View,
} from "density-ui/react";
import {
  Bell,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ClipboardList,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import asterLabsPriceSeries from "../data/aster-labs-price-series.json";
import asterLabsVolumeSeries from "../data/aster-labs-volume-series.json";
import tickerSparklines from "../data/ticker-sparklines.json";
import "./example-app-root.css";
import "./stock-trading.css";

const tickerSparklineData: Record<
  string,
  Array<{ label: string; x: number; y: number }>
> = tickerSparklines;

const asterLabs = {
  symbol: "ASTER",
  name: "Aster Labs",
  price: "$184.20",
  change: "+1.4%",
};

const watchList = [
  asterLabs,
  { symbol: "NORTH", name: "North star", price: "$93.18", change: "-0.6%" },
  { symbol: "HELIO", name: "Helio", price: "$41.77", change: "+2.1%" },
  { symbol: "METRO", name: "Metro grid", price: "$81.00", change: "+0.8%" },
  { symbol: "VTR", name: "Venture", price: "$22.64", change: "-1.1%" },
  { symbol: "ORBIT", name: "Orbit systems", price: "$58.09", change: "+0.3%" },
  { symbol: "CIVIC", name: "Civic energy", price: "$37.46", change: "-0.4%" },
  { symbol: "VALE", name: "Vale freight", price: "$116.72", change: "+1.0%" },
  {
    symbol: "QUARTZ",
    name: "Quartz compute",
    price: "$72.34",
    change: "+3.8%",
  },
  { symbol: "TIDE", name: "Tide finance", price: "$28.91", change: "-2.7%" },
  { symbol: "KERNEL", name: "Kernel cloud", price: "$149.08", change: "+0.9%" },
  { symbol: "EMBER", name: "Ember grid", price: "$52.66", change: "-1.8%" },
  { symbol: "BOLT", name: "Bolt robotics", price: "$19.42", change: "+4.2%" },
  { symbol: "PRISM", name: "Prism media", price: "$104.55", change: "-0.9%" },
  { symbol: "FORGE", name: "Forge metals", price: "$66.17", change: "+1.7%" },
  {
    symbol: "RIDGE",
    name: "Ridge logistics",
    price: "$88.03",
    change: "-0.3%",
  },
  { symbol: "LUMEN", name: "Lumen transit", price: "$31.84", change: "+2.6%" },
  { symbol: "AXIS", name: "Axis health", price: "$121.39", change: "-1.4%" },
  { symbol: "NOVA", name: "Nova security", price: "$73.92", change: "+0.5%" },
  { symbol: "FIELD", name: "Field foods", price: "$44.08", change: "-0.8%" },
  { symbol: "CROWN", name: "Crown compute", price: "$211.63", change: "+3.1%" },
  { symbol: "MESA", name: "Mesa housing", price: "$56.74", change: "-2.2%" },
  { symbol: "SPARK", name: "Spark motors", price: "$18.66", change: "+5.4%" },
  { symbol: "HARBOR", name: "Harbor bank", price: "$97.25", change: "+0.2%" },
  { symbol: "ATLAS", name: "Atlas network", price: "$138.47", change: "-0.5%" },
  { symbol: "PULSE", name: "Pulse devices", price: "$64.13", change: "+1.9%" },
];

const watchListColumns = [
  { key: "symbol", header: "Symbol" },
  { key: "company", header: "Company" },
  { key: "price", header: "Price" },
  { key: "trend", header: "Trend" },
  { key: "change", header: "Change" },
];

const watchListRows = watchList.map(({ symbol, name, price, change }) => {
  const isGain = change.startsWith("+");

  return {
    symbol: (
      <Text aria-current={symbol === asterLabs.symbol ? true : undefined}>
        {symbol}
      </Text>
    ),
    company: <Text>{name}</Text>,
    price: <Stat monospace size="sm" value={price} />,
    trend: (
      <View className="stock-trading-sparkline" padding={false}>
        <LineChart
          aria-label={`${symbol} intraday trend`}
          color={isGain ? "positive" : "negative"}
          data={tickerSparklineData[symbol]}
          padding={false}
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
});

const terminalTabs = [
  {
    id: "overview",
    label: "Overview",
    childrenStart: (
      <ChartNoAxesCombined aria-hidden="true" size={14} strokeWidth={1.75} />
    ),
  },
  {
    id: "orders",
    label: "Orders",
    childrenStart: (
      <ClipboardList aria-hidden="true" size={14} strokeWidth={1.75} />
    ),
  },
  {
    id: "portfolio",
    label: "Portfolio",
    childrenStart: (
      <BriefcaseBusiness aria-hidden="true" size={14} strokeWidth={1.75} />
    ),
  },
  {
    id: "alerts",
    label: "Alerts",
    childrenStart: <Bell aria-hidden="true" size={14} strokeWidth={1.75} />,
  },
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
  const pricePlot = useChartHeight(280);
  const volumePlot = useChartHeight(80);

  return (
    <View
      role="region"
      layout="grid"
      padding={false}
      gap="none"
      className="example-app-root stock-trading"
      aria-label="Trading terminal example"
      depth={0}
    >
      <Panel border="border" depth={0} padding={false}>
        <Marquee
          aria-label="Stock ticker"
          className="stock-trading-ticker"
          speed={40}
        >
          {watchList.map(({ symbol, price, change }) => (
            <span key={symbol} className="stock-trading-ticker-item">
              <Text size="sm">{symbol}</Text>
              <Stat size="sm" monospace value={price} />
              <Stat
                size="sm"
                monospace
                color={change.startsWith("+") ? "success" : "destructive"}
                value={change}
              />
            </span>
          ))}
        </Marquee>
      </Panel>
      <header>
        <Toolbar
          aria-label="Trading toolbar"
          className="stock-trading-toolbar"
          border="border"
          depth={0}
          size="sm"
          childrenStart={
            <Navigation
              aria-label="Terminal navigation"
              activeId="overview"
              items={terminalTabs}
            />
          }
          childrenEnd={
            <>
              <Button type="button" size="sm" emphasis="ghost-primary">
                Export
              </Button>
              <Button type="button" size="sm" emphasis="ghost-primary">
                Deposit
              </Button>
              <Button type="button" size="sm" emphasis="primary">
                New order
              </Button>
            </>
          }
        />
      </header>
      <View
        layout="grid"
        padding={false}
        gap="none"
        className="stock-trading-workspace"
      >
        <Panel
          aria-label="Watch list"
          border="border"
          className="stock-trading-watch-list"
          depth={1}
          padding={false}
          role="complementary"
          scroll
        >
          <View className="stock-trading-watch-list-content" padding>
            <Table
              columns={watchListColumns}
              rows={watchListRows}
              size="sm"
              dividers
              hover={true}
            />
          </View>
        </Panel>
        <View
          role="main"
          depth={-1}
          layout="grid"
          padding={false}
          gap="none"
          className="stock-trading-main"
        >
          <Panel
            gap="none"
            style={styles.chartCard}
            aria-label="Aster Labs price chart"
            border="border"
            depth={-1}
          >
            <View layout="grid" padding={false} style={styles.chartCardContent}>
              <View
                layout="flex"
                orientation="horizontal"
                align="start"
                justify="between"
                gap="3xl"
                padding={false}
                style={styles.chartHeader}
              >
                <View gap="2xs" padding={false}>
                  <Text size="lg" title>
                    {asterLabs.name}
                  </Text>
                  <Text
                    className="stock-trading-chart-symbol"
                    emphasis="secondary"
                    size="sm"
                  >
                    {asterLabs.symbol}
                  </Text>
                </View>
                <View
                  layout="grid"
                  gap="2xs"
                  padding={false}
                  style={styles.chartMeta}
                >
                  <Stat
                    color="success"
                    monospace
                    size="sm"
                    label="Today"
                    value="+2.56"
                    unit="%"
                  />
                  <Stat monospace size="3xl" value={asterLabs.price} />
                </View>
              </View>
              <View
                layout="grid"
                gap="xl"
                padding={false}
                style={styles.chartStack}
              >
                <View ref={pricePlot.ref} padding={false}>
                  <AreaChart
                    aria-label="Aster Labs intraday price"
                    color="positive"
                    data={asterLabsPriceSeries}
                    animate
                    size="xs"
                    emphasis="secondary"
                    height={pricePlot.height}
                    padding={false}
                    yDomain="data"
                  />
                </View>
                <View ref={volumePlot.ref} padding={false}>
                  <BarChart
                    aria-label="Aster Labs intraday volume"
                    color="chart-2"
                    data={asterLabsVolumeSeries}
                    animate
                    height={volumePlot.height}
                    padding={false}
                    showXAxisLabels={false}
                    size="xs"
                    emphasis="secondary"
                  />
                </View>
              </View>
            </View>
            <Fade depth={-1} direction="fade-out-bottom" />
          </Panel>
          <View
            layout="grid"
            padding={false}
            gap="none"
            className="stock-trading-widgets"
          >
            <form aria-label="Order ticket">
              <Panel border="border" depth={1} className="stock-trading-widget">
                <View
                  className="stock-trading-order-fields"
                  layout="grid"
                  padding={false}
                >
                  <Input aria-label="Date" label="Date" type="date" />
                  <Input
                    aria-label="Quantity"
                    defaultValue="25"
                    label="Quantity"
                  />
                </View>
                <View
                  layout="grid"
                  gap="xl"
                  padding={false}
                  style={styles.actions}
                >
                  <Button type="button" emphasis="secondary">
                    Buy
                  </Button>
                  <Button type="button" emphasis="secondary">
                    Sell
                  </Button>
                </View>
              </Panel>
            </form>
            <section aria-label="Breaking">
              <Panel
                border="border"
                depth={1}
                className="stock-trading-widget"
                style={styles.newsCard}
              >
                <Text as="strong" size="sm">
                  Aster expands data center routing deal
                </Text>
                <Text
                  as="p"
                  emphasis="secondary"
                  size="sm"
                  style={styles.newsCopy}
                >
                  Aster Labs shares moved higher in early trading after
                  announcing a three-year routing contract with a major cloud
                  infrastructure buyer. Analysts cited improving margins and
                  stronger recurring revenue visibility.
                </Text>
                <Fade
                  depth={1}
                  direction="fade-out-bottom"
                  style={styles.newsFade}
                >
                  <div style={styles.newsFadeContent}>
                    <Button type="button" emphasis="secondary" size="sm">
                      Read more
                    </Button>
                  </div>
                </Fade>
              </Panel>
            </section>
          </View>
        </View>
      </View>
      <Panel padding={false} border="border" emphasis="ghost-tertiary">
        <Toolbar
          aria-label="Trading status"
          className="stock-trading-toolbar"
          size="sm"
          padding={true}
          childrenStart={<Text size="xs">Connected</Text>}
          childrenEnd={
            <Stat monospace size="sm" label="Risk usage" value="31" unit="%" />
          }
          childrenMiddle={
            <>
              <Stat
                monospace
                size="sm"
                label="NYSE delayed"
                value="15"
                unit="ms"
              />
              <Stat monospace size="sm" label="Buying power" value="$48,120" />
            </>
          }
        />
      </Panel>
    </View>
  );
}

const styles = {
  newsCard: {
    position: "relative",
    overflow: "clip",
  },
  newsCopy: {
    margin: 0,
    color: "color-mix(in srgb, var(--dn-color-text) 64%, transparent)",
    lineHeight: 1.4,
  },
  newsFade: {
    "--dn-fade-size": "7rem",
  },
  newsFadeContent: {
    alignSelf: "end",
    justifySelf: "center",
    paddingBottom: "0.75rem",
  },
  chartCard: {
    position: "relative",
    overflow: "clip",
  },
  chartCardContent: {
    gridTemplateRows: "auto minmax(0, 1fr)",
    flex: "1 1 auto",
    minHeight: 0,
  },
  chartHeader: {
    paddingBottom: "0.625rem",
  },
  chartMeta: {
    width: "auto",
    justifyItems: "end",
  },
  chartStack: {
    gridTemplateRows: "minmax(0, 1fr) minmax(0, min(80px, 30%))",
    minHeight: 0,
  },
  actions: {
    gridTemplateColumns: "1fr 1fr",
  },
} as const;
