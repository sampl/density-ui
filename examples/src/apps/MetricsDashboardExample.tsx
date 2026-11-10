import { examplePortraits } from "../examplePortraits";
// cspell:ignore Mbps
import {
  AreaChart,
  Avatar,
  BarChart,
  Button,
  Indicator,
  Histogram,
  Input,
  Legend,
  MeterLinear,
  MeterRadial,
  Navigation,
  ScrollArea,
  Separator,
  Stat,
  Table,
  Timeline,
  ToggleGroup,
  View,
  Text,
} from "density-ui/react";
import { useId } from "react";
import p95LatencySeries from "../data/p95-latency-series.json";
import requestsSeries from "../data/requests-series.json";
import {
  Bell,
  CircleCheck,
  Database,
  RefreshCw,
  TriangleAlert,
  UsersRound,
  Settings,
} from "lucide-react";
import "./example-app-root.css";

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
const serviceLatencyData = serviceRows.map(({ service, latency }) => ({
  label: service,
  value: Number.parseInt(latency, 10),
}));

export default function MetricsDashboardExample() {
  const diskBreakdownId = useId();
  return (
    <View
      role="region"
      className="example-app-root"
      layout="grid"
      depth={0}
      border="border"
      padding={false}
      gap="none"
      style={styles.shell}
      aria-label="Metrics dashboard example"
    >
      <header style={styles.topBar}>
        <View
          aria-label="Dashboard toolbar"
          depth={0}
          size="sm"
          orientation="horizontal"
          align="center"
          justify="between"
          border="none"
          gap="xl"
        >
          <Navigation
            aria-label="Dashboard navigation"
            activeId="overview"
            items={dashboardTabs}
          />
          <View
            layout="grid"
            align="center"
            gap="md"
            padding={false}
            style={styles.controls}
          >
            <Input aria-label="Query" placeholder="Search" size="sm" />
            <Button
              type="button"
              size="sm"
              appearance="ghost"
              emphasis="primary"
            >
              <RefreshCw aria-hidden="true" size={14} strokeWidth={1.75} />
              Refresh
            </Button>
            <Button
              aria-label="Dashboard settings"
              type="button"
              size="sm"
              appearance="ghost"
              emphasis="primary"
              square
            >
              <Settings aria-hidden="true" size={16} strokeWidth={1.75} />
            </Button>
            <Button
              aria-label="Notifications"
              type="button"
              size="sm"
              appearance="ghost"
              emphasis="primary"
              square
            >
              <Bell aria-hidden="true" size={16} strokeWidth={1.75} />
            </Button>
            <Button
              aria-label="Errors"
              type="button"
              size="sm"
              appearance="ghost"
              emphasis="primary"
              square
            >
              <TriangleAlert aria-hidden="true" size={16} strokeWidth={1.75} />
            </Button>
            <Avatar
              alt="Maya Chen"
              fallback="MC"
              size="sm"
              src={examplePortraits[0].src}
            />
          </View>
        </View>
      </header>
      <ScrollArea orientation="both" style={styles.workspace}>
        <View
          role="main"
          layout="grid"
          padding={false}
          gap="none"
          style={styles.main}
        >
          <View depth={0} border="border" padding={true}>
            <View
              layout="grid"
              padding={false}
              gap="none"
              style={styles.metricGrid}
            >
              {metricCards.map((metric) => (
                <View
                  border="none"
                  depth={0}
                  key={metric.label}
                  padding={true}
                  gap="xs"
                >
                  <Stat
                    label={metric.label}
                    orientation="vertical"
                    size="3xl"
                    unit={metric.unit}
                    value={metric.value}
                  />
                  <Stat color={metric.color} size="sm" value={metric.delta} />
                </View>
              ))}
            </View>
          </View>
          <View
            layout="grid"
            padding={false}
            gap="none"
            style={styles.chartGrid}
          >
            <View
              border="border"
              depth={1}
              scroll
              orientation="vertical"
              padding={true}
              style={styles.leftColumnPanel}
              aria-label="Metrics charts and service health"
            >
              <View
                layout="grid"
                padding={false}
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
                  height={100}
                  style={styles.chart}
                  yDomain="data"
                  childrenEnd={
                    <ToggleGroup
                      aria-label="Requests time range"
                      defaultValue={["5h"]}
                      size="xs"
                      items={chartDurations.map((duration) => ({
                        value: duration,
                        label: duration,
                      }))}
                    />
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
                  height={75}
                  style={styles.chart}
                  childrenEnd={
                    <ToggleGroup
                      aria-label="P95 latency time range"
                      defaultValue={["5h"]}
                      size="xs"
                      items={chartDurations.map((duration) => ({
                        value: duration,
                        label: duration,
                      }))}
                    />
                  }
                />
                <BarChart
                  aria-label="P95 latency by service in milliseconds"
                  title="P95 latency by service"
                  color="chart-2"
                  data={serviceLatencyData}
                  animate
                  size="xs"
                  emphasis="secondary"
                  height={100}
                />
                <Table
                  size="sm"
                  zebra
                  columns={serviceColumns}
                  rows={serviceRows}
                />
              </View>
            </View>
            <View
              border="border"
              depth={1}
              style={styles.resourceMetricsCard}
              aria-label="Network and disk metrics"
            >
              <View align="center" gap="xs" padding={false}>
                <MeterRadial
                  aria-label="Network utilization"
                  value={620}
                  max={1000}
                  sweepAngle={240}
                  segments={10}
                  size="xl"
                  style={{ width: 180, maxWidth: "100%" }}
                  valueText="620 Mbps of 1,000 Mbps capacity (62%)"
                >
                  <Stat value={620} unit="Mbps" size="lg" />
                </MeterRadial>
              </View>
              <Separator />
              <View gap="xs" padding={false}>
                <MeterLinear
                  label="Disk storage"
                  items={[
                    { label: "Data", value: 480, color: "chart-1" },
                    { label: "Backups", value: 160, color: "chart-2" },
                    { label: "Logs", value: 12, color: "chart-3" },
                  ]}
                  max={1000}
                  size="sm"
                  showValue
                  valueText="760 GB / 1 TB"
                  aria-describedby={diskBreakdownId}
                />
                <Legend
                  id={diskBreakdownId}
                  aria-label="Disk storage breakdown"
                  size="sm"
                  items={[
                    {
                      color: "chart-1",
                      title: "Data",
                      subtitle: "480 GB",
                    },
                    {
                      color: "chart-2",
                      title: "Backups",
                      subtitle: "160 GB",
                    },
                    { color: "chart-3", title: "Logs", subtitle: "12 GB" },
                  ]}
                />
              </View>
            </View>
            <View
              border="border"
              depth={1}
              scroll
              orientation="vertical"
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
            </View>
          </View>
        </View>
      </ScrollArea>
      <View depth={0} padding={false} border="border" emphasis="tertiary">
        <View
          aria-label="Metrics dashboard status"
          size="sm"
          padding={true}
          orientation="horizontal"
          align="center"
          justify="between"
          border="none"
          gap="xl"
        >
          <View
            className="example-bar-group"
            align="center"
            gap="xs"
            orientation="horizontal"
            padding={false}
          >
            <CircleCheck aria-hidden="true" size={14} strokeWidth={1.75} />
            <Text size="xs">Live</Text>
            <Database aria-hidden="true" size={14} strokeWidth={1.75} />
            <Text size="xs">18 panels loaded</Text>
          </View>
          <View
            className="example-bar-group"
            align="center"
            gap="xs"
            orientation="horizontal"
            padding={false}
          >
            <TriangleAlert aria-hidden="true" size={14} strokeWidth={1.75} />
            <Text size="xs">2 incidents watched</Text>
            <UsersRound aria-hidden="true" size={14} strokeWidth={1.75} />
            <Text size="xs">4 responders online</Text>
            <Button
              aria-label="Notifications"
              appearance="ghost"
              emphasis="primary"
              size="xs"
              square
              type="button"
            >
              <Bell aria-hidden="true" size={14} strokeWidth={1.75} />
            </Button>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = {
  shell: {
    gridTemplateColumns: "minmax(0, 1fr)",
    gridTemplateRows: "auto minmax(0, 1fr) auto",
    overflow: "clip",
  },
  topBar: {
    borderBottom: "1px solid var(--dn-color-border)",
  },
  controls: {
    width: "auto",
    gridTemplateColumns: "13rem auto auto auto auto auto",
    paddingRight: "0.5rem",
  },
  workspace: {
    minHeight: 0,
    minWidth: 0,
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
  resourceMetricsCard: {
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
  },
} as const;
