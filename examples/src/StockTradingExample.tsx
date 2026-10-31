import {
  AreaChart,
  Avatar,
  BarChart,
  Button,
  Fade,
  Input,
  LineChart,
  ListItem,
  Label,
  Navigation,
  Panel,
  Stat,
  Toolbar,
  View,
} from "density-ui/react";
import {
  Bell,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ClipboardList,
} from "lucide-react";

import asterLabsPriceSeries from "./data/aster-labs-price-series.json";
import asterLabsVolumeSeries from "./data/aster-labs-volume-series.json";
import tickerSparklines from "./data/ticker-sparklines.json";

const tickerSparklineData: Record<
  string,
  Array<{ label: string; x: number; y: number }>
> = tickerSparklines;

const watchList = [
  { symbol: "ASTER", name: "Aster Labs", price: "$184.20", change: "+1.4%" },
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

const positions = [
  { symbol: "ASTER", quantity: "50", value: "$9,210" },
  { symbol: "HELIO", quantity: "120", value: "$5,012" },
  { symbol: "METRO", quantity: "30", value: "$2,430" },
];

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

export default function StockTradingExample() {
  return (
    <Panel border="border" gap="none" padding={false}>
      <View
        role="region"
        layout="grid"
        padding={false}
        gap="none"
        style={styles.shell}
        aria-label="Trading terminal example"
      >
        <header>
          <Toolbar
            aria-label="Trading toolbar"
            border="border"
            depth="3"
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
                <Avatar
                  alt="Jordan Lee"
                  fallback="JL"
                  size="sm"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80"
                />
              </>
            }
          />
        </header>
        <View layout="grid" padding={false} gap="none" style={styles.workspace}>
          <View
            role="complementary"
            layout="flex"
            orientation="vertical"
            padding={false}
            gap="none"
            style={styles.stockListSidebar}
            aria-label="Stock list"
          >
            <Panel
              scroll
              depth="2"
              padding={true}
              style={styles.stockListPanel}
            >
              <View layout="grid" padding={false} style={styles.stockList}>
                {watchList.map((item) => (
                  <ListItem
                    key={item.symbol}
                    as="button"
                    type="button"
                    title={item.symbol}
                    subtitle={item.name}
                    size="sm"
                    depth={item.symbol === "ASTER" ? "4" : undefined}
                    data-selected={item.symbol === "ASTER" ? "" : undefined}
                    childrenEnd={
                      <View
                        align="center"
                        gap="xs"
                        orientation="horizontal"
                        padding={false}
                      >
                        <LineChart
                          aria-label={`${item.symbol} intraday trend`}
                          color={
                            item.change.startsWith("+")
                              ? "positive"
                              : "negative"
                          }
                          data={tickerSparklineData[item.symbol]}
                          spark
                          style={styles.tickerSparkline}
                          yDomain="data"
                        />
                        <Stat
                          color={
                            item.change.startsWith("+")
                              ? "success"
                              : "destructive"
                          }
                          size="xs"
                          value={item.change}
                        />
                      </View>
                    }
                  />
                ))}
              </View>
            </Panel>
          </View>
          <View
            role="main"
            layout="grid"
            padding={false}
            gap="none"
            style={styles.main}
          >
            <Panel
              gap="none"
              style={styles.chartCard}
              aria-label="Aster Labs price chart"
              border="border"
              depth="2"
            >
              <View
                layout="grid"
                padding={false}
                style={styles.chartCardContent}
              >
                <View
                  layout="flex"
                  orientation="horizontal"
                  align="start"
                  justify="between"
                  padding={false}
                  style={styles.chartHeader}
                >
                  <Stat
                    monospace
                    label="Aster Labs"
                    orientation="vertical"
                    size="3xl"
                    value="$184.20"
                  />
                  <View layout="grid" padding={false} style={styles.chartMeta}>
                    <Stat
                      color="success"
                      monospace
                      size="sm"
                      label="Today"
                      value="+2.56"
                      unit="%"
                    />
                  </View>
                </View>
                <View
                  layout="grid"
                  gap="xl"
                  padding={false}
                  style={styles.chartStack}
                >
                  <AreaChart
                    aria-label="Aster Labs intraday price"
                    color="positive"
                    data={asterLabsPriceSeries}
                    animate
                    size="xs"
                    emphasis="secondary"
                    height={280}
                    style={styles.primaryChart}
                    yDomain="data"
                  />
                  <BarChart
                    aria-label="Aster Labs intraday volume"
                    color="chart-2"
                    data={asterLabsVolumeSeries}
                    animate
                    height={80}
                    showXAxisLabels={false}
                    size="xs"
                    emphasis="secondary"
                  />
                </View>
              </View>
              <Fade depth="2" direction="fade-out-bottom" />
            </Panel>
            <section aria-label="Positions">
              <Panel border="border" depth="2" style={styles.panel}>
                <View size="sm" emphasis="secondary" padding={false} gap="none">
                  <table>
                    <tbody>
                      {positions.map((position) => (
                        <tr key={position.symbol}>
                          <td>
                            <Label size="sm">{position.symbol}</Label>
                          </td>
                          <td>
                            <Stat
                              monospace
                              size="sm"
                              value={position.quantity}
                            />
                          </td>
                          <td>
                            <Stat monospace size="sm" value={position.value} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </View>
              </Panel>
            </section>
          </View>
          <Panel
            depth="2"
            padding={false}
            gap="none"
            style={styles.sidebar}
            aria-label="Market sidebar"
            role="complementary"
          >
            <View
              layout="grid"
              gap="none"
              padding={false}
              style={styles.sidebarContent}
            >
              <section aria-label="Breaking">
                <Panel border="border" depth="2" style={styles.newsCard}>
                  <Label as="strong" size="sm">
                    Aster expands data center routing deal
                  </Label>
                  <Label
                    as="p"
                    emphasis="secondary"
                    size="sm"
                    style={styles.newsCopy}
                  >
                    Aster Labs shares moved higher in early trading after
                    announcing a three-year routing contract with a major cloud
                    infrastructure buyer. Analysts cited improving margins and
                    stronger recurring revenue visibility.
                  </Label>
                  <Fade
                    depth="2"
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
              <form style={styles.ticketForm} aria-label="Order ticket">
                <Panel border="border" depth="2" style={styles.ticket}>
                  <Input
                    aria-label="Date"
                    fieldOrientation="horizontal"
                    label="Date"
                    type="date"
                  />
                  <Input
                    aria-label="Quantity"
                    defaultValue="25"
                    fieldOrientation="horizontal"
                    label="Quantity"
                  />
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
              <section aria-label="Related" style={styles.relatedSection}>
                <Panel
                  scroll
                  border="border"
                  depth="2"
                  style={styles.watchPanel}
                >
                  {watchList.map((item) => (
                    <View
                      key={item.symbol}
                      layout="grid"
                      gap="3xl"
                      padding={false}
                      style={styles.watchRow}
                    >
                      <Label size="sm" title>
                        {item.symbol}
                      </Label>
                      <Stat monospace size="sm" value={item.price} />
                      <Stat
                        color={
                          item.change.startsWith("+")
                            ? "success"
                            : "destructive"
                        }
                        monospace
                        size="sm"
                        value={item.change}
                      />
                    </View>
                  ))}
                </Panel>
              </section>
            </View>
          </Panel>
        </View>
        <Panel padding={false} border="border" emphasis="ghost-tertiary">
          <Toolbar
            aria-label="Trading status"
            size="sm"
            padding={true}
            childrenStart={<Label size="xs">Connected</Label>}
            childrenEnd={
              <Stat
                monospace
                size="sm"
                label="Risk usage"
                value="31"
                unit="%"
              />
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
                <Stat
                  monospace
                  size="sm"
                  label="Buying power"
                  value="$48,120"
                />
              </>
            }
          />
        </Panel>
      </View>
    </Panel>
  );
}

const styles = {
  shell: {
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    aspectRatio: "16 / 9",
    boxSizing: "border-box",
    minHeight: 0,
    width: "100%",
    color: "var(--dn-color-text)",
  },
  workspace: {
    gridTemplateColumns: "14rem minmax(32rem, 1fr) 17rem",
    minHeight: 0,
    overflowX: "auto",
  },
  stockListSidebar: {
    minWidth: "14rem",
    minHeight: 0,
    borderRight: "1px solid var(--dn-color-border)",
    overflow: "hidden",
  },
  stockListPanel: {
    flex: "1 1 auto",
    minHeight: 0,
  },
  stockList: {
    alignContent: "start",
  },
  tickerSparkline: {
    width: "3rem",
  },
  sidebar: {
    minWidth: "17rem",
    minHeight: 0,
    borderLeft: "1px solid var(--dn-color-border)",
    overflow: "hidden",
  },
  sidebarContent: {
    gridTemplateRows: "auto auto auto minmax(0, 1fr)",
    flex: "1 1 auto",
    minHeight: 0,
  },
  relatedSection: {
    minHeight: 0,
  },
  stockName: {},
  newsCard: {
    maxHeight: "12rem",
    position: "relative",
    overflow: "hidden",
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
  watchPanel: {
    alignContent: "start",
    minHeight: 0,
    height: "100%",
  },
  main: {
    gridTemplateRows: "minmax(0, 1fr) auto",
    minWidth: "32rem",
    minHeight: 0,
  },
  chartCard: {
    minHeight: 0,
    position: "relative",
  },
  chartCardContent: {
    gridTemplateRows: "auto minmax(0, 1fr)",
    flex: "1 1 auto",
    minHeight: 0,
  },
  chartHeader: {
    gap: "1rem",
    paddingBottom: "0.625rem",
  },
  chartMeta: {
    width: "auto",
    justifyItems: "end",
    gap: "0.125rem",
  },
  chartStack: {
    gridTemplateRows: "minmax(0, 1fr) auto",
    minHeight: 0,
    width: "100%",
  },
  primaryChart: {
    minHeight: 0,
    width: "100%",
  },
  panel: {
    alignContent: "start",
    minWidth: "12rem",
    minHeight: 0,
  },
  watchRow: {
    gridTemplateColumns: "3rem 1fr auto",
    padding: "0.375rem 0",
    borderBottom: "1px solid var(--dn-color-border)",
  },
  ticket: {
    alignContent: "start",
    minHeight: 0,
  },
  ticketForm: {
    minWidth: "11rem",
  },
  actions: {
    gridTemplateColumns: "1fr 1fr",
  },
} as const;
