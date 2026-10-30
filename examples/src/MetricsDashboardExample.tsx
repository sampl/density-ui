import {
  AreaChart,
  Avatar,
  Button,
  Indicator,
  Histogram,
  Input,
  Navigation,
  Panel,
  PieChart,
  Stat,
  Table,
  Timeline,
  Toggle,
  ToggleGroup,
  Toolbar,
  View,
  Label,
} from "density-ui/react";
import p95LatencySeries from "./data/p95-latency-series.json";
import requestsSeries from "./data/requests-series.json";
import {
  Bell,
  CircleCheck,
  Database,
  RefreshCw,
  TriangleAlert,
  UsersRound,
  Settings,
} from "lucide-react";

const dashboardTabs = [
  { id: "overview", label: "Overview" },
  { id: "traffic", label: "Traffic" },
  { id: "latency", label: "Latency" },
  { id: "services", label: "Services" },
];

const metricCards = [
  { label: "Requests", value: "18.4k", unit: "/s", delta: "+8.1%" },
  {
    label: "P95 latency",
    value: "142",
    unit: "ms",
    delta: "-12 ms",
    color: "success" as const,
  },
  {
    label: "Error rate",
    value: "0.18",
    unit: "%",
    delta: "+0.04%",
    color: "destructive" as const,
  },
  {
    label: "Saturation",
    value: "71",
    unit: "%",
    delta: "+6%",
    color: "warning" as const,
  },
  { label: "Peak requests", value: "19.7k", unit: "/s", delta: "+1.4%" },
  { label: "Mean P95 latency", value: "129", unit: "ms", delta: "+7 ms" },
];

const chartDurations = ["30m", "1h", "5h", "24h", "48h", "72h"];

const alertRows = [
  {
    id: "checkout-api",
    title: "checkout-api",
    detail: "Warning: P95 above target",
  },
  { id: "edge-cache", title: "edge-cache", detail: "OK: Hit rate recovered" },
  {
    id: "worker-pool",
    title: "worker-pool",
    detail: "Critical: Queue depth rising",
  },
  {
    id: "billing-jobs",
    title: "billing-jobs",
    detail: "OK: Backfill complete",
  },
  {
    id: "search-indexer",
    title: "search-indexer",
    detail: "Warning: Index lag increasing",
  },
  {
    id: "identity-service",
    title: "identity-service",
    detail: "OK: Token refresh normalized",
  },
  {
    id: "event-router",
    title: "event-router",
    detail: "Critical: Delivery retries rising",
  },
  {
    id: "media-proxy",
    title: "media-proxy",
    detail: "OK: Origin latency recovered",
  },
  {
    id: "notifications",
    title: "notifications",
    detail: "Warning: Delivery delay above target",
  },
  {
    id: "reporting-api",
    title: "reporting-api",
    detail: "OK: Query volume stabilized",
  },
];

const serviceColumns = [
  { key: "service", header: "Service" },
  { key: "uptime", header: "Uptime" },
  { key: "latency", header: "P95" },
  { key: "errors", header: "Errors" },
];

const serviceRows = [
  {
    service: "api-gateway",
    uptime: "99.99%",
    latency: "54 ms",
    errors: "0.02%",
  },
  {
    service: "checkout-api",
    uptime: "99.94%",
    latency: "142 ms",
    errors: "0.18%",
  },
  { service: "edge-cache", uptime: "100%", latency: "19 ms", errors: "0.00%" },
  {
    service: "worker-pool",
    uptime: "99.86%",
    latency: "231 ms",
    errors: "0.42%",
  },
  {
    service: "billing-jobs",
    uptime: "99.98%",
    latency: "87 ms",
    errors: "0.04%",
  },
  {
    service: "search-indexer",
    uptime: "99.91%",
    latency: "176 ms",
    errors: "0.11%",
  },
  {
    service: "identity-service",
    uptime: "99.97%",
    latency: "63 ms",
    errors: "0.03%",
  },
  {
    service: "event-router",
    uptime: "99.89%",
    latency: "204 ms",
    errors: "0.27%",
  },
  {
    service: "media-proxy",
    uptime: "99.95%",
    latency: "114 ms",
    errors: "0.08%",
  },
  {
    service: "notifications",
    uptime: "99.92%",
    latency: "159 ms",
    errors: "0.15%",
  },
  {
    service: "reporting-api",
    uptime: "99.96%",
    latency: "98 ms",
    errors: "0.05%",
  },
];

const p95LatencySamples = p95LatencySeries.map(({ y }) => y);

