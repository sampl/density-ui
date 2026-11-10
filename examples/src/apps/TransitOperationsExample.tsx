// cspell:ignore NYCT WTC DUMBO Flatbush R160 Delancey Lafayette CORTLANDT Inwood Woodlawn Hoyt Schermerhorn DeKalb Lefferts
import {
  Badge,
  Button,
  Canvas,
  CanvasOverlay,
  Heading,
  MapCompass,
  MapLocationDot,
  MapScale,
  MeterLinear,
  ScrollArea,
  Separator,
  Select,
  Stat,
  Table,
  Text,
  View,
} from "density-ui/react";
import {
  ArrowUpRight,
  ChevronRight,
  Clock3,
  Layers,
  LocateFixed,
  MapPin,
  Minus,
  Plus,
  TriangleAlert,
} from "lucide-react";
import {
  projectTransit,
  transitLandPaths,
  transitRoutes,
  transitStations,
  transitViewBox,
} from "../data/transitGeometry";
import "./transit-operations.css";
import { useId, type CSSProperties } from "react";
import { ExampleResizeRail } from "./ExampleResizeRail";
import { useExamplePaneSizes } from "./useExamplePaneSizes";
import "./example-app-root.css";

const vehicles = [
  {
    id: "A-071",
    route: "A",
    destination: "Far Rockaway",
    location: "High St → Jay St–MetroTech",
    delay: 4,
    headway: "7:20",
    load: 82,
    status: "Signal hold",
    lon: -73.9901,
    lat: 40.696,
    mode: "subway",
  },
  {
    id: "A-068",
    route: "A",
    destination: "Inwood–207 St",
    location: "Fulton St → Chambers St",
    delay: 2,
    headway: "5:10",
    load: 64,
    status: "Moving",
    lon: -74.0087,
    lat: 40.7121,
    mode: "subway",
  },
  {
    id: "C-044",
    route: "C",
    destination: "Euclid Av",
    location: "Canal St → Chambers St",
    delay: 3,
    headway: "9:05",
    load: 68,
    status: "Slow approach",
    lon: -74.005,
    lat: 40.7196,
    mode: "subway",
  },
  {
    id: "F-112",
    route: "F",
    destination: "Coney Island",
    location: "East Broadway → York St",
    delay: 0,
    headway: "4:40",
    load: 71,
    status: "Moving",
    lon: -73.9863,
    lat: 40.7082,
    mode: "subway",
  },
  {
    id: "F-109",
    route: "F",
    destination: "Jamaica–179 St",
    location: "Bergen St → Jay St–MetroTech",
    delay: 1,
    headway: "5:30",
    load: 59,
    status: "Moving",
    lon: -73.988,
    lat: 40.6895,
    mode: "subway",
  },
  {
    id: "2-038",
    route: "2",
    destination: "Flatbush Av",
    location: "Wall St → Clark St",
    delay: 0,
    headway: "4:10",
    load: 77,
    status: "Moving",
    lon: -74.0016,
    lat: 40.7028,
    mode: "subway",
  },
  {
    id: "4-083",
    route: "4",
    destination: "Woodlawn",
    location: "Bowling Green → Wall St",
    delay: 0,
    headway: "3:50",
    load: 62,
    status: "At station",
    lon: -74.0119,
    lat: 40.7076,
    mode: "subway",
  },
  {
    id: "R-052",
    route: "R",
    destination: "Bay Ridge–95 St",
    location: "Whitehall St → Court St",
    delay: 2,
    headway: "8:15",
    load: 53,
    status: "Moving",
    lon: -74.0072,
    lat: 40.6975,
    mode: "subway",
  },
  {
    id: "J-026",
    route: "J",
    destination: "Jamaica Center",
    location: "Essex St → Marcy Av",
    delay: 0,
    headway: "6:40",
    load: 56,
    status: "Moving",
    lon: -73.9795,
    lat: 40.7137,
    mode: "subway",
  },
  {
    id: "A-075",
    route: "A",
    destination: "Lefferts Blvd",
    location: "Jay St–MetroTech → Hoyt–Schermerhorn Sts",
    delay: 0,
    headway: "6:25",
    load: 74,
    status: "Moving",
    lon: -73.98584,
    lat: 40.68883,
    mode: "subway",
  },
  {
    id: "C-047",
    route: "C",
    destination: "Euclid Av",
    location: "Spring St → Canal St",
    delay: 2,
    headway: "8:40",
    load: 60,
    status: "Moving",
    lon: -74.00489,
    lat: 40.72347,
    mode: "subway",
  },
  {
    id: "F-115",
    route: "F",
    destination: "Coney Island",
    location: "Delancey St–Essex St → East Broadway",
    delay: 0,
    headway: "5:20",
    load: 66,
    status: "Moving",
    lon: -73.98936,
    lat: 40.71614,
    mode: "subway",
  },
  {
    id: "2-041",
    route: "2",
    destination: "Flatbush Av",
    location: "Chambers St → Park Place",
    delay: 1,
    headway: "4:35",
    load: 79,
    status: "Moving",
    lon: -74.01017,
    lat: 40.71427,
    mode: "subway",
  },
  {
    id: "R-055",
    route: "R",
    destination: "Bay Ridge–95 St",
    location: "DeKalb Av → Atlantic Av–Barclays Ctr",
    delay: 3,
    headway: "8:55",
    load: 69,
    status: "Slow approach",
    lon: -73.97946,
    lat: 40.68832,
    mode: "subway",
  },
  {
    id: "J-029",
    route: "J",
    destination: "Broad St",
    location: "Bowery → Canal St",
    delay: 0,
    headway: "7:05",
    load: 47,
    status: "Moving",
    lon: -73.99869,
    lat: 40.71955,
    mode: "subway",
  },
] as const;

const attentionDelayMinutes = 3;
const lineCount = new Set(vehicles.map(({ route }) => route)).size;
const onTimeCount = vehicles.filter(({ delay }) => delay === 0).length;
const attentionCount = vehicles.filter(
  ({ delay }) => delay >= attentionDelayMinutes,
).length;
const meanDelay =
  vehicles.reduce((total, { delay }) => total + delay, 0) / vehicles.length;

function routeFamily(route: string) {
  if (["1", "2", "3"].includes(route)) return "red";
  if (["4", "5", "5 Peak", "6"].includes(route)) return "green";
  if (route === "7") return "purple";
  if (["A", "C", "E"].includes(route)) return "blue";
  if (["B", "D", "F", "M"].includes(route)) return "orange";
  if (["N", "Q", "R", "W"].includes(route)) return "yellow";
  if (["J", "Z"].includes(route)) return "brown";
  if (route === "G") return "light-green";
  if (["L", "S", "SF", "SR", "ST"].includes(route)) return "gray";
  if (route === "SIR") return "sir";
  return "teal";
}

function RouteBadge({ route }: { route: string }) {
  return (
    <Badge
      size="xs"
      emphasis="secondary"
      className={`transit-route-badge transit-line-${routeFamily(route)}`}
      role="img"
      aria-label={`${route} train`}
      childrenStart={
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <text
            x="8"
            y="12"
            textAnchor="middle"
            fill="white"
            className="transit-route-glyph"
          >
            {route}
          </text>
        </svg>
      }
    />
  );
}

const alerts = [
  {
    id: "SIG-2481",
    routes: ["A", "C"],
    title: "Signal congestion",
    place: "High St / Jay St–MetroTech",
    detail:
      "Southbound trains queue behind a restrictive signal. 3 trains affected.",
    time: "14:28",
    severity: "warning",
  },
  {
    id: "TRK-0916",
    routes: ["F"],
    title: "Slow approach",
    place: "Bergen St / northbound",
    detail:
      "Following train held outside station. 1 train affected; +1 min running time.",
    time: "14:24",
    severity: "warning",
  },
  {
    id: "STN-0732",
    routes: ["R"],
    title: "Platform crowding",
    place: "Court St · southbound",
    detail: "Dwell extended by 35 s. Station staff present on platform.",
    time: "14:19",
    severity: "neutral",
  },
] as const;