const errorSourceData = [
  { label: "Application", value: 42 },
  { label: "Dependencies", value: 27 },
  { label: "Network", value: 19 },
  { label: "Client", value: 12 },
];

export default function MetricsDashboardExample() {
  return (
    <Panel border="border" gap="none" padding={false}>
      <section
        data-dn-layout="grid"
        data-dn-padding="false"
        data-dn-gap="none"
        style={styles.shell}
        aria-label="Metrics dashboard example"
      >
        <header style={styles.topBar}>
          <Toolbar
            aria-label="Dashboard toolbar"
            depth="1"
            size="sm"
            childrenStart={
              <Navigation
                aria-label="Dashboard navigation"
                activeId="overview"
                items={dashboardTabs}
              />
            }
            childrenEnd={
              <div
                data-dn-layout="grid"
                data-dn-align="center"
                data-dn-gap="md"
                data-dn-padding="false"
                style={styles.controls}
              >
                <Input aria-label="Query" placeholder="Search" size="sm" />
                <Button type="button" size="sm" emphasis="ghost-primary">
                  <RefreshCw aria-hidden="true" size={14} strokeWidth={1.75} />
                  Refresh
                </Button>
                <Button
                  aria-label="Dashboard settings"
                  type="button"
                  size="sm"
                  emphasis="ghost-primary"
                  square
                >
                  <Settings aria-hidden="true" size={16} strokeWidth={1.75} />
                </Button>
                <Button
                  aria-label="Notifications"
                  type="button"
                  size="sm"
                  emphasis="ghost-primary"
                  square
                >
                  <Bell aria-hidden="true" size={16} strokeWidth={1.75} />
                </Button>
                <Button
                  aria-label="Errors"
                  type="button"
                  size="sm"
                  emphasis="ghost-primary"
                  square
                >
                  <TriangleAlert
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.75}
                  />
                </Button>
                <Avatar alt="Maya Chen" fallback="MC" size="sm" />
              </div>
            }
          />
        </header>
        <div style={styles.workspace}>
          <main
            data-dn-layout="grid"
            data-dn-padding="false"
            data-dn-gap="none"
            style={styles.main}
          >
            <Panel border="border" padding={true}>
              <div
                data-dn-layout="grid"
                data-dn-padding="false"
                data-dn-gap="none"
                style={styles.metricGrid}
              >
                {metricCards.map((metric) => (
                  <Panel
                    key={metric.label}
                    padding={true}
                    data-dn-layout="grid"
                    data-dn-gap="xs"
                  >
                    <Stat
                      label={metric.label}
                      orientation="vertical"
                      size="3xl"
                      unit={metric.unit}
                      value={metric.value}
                    />
                    <Stat color={metric.color} size="sm" value={metric.delta} />
                  </Panel>
                ))}
              </div>
            </Panel>
            <div
              data-dn-layout="grid"
              data-dn-padding="false"
              data-dn-gap="none"
              style={styles.chartGrid}
            >
              <Panel
                border="border"
                depth="2"
                scroll
                orientation="vertical"
                padding={true}
                data-dn-layout="grid"
                style={styles.leftColumnPanel}
                aria-label="Metrics charts and service health"
              >
                <div
                  data-dn-layout="grid"
                  data-dn-padding="false"
                  style={styles.leftColumnContent}
                >
                  <AreaChart
                    aria-label="Requests over the last four hours"
                    title="Requests"
                    color="chart-2"
                    data={requestsSeries}
                    animate
                    size="xs"
                    emphasis="secondary"
                    height={300}
                    style={styles.chart}
                    yDomain="data"
                    childrenEnd={
                      <ToggleGroup
                        aria-label="Requests time range"
                        defaultValue={["5h"]}
                        size="xs"
                      >
                        {chartDurations.map((duration) => (
                          <Toggle key={duration} value={duration}>
                            {duration}
                          </Toggle>
                        ))}
                      </ToggleGroup>
                    }
                  />
                  <Histogram
                    aria-label="P95 latency distribution over the last four hours"
                    title="P95 latency"
                    color="negative"
                    data={p95LatencySamples}
                    animate
                    size="xs"
                    emphasis="secondary"
                    height={100}
                    style={styles.chart}
                    childrenEnd={
                      <ToggleGroup
                        aria-label="P95 latency time range"
                        defaultValue={["5h"]}
                        size="xs"
                      >
                        {chartDurations.map((duration) => (
                          <Toggle key={duration} value={duration}>
                            {duration}
                          </Toggle>
                        ))}
                      </ToggleGroup>
                    }
                  />
                  <Table
                    size="sm"
                    zebra
                    columns={serviceColumns}
                    rows={serviceRows}
                  />
                </div>
              </Panel>
              <Panel
                border="border"
                depth="2"
                data-dn-layout="grid"
                style={styles.errorSourcesChartCard}
                aria-label="Error sources chart"
              >
                <PieChart
                  aria-label="Error share by source"
                  title="Error sources"
                  data={errorSourceData}
                  size="xs"
                  emphasis="secondary"
                  height={176}
                  style={styles.chart}
                  childrenEnd={
                    <ToggleGroup
                      aria-label="Error sources time range"
                      defaultValue={["5h"]}
                      size="xs"
                    >
                      {chartDurations.map((duration) => (
                        <Toggle key={duration} value={duration}>
                          {duration}
                        </Toggle>
                      ))}
                    </ToggleGroup>
                  }
                />
              </Panel>
              <Panel
                border="border"
                depth="2"
                scroll
                orientation="vertical"
                data-dn-layout="grid"
                style={styles.alertTimelineCard}
                aria-label="Alerts"
              >
                <Timeline
                  aria-label="Alert stream"
                  showHairline
                  items={alertRows.map((alert) => ({
                    ...alert,
                    childrenStart: (
                      <Indicator
                        style={{
                          color: alert.detail.startsWith("Critical")
                            ? "var(--dn-color-primary)"
                            : "var(--dn-color-accent)",
                        }}
                      />
                    ),
                  }))}
                />
              </Panel>
            </div>
          </main>
        </div>
        <Panel padding={false} border="border" emphasis="ghost-tertiary">
          <Toolbar
            aria-label="Metrics dashboard status"
            size="sm"
            padding={true}
            childrenStart={
              <View
                align="center"
                gap="xs"
                orientation="horizontal"
                padding={false}
              >
                <CircleCheck aria-hidden="true" size={14} strokeWidth={1.75} />
                <Label size="xs">Live</Label>
                <Database aria-hidden="true" size={14} strokeWidth={1.75} />
                <Label size="xs">18 panels loaded</Label>
              </View>
            }
            childrenEnd={
              <View
                align="center"
                gap="xs"
                orientation="horizontal"
                padding={false}
              >
                <TriangleAlert
                  aria-hidden="true"
                  size={14}
                  strokeWidth={1.75}
                />
                <Label size="xs">2 incidents watched</Label>
                <UsersRound aria-hidden="true" size={14} strokeWidth={1.75} />
                <Label size="xs">4 responders online</Label>
                <Button
                  aria-label="Notifications"
                  emphasis="ghost-primary"
                  size="xs"
                  square
                  type="button"
                >
                  <Bell aria-hidden="true" size={14} strokeWidth={1.75} />
                </Button>
              </View>
            }
          />
        </Panel>
      </section>
    </Panel>
  );
}