function TransitMap() {
  const layerLabelId = useId();
  const waterPatternId = useId();
  const selected = vehicles[0];
  const [selectedX, selectedY] = projectTransit(selected.lon, selected.lat);
  const labels = [
    { name: "Lower Manhattan", lon: -74.011, lat: 40.728, district: true },
    { name: "Brooklyn", lon: -73.963, lat: 40.69, district: true },
    { name: "East River", lon: -73.991, lat: 40.705, district: true },
    { name: "Hudson River", lon: -74.027, lat: 40.72, district: true },
    { name: "Williamsburg", lon: -73.955, lat: 40.72, district: false },
    { name: "Brooklyn Bridge", lon: -73.999, lat: 40.708, district: false },
    { name: "Manhattan Bridge", lon: -73.987, lat: 40.711, district: false },
  ];
  const importantStations = [
    "Fulton St",
    "Chambers St",
    "Canal St",
    "High St",
    "York St",
    "Jay St-MetroTech",
    "Borough Hall",
    "Bowling Green",
    "Wall St",
    "Broadway-Lafayette St",
    "Delancey St-Essex St",
    "WTC Cortlandt",
    "Clark St",
    "Court St",
    "Bergen St",
    "Whitehall St-South Ferry",
  ];
  return (
    <Canvas
      className="transit-map"
      aria-label="Lower Manhattan and Brooklyn operations map"
      background={null}
      overlays={
        <>
          <CanvasOverlay position="top-left" surface="translucent" padding>
            <View padding={false} gap="xs">
              <View
                orientation="horizontal"
                padding={false}
                align="center"
                gap="xs"
              >
                <MapPin size={13} />
                <Text>Lower Manhattan / Brooklyn</Text>
              </View>
              <Text size="xs" emphasis="secondary">
                Geographic routes · illustrative vehicle positions
              </Text>
            </View>
          </CanvasOverlay>
          <CanvasOverlay position="top-right" surface="translucent" padding>
            <View
              orientation="horizontal"
              padding={false}
              align="center"
              gap="xs"
            >
              <Layers size={13} />
              <span id={layerLabelId} hidden>
                Map layer
              </span>
              <Select
                aria-labelledby={layerLabelId}
                value="subway"
                readOnly
                size="xs"
                items={[
                  { value: "subway", label: "Subway" },
                  { value: "bus", label: "Buses", disabled: true },
                  { value: "ferry", label: "Ferries", disabled: true },
                ]}
              />
            </View>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-left" surface="translucent" padding>
            <View padding={false} gap="sm">
              <Text size="xs" emphasis="secondary">
                MTA route geometry · offline extract
              </Text>
            </View>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-right" surface="transparent">
            <MapCompass angle={0} label="North up" size="sm" />
          </CanvasOverlay>
          <CanvasOverlay position="bottom-right" surface="translucent">
            <View padding={false} gap="none">
              <Button square aria-label="Zoom in" emphasis="ghost-secondary">
                <Plus size={15} />
              </Button>
              <Button square aria-label="Zoom out" emphasis="ghost-secondary">
                <Minus size={15} />
              </Button>
              <Button square aria-label="Center map" emphasis="ghost-secondary">
                <LocateFixed size={15} />
              </Button>
            </View>
          </CanvasOverlay>
        </>
      }
    >
      <svg
        viewBox={transitViewBox}
        className="transit-map-scene"
        role="img"
        aria-label="Actual NYC subway alignments with fictional dispatch positions"
        preserveAspectRatio="xMidYMid meet"
        overflow="visible"
      >
        <defs>
          <pattern
            id={waterPatternId}
            width="32"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M-16 12 Q-8 18 0 12 T16 12 T32 12 T48 12"
              className="transit-water-wave"
            />
          </pattern>
        </defs>
        {/* The Canvas clips this larger scene; wide panes reveal surrounding geography without stretching it. */}
        <rect
          x="-5000"
          y="-5000"
          width="11000"
          height="11000"
          className="transit-water"
        />
        <rect
          x="-5000"
          y="-5000"
          width="11000"
          height="11000"
          fill={`url(#${waterPatternId})`}
        />
        <g className="transit-land">
          {transitLandPaths.map((path, index) => (
            <path key={index} d={path} />
          ))}
        </g>
        <g className="transit-route-casing">
          {transitRoutes.map((route) => (
            <path key={route.id} d={route.path} />
          ))}
        </g>
        <g aria-label="Actual MTA subway route geometry">
          {transitRoutes.map((route) => (
            <path
              key={route.id}
              d={route.path}
              className={`transit-track transit-line-${routeFamily(route.routes[0] ?? "A")}`}
            >
              <title>{route.routes.join(" / ")}</title>
            </path>
          ))}
        </g>
        <g className="transit-stations">
          {transitStations.map((station, index) => (
            <circle
              key={`${station.name}-${index}`}
              cx={station.x}
              cy={station.y}
              r={station.routes.length > 2 ? 3.8 : 2.6}
            >
              <title>
                {station.name} · {station.routes.join(" ")}
              </title>
            </circle>
          ))}
        </g>
        <g className="transit-map-labels">
          {labels.map((label) => {
            const [x, y] = projectTransit(label.lon, label.lat);
            return (
              <text
                key={label.name}
                x={x}
                y={y}
                textAnchor="middle"
                className={
                  label.district ? "transit-district-label" : undefined
                }
              >
                {label.name}
              </text>
            );
          })}
        </g>
        <g className="transit-station-labels">
          {transitStations
            .filter((station) => importantStations.includes(station.name))
            .filter(
              (station, index, all) =>
                all.findIndex((other) => other.name === station.name) === index,
            )
            .map((station) => (
              <text key={station.name} x={station.x + 7} y={station.y - 7}>
                {station.name}
              </text>
            ))}
        </g>
        <g aria-label={`${vehicles.length} illustrative train positions`}>
          {vehicles.map((vehicle) => {
            const [x, y] = projectTransit(vehicle.lon, vehicle.lat);
            return (
              <g
                key={vehicle.id}
                transform={`translate(${x} ${y})`}
                className={`transit-vehicle transit-line-${routeFamily(vehicle.route)}`}
              >
                <title>
                  {vehicle.id} · {vehicle.status} · {vehicle.delay} min delay
                </title>
                <circle r="11" className="transit-vehicle-marker" />
                <text x="0" y="4" textAnchor="middle" fill="white">
                  {vehicle.route}
                </text>
                {vehicle.delay >= attentionDelayMinutes && (
                  <circle cx="14" cy="-9" r="4" className="transit-delay-dot" />
                )}
              </g>
            );
          })}
        </g>
        <circle
          cx={selectedX}
          cy={selectedY}
          r="23"
          className="transit-selected-ring"
        />
        <foreignObject
          x={selectedX - 60}
          y={selectedY - 60}
          width="120"
          height="120"
          overflow="visible"
        >
          <MapLocationDot
            label="Selected train A-071"
            className="transit-selected-dot"
            size="xs"
            accuracyRadius={30}
          />
        </foreignObject>
        <g
          transform={`translate(${selectedX + 27} ${selectedY + 12})`}
          className="transit-map-callout"
        >
          <rect width="166" height="48" rx="4" />
          <text x="10" y="18">
            A-071 · Signal hold
          </text>
          <text x="10" y="36">
            Southbound · +4 min
          </text>
        </g>
        {/* Keeping the scale in the SVG makes its geographic distance resize with the map. */}
        <foreignObject x="35" y="795" width="160" height="45">
          <MapScale metersPerPixel={8.4} maxWidth={120} />
        </foreignObject>
      </svg>
    </Canvas>
  );
}