const styles = {
  shell: {
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    aspectRatio: "16 / 9",
    boxSizing: "border-box",
    width: "100%",
    minHeight: 0,
    color: "var(--dn-color-text)",
    overflow: "hidden",
  },
  topBar: {
    borderBottom: "1px solid var(--dn-color-border)",
  },
  controls: {
    gridTemplateColumns: "13rem auto auto auto auto auto",
    paddingRight: "0.5rem",
  },
  workspace: {
    minHeight: 0,
    overflowX: "auto",
  },
  main: {
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    minWidth: "48rem",
    minHeight: 0,
  },
  metricGrid: {
    gridTemplateColumns: "repeat(6, minmax(8rem, 1fr))",
  },
  chartGrid: {
    gridTemplateColumns: "minmax(0, 2fr) minmax(14rem, 0.72fr)",
    gridTemplateRows: "auto minmax(0, 1fr)",
    width: "100%",
    minHeight: 0,
  },
  chartCard: {
    display: "grid",
    minWidth: 0,
    minHeight: 0,
  },
  leftColumnPanel: {
    gridColumn: "1",
    gridRow: "1 / 3",
    minWidth: 0,
    minHeight: 0,
  },
  leftColumnContent: {
    alignContent: "start",
    minWidth: 0,
  },
  errorSourcesChartCard: {
    gridColumn: "2",
    gridRow: "1",
    minWidth: 0,
    minHeight: 0,
  },
  alertTimelineCard: {
    gridColumn: "2",
    gridRow: "2",
    minWidth: 0,
    minHeight: 0,
  },
  chart: {
    minHeight: 0,
    width: "100%",
  },
} as const;