export default function TransitOperationsExample() {
  const alertsId = useId();
  const trainsId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes("transit-operations");
  const alertsWidth = paneSizes.alerts;
  const trainsHeight = paneSizes.trains;
  return (
    <View
      aria-label="Transit operations example"
      border="border"
      depth={0}
      padding={false}
      gap="none"
      size="sm"
      className="example-app-root transit-shell"
    >
      <ScrollArea orientation="both" className="transit-header">
        <View
          className="transit-header-row"
          layout="grid"
          padding={false}
          gap="none"
        >
          <View
            className="transit-title-toolbar"
            orientation="horizontal"
            align="center"
            justify="between"
            border="none"
            gap="xl"
          >
            <View className="example-bar-group" padding={false}>
              <Heading padding={false} title="NYC transit operations" />
            </View>
            <View
              className="example-bar-group"
              orientation="horizontal"
              padding={false}
              align="center"
              gap="sm"
            >
              <Clock3 size={13} />
              <Text className="transit-mono">14:32:08 EDT</Text>
            </View>
          </View>
          <View
            border="none"
            depth={0}
            className="transit-summary"
            padding={false}
            gap="none"
          >
            {[
              {
                label: "Total trains",
                value: vehicles.length,
              },
              {
                label: "Total lines",
                value: lineCount,
              },
              {
                label: "On time",
                value: onTimeCount,
                note: "Illustrative snapshot",
                color: "success" as const,
              },
              {
                label: "Delayed",
                value: vehicles.length - onTimeCount,
                note: `${attentionCount} require attention`,
                color: "warning" as const,
              },
              {
                label: "Mean delay",
                value: `${meanDelay.toFixed(1)} min`,
                color: "warning" as const,
              },
            ].map((metric) => (
              <View
                border="none"
                depth={0}
                key={metric.label}
                gap="xs"
                className="transit-summary-cell"
              >
                <Text size="xs" emphasis="secondary">
                  {metric.label}
                </Text>
                <View
                  orientation="horizontal"
                  padding={false}
                  align="baseline"
                  justify="between"
                  gap="sm"
                  wrap
                >
                  <Stat
                    value={metric.value}
                    color={metric.color}
                    size="xl"
                    monospace
                  />
                  {metric.note && (
                    <Text size="xs" emphasis="secondary">
                      {metric.note}
                    </Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollArea>
      <View
        className="transit-workspace"
        style={
          {
            "--transit-alerts-width":
              alertsWidth === undefined ? undefined : `${alertsWidth}px`,
            "--transit-trains-track":
              trainsHeight === undefined
                ? undefined
                : `clamp(min(8rem, calc(50% - 1px)), ${trainsHeight}px, max(calc(50% - 1px), calc(100% - 8rem - 1px)))`,
          } as CSSProperties
        }
        layout="grid"
        padding={false}
        gap="none"
      >
        <View
          className="transit-map-band"
          layout="grid"
          padding={false}
          gap="none"
        >
          <TransitMap />
          <ExampleResizeRail
            label="Resize service alerts"
            controls={alertsId}
            orientation="vertical"
            controlledSide="after"
            minRem={10}
            otherMinRem={18}
            onResize={(size) => setPaneSize("alerts", size)}
          />
          <View
            id={alertsId}
            border="none"
            depth={0}
            className="transit-sidebar"
            aria-label="Service alerts and train details"
            padding={false}
            gap="none"
          >
            <ScrollArea orientation="both" className="transit-sidebar-scroll">
              <View border="none" depth={0} gap="sm">
                <View
                  orientation="horizontal"
                  padding={false}
                  align="center"
                  justify="between"
                >
                  <Heading
                    title="Service alerts"
                    padding={false}
                    childrenStart={<TriangleAlert size={15} />}
                  />
                  <Badge color="warning" size="xs" emphasis="secondary">
                    3 open
                  </Badge>
                </View>
                {alerts.map((alert) => (
                  <View
                    border="none"
                    key={alert.id}
                    depth={1}
                    gap="xs"
                    className="transit-alert"
                  >
                    <View
                      orientation="horizontal"
                      padding={false}
                      align="center"
                      justify="between"
                    >
                      <View orientation="horizontal" padding={false} gap="xs">
                        {alert.routes.map((route) => (
                          <RouteBadge key={route} route={route} />
                        ))}
                      </View>
                      <Text
                        size="xs"
                        emphasis="secondary"
                        className="transit-mono"
                      >
                        {alert.time}
                      </Text>
                    </View>
                    <Text>{alert.title}</Text>
                    <Text size="xs" emphasis="secondary">
                      {alert.place}
                    </Text>
                    <Text size="xs" emphasis="secondary">
                      {alert.detail}
                    </Text>
                    <Text
                      size="xs"
                      emphasis="ghost-tertiary"
                      className="transit-mono"
                    >
                      {alert.id} · Illustrative
                    </Text>
                  </View>
                ))}
              </View>
              <Separator />
              <View
                border="none"
                depth={0}
                gap="sm"
                aria-label="Selected train details"
              >
                <View
                  orientation="horizontal"
                  padding={false}
                  align="center"
                  justify="between"
                >
                  <View
                    orientation="horizontal"
                    padding={false}
                    align="center"
                    gap="sm"
                  >
                    <RouteBadge route="A" />
                    <Heading
                      title="A-071"
                      subtitle="NYCT subway · R211 · 10 cars"
                      padding={false}
                    />
                  </View>
                  <ArrowUpRight size={16} />
                </View>
                <Badge color="warning" emphasis="secondary" size="xs">
                  Signal hold · +4 min
                </Badge>
                <Text>Far Rockaway–Mott Av</Text>
                <Text size="xs" emphasis="secondary">
                  High St → Jay St–MetroTech · Southbound
                </Text>
                <View
                  orientation="horizontal"
                  padding={false}
                  justify="between"
                >
                  <Text size="xs" emphasis="secondary">
                    Headway / scheduled
                  </Text>
                  <Text className="transit-mono" size="xs">
                    7:20 / 5:00
                  </Text>
                </View>
                <View
                  orientation="horizontal"
                  padding={false}
                  justify="between"
                >
                  <Text size="xs" emphasis="secondary">
                    Estimated load
                  </Text>
                  <Stat size="xs" value="82%" monospace />
                </View>
                <MeterLinear
                  aria-label="Selected train load"
                  value={82}
                  size="xs"
                />
                <Text size="xs" emphasis="secondary">
                  Next arrival 14:36 · Last station 14:29
                </Text>
              </View>
            </ScrollArea>
          </View>
        </View>
        <ExampleResizeRail
          label="Resize train status table"
          controls={trainsId}
          orientation="horizontal"
          controlledSide="after"
          minRem={8}
          otherMinRem={8}
          onResize={(size) => setPaneSize("trains", size)}
        />
        <View
          id={trainsId}
          border="none"
          depth={0}
          padding={false}
          gap="none"
          scroll
          aria-label="Train status table"
          className="transit-vehicle-panel"
        >
          <Table
            size="xs"
            dividers
            hover
            getRowColor={(_row, index) =>
              vehicles[index].delay >= attentionDelayMinutes
                ? "warning"
                : undefined
            }
            columns={[
              { key: "vehicle", header: "Vehicle" },
              { key: "line", header: "Line" },
              { key: "destination", header: "Destination" },
              { key: "location", header: "Location / next segment" },
              { key: "status", header: "Status" },
              { key: "delay", header: "Delay" },
              { key: "headway", header: "Headway" },
              { key: "load", header: "Load" },
            ]}
            rows={vehicles.map((vehicle) => ({
              vehicle: (
                <View
                  orientation="horizontal"
                  padding={false}
                  gap="xs"
                  align="center"
                >
                  <Text
                    className="transit-mono"
                    aria-current={vehicle.id === "A-071" ? true : undefined}
                  >
                    {vehicle.id}
                  </Text>
                </View>
              ),
              line: <RouteBadge route={vehicle.route} />,
              destination: <Text>{vehicle.destination}</Text>,
              location: <Text emphasis="secondary">{vehicle.location}</Text>,
              status: (
                <Badge
                  size="xs"
                  color={
                    vehicle.delay >= 3
                      ? "warning"
                      : vehicle.delay === 0
                        ? "success"
                        : undefined
                  }
                  emphasis="ghost-secondary"
                >
                  {vehicle.status}
                </Badge>
              ),
              delay: {
                color:
                  vehicle.delay === 0
                    ? "success"
                    : vehicle.delay >= 3
                      ? "warning"
                      : undefined,
                content: (
                  <Stat
                    value={
                      vehicle.delay === 0 ? "On time" : `+${vehicle.delay} min`
                    }
                    size="xs"
                    monospace
                  />
                ),
              },
              headway: <Stat value={vehicle.headway} size="xs" monospace />,
              load: (
                <View
                  orientation="horizontal"
                  padding={false}
                  align="center"
                  gap="sm"
                >
                  <MeterLinear
                    className="transit-load-meter"
                    aria-label={`${vehicle.id} estimated occupancy`}
                    value={vehicle.load}
                    max={100}
                    size="xs"
                  />
                  <Stat value={`${vehicle.load}%`} size="xs" monospace />
                </View>
              ),
            }))}
          />
        </View>
      </View>
      <ScrollArea orientation="horizontal" className="transit-footer">
        <View emphasis="ghost-tertiary" padding={false}>
          <View
            size="xs"
            aria-label="Transit showcase status"
            className="transit-status-bar"
            orientation="horizontal"
            align="center"
            justify="between"
            border="none"
            gap="xl"
          >
            <View
              className="example-bar-group"
              orientation="horizontal"
              padding={false}
              gap="sm"
              align="center"
            >
              <Text>New York City Transit · Subway operations</Text>
              <ChevronRight size={11} />
              <Text>Map source · MTA subway network</Text>
            </View>
            <View
              className="example-bar-group"
              orientation="horizontal"
              padding={false}
              gap="sm"
              align="center"
            >
              <Text>All times Eastern</Text>
            </View>
          </View>
        </View>
      </ScrollArea>
    </View>
  );
}
