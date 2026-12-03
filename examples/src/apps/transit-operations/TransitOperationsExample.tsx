// cspell:ignore NYCT WTC DUMBO Flatbush R160 Delancey Lafayette CORTLANDT Inwood Woodlawn Hoyt Schermerhorn DeKalb Lefferts
import {
  Badge,
  Button,
  Canvas,
  CanvasOverlay,
  Heading,
  MapLocationDot,
  MapScale,
  MeterLinear,
  ScrollArea,
  Select,
  Stat,
  Table,
  Text,
  View,
  Zoom,
} from "density-ui/react";
import { ChevronRight, Layers, LocateFixed } from "lucide-react";
import mtaLogo from "./assets/mta-logo.svg?url";
import {
  projectTransit,
  transitLandPaths,
  transitRoutes,
  transitStations,
  transitViewBox,
} from "./data/transitGeometry";
import "./transit-operations.css";
import { useId, type CSSProperties } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "../example-app-root.css";

const vehicles = [
  {
    id: "A-071",
    route: "A",
    destination: "Far Rockaway",
    location: "High St",
    nextStation: "Jay St–MetroTech",
    lastUpdate: "3m ago",
    lastArrival: "14:26:40",
    nextArrival: "14:36:10",
    terminalEta: "15:18",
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
    location: "Fulton St",
    nextStation: "Chambers St",
    lastUpdate: "1m ago",
    lastArrival: "14:30:20",
    nextArrival: "14:34:05",
    terminalEta: "15:26",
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
    location: "Canal St",
    nextStation: "Chambers St",
    lastUpdate: "2m ago",
    lastArrival: "14:28:50",
    nextArrival: "14:35:40",
    terminalEta: "15:14",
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
    location: "East Broadway",
    nextStation: "York St",
    lastUpdate: "1m ago",
    lastArrival: "14:31:10",
    nextArrival: "14:33:50",
    terminalEta: "15:42",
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
    location: "Bergen St",
    nextStation: "Jay St–MetroTech",
    lastUpdate: "2m ago",
    lastArrival: "14:29:35",
    nextArrival: "14:34:20",
    terminalEta: "15:35",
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
    location: "Wall St",
    nextStation: "Clark St",
    lastUpdate: "1m ago",
    lastArrival: "14:30:45",
    nextArrival: "14:34:30",
    terminalEta: "15:07",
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
    location: "Bowling Green",
    nextStation: "Wall St",
    lastUpdate: "1m ago",
    lastArrival: "14:32:00",
    nextArrival: "14:34:15",
    terminalEta: "15:21",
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
    location: "Whitehall St",
    nextStation: "Court St",
    lastUpdate: "2m ago",
    lastArrival: "14:29:10",
    nextArrival: "14:35:05",
    terminalEta: "15:12",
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
    location: "Essex St",
    nextStation: "Marcy Av",
    lastUpdate: "1m ago",
    lastArrival: "14:30:50",
    nextArrival: "14:34:45",
    terminalEta: "15:23",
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
    location: "Jay St–MetroTech",
    nextStation: "Hoyt–Schermerhorn Sts",
    lastUpdate: "1m ago",
    lastArrival: "14:31:20",
    nextArrival: "14:33:40",
    terminalEta: "15:19",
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
    location: "Spring St",
    nextStation: "Canal St",
    lastUpdate: "2m ago",
    lastArrival: "14:29:40",
    nextArrival: "14:34:50",
    terminalEta: "15:17",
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
    location: "Delancey St–Essex St",
    nextStation: "East Broadway",
    lastUpdate: "1m ago",
    lastArrival: "14:31:05",
    nextArrival: "14:33:25",
    terminalEta: "15:41",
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
    location: "Chambers St",
    nextStation: "Park Place",
    lastUpdate: "2m ago",
    lastArrival: "14:30:15",
    nextArrival: "14:34:10",
    terminalEta: "15:09",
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
    location: "DeKalb Av",
    nextStation: "Atlantic Av–Barclays Ctr",
    lastUpdate: "3m ago",
    lastArrival: "14:28:30",
    nextArrival: "14:36:20",
    terminalEta: "15:16",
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
    location: "Bowery",
    nextStation: "Canal St",
    lastUpdate: "1m ago",
    lastArrival: "14:31:15",
    nextArrival: "14:33:55",
    terminalEta: "14:43",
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

const citywideMetrics = [
  { label: "Subway routes", value: 25 },
  { label: "Subway cars", value: "6,712" },
  { label: "2024 weekday on-time", value: "81.62%" },
  { label: "2024 terminal delays / mo", value: "32,321" },
  { label: "2024 weekday additional train time", value: "31 sec" },
];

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
  {
    id: "EQP-0614",
    routes: ["4"],
    title: "Door inspection",
    place: "Wall St · northbound",
    detail: "A crew inspected a door before the train continued in service.",
    time: "14:16",
    severity: "neutral",
  },
  {
    id: "SIG-2478",
    routes: ["2"],
    title: "Signal check",
    place: "Clark St · Brooklyn-bound",
    detail: "Trains are running at reduced speed while crews check a signal.",
    time: "14:12",
    severity: "warning",
  },
  {
    id: "STN-0729",
    routes: ["J"],
    title: "Longer boarding time",
    place: "Delancey St–Essex St · Brooklyn-bound",
    detail: "A busy transfer added about one minute to the platform stop.",
    time: "14:08",
    severity: "neutral",
  },
  {
    id: "TRK-0912",
    routes: ["F"],
    title: "Track inspection",
    place: "East Broadway / York St",
    detail: "A temporary speed restriction is in effect in both directions.",
    time: "14:04",
    severity: "warning",
  },
  {
    id: "STN-0726",
    routes: ["C"],
    title: "Platform assistance",
    place: "Spring St · southbound",
    detail: "Station staff assisted a rider during a brief platform hold.",
    time: "14:01",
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
          <CanvasOverlay
            position="top-right"
            surface="translucent"
            padding="none"
          >
            <View
              orientation="horizontal"
              padding="none"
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
                  { value: "subway", title: "Subway" },
                  { value: "bus", title: "Buses", disabled: true },
                  { value: "ferry", title: "Ferries", disabled: true },
                ]}
              />
            </View>
          </CanvasOverlay>
          <CanvasOverlay
            position="bottom-right"
            surface="translucent"
            padding="none"
          >
            <View padding="none" gap="none">
              <Zoom appearance="ghost" emphasis="secondary" />
              <Button
                square
                aria-label="Center map"
                appearance="ghost"
                emphasis="secondary"
              >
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
              <title>{`${station.name} · ${station.routes.join(" ")}`}</title>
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
                <title>{`${vehicle.id} · ${vehicle.status} · ${vehicle.delay} min delay`}</title>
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
        <foreignObject x="115" y="723" width="160" height="45">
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
      padding="none"
      gap="none"
      size="sm"
      className="example-app-root transit-shell"
      overflow="clip"
    >
      <ScrollArea orientation="both" className="transit-header">
        <View
          className="transit-header-row"
          layout="grid"
          padding="none"
          gap="none"
        >
          <View
            padding="md"
            className="transit-title-toolbar"
            orientation="horizontal"
            align="center"
            border="none"
          >
            <img src={mtaLogo} alt="MTA" width={25} height={28} />
          </View>
          <View
            border="inline-start"
            depth={0}
            className="transit-summary"
            layout="grid"
            columns={5}
            padding="none"
            gap="none"
          >
            {citywideMetrics.map((metric, index) => (
              <View
                padding="md"
                border={index === 0 ? "none" : "inline-start"}
                depth={0}
                key={metric.label}
                gap="xs"
                className="transit-summary-cell"
              >
                <Text size="xs" emphasis="secondary">
                  {metric.label}
                </Text>
                <Stat value={metric.value} size="xl" monospace />
              </View>
            ))}
          </View>
        </View>
      </ScrollArea>
      <View
        flex="fill"
        className="transit-workspace"
        // eslint-disable-next-line examples/no-raw-styles -- Pass the saved alerts width to the responsive transit workspace grid.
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
        padding="none"
        gap="none"
      >
        <View
          className="transit-map-band"
          rows={["fill"]}
          layout="grid"
          padding="none"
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
            aria-label="Service alerts"
            padding="none"
            gap="none"
          >
            <ScrollArea orientation="both" className="transit-sidebar-scroll">
              <View padding="md" border="none" depth={0} gap="sm">
                <Heading title="Service alerts" padding="none" />
                {alerts.map((alert) => (
                  <View
                    padding="md"
                    border="none"
                    key={alert.id}
                    depth={1}
                    gap="xs"
                    className="transit-alert"
                  >
                    <View
                      orientation="horizontal"
                      padding="none"
                      align="center"
                      justify="between"
                    >
                      <View orientation="horizontal" padding="none" gap="xs">
                        {alert.routes.map((route) => (
                          <RouteBadge key={route} route={route} />
                        ))}
                      </View>
                      <Stat
                        size="xs"
                        emphasis="secondary"
                        fontFamily="mono"
                        value={alert.time}
                      />
                    </View>
                    <Text>{alert.title}</Text>
                    <Text size="xs" emphasis="secondary">
                      {alert.place}
                    </Text>
                    <Text size="xs" emphasis="secondary">
                      {alert.detail}
                    </Text>
                    <Text size="xs" emphasis="tertiary">
                      <Stat
                        fontFamily="mono"
                        value={`${alert.id} · Illustrative`}
                      />
                    </Text>
                  </View>
                ))}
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
          padding="none"
          gap="none"
          aria-label="Train status table"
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
              { key: "location", header: "Location" },
              { key: "nextStation", header: "Next station" },
              { key: "status", header: "Status" },
              { key: "delay", header: "Delay" },
              { key: "headway", header: "Headway" },
              { key: "lastUpdate", header: "Last update" },
              { key: "lastArrival", header: "Last arrival" },
              { key: "nextArrival", header: "Next arrival" },
              { key: "terminalEta", header: "Terminal ETA" },
              { key: "load", header: "Load" },
              { key: "actions", header: "Actions" },
            ]}
            rows={vehicles.map((vehicle) => ({
              vehicle: (
                <View
                  orientation="horizontal"
                  padding="none"
                  gap="xs"
                  align="center"
                >
                  <Stat
                    fontFamily="mono"
                    aria-current={vehicle.id === "A-071" ? true : undefined}
                    value={vehicle.id}
                  />
                </View>
              ),
              line: <RouteBadge route={vehicle.route} />,
              destination: <Text>{vehicle.destination}</Text>,
              location: <Text emphasis="secondary">{vehicle.location}</Text>,
              nextStation: (
                <Text emphasis="secondary">{vehicle.nextStation}</Text>
              ),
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
                  appearance="ghost"
                  emphasis="secondary"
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
              lastUpdate: (
                <Text emphasis="secondary">{vehicle.lastUpdate}</Text>
              ),
              lastArrival: (
                <Stat value={vehicle.lastArrival} size="xs" monospace />
              ),
              nextArrival: (
                <Stat value={vehicle.nextArrival} size="xs" monospace />
              ),
              terminalEta: (
                <Stat value={vehicle.terminalEta} size="xs" monospace />
              ),
              load: (
                <View
                  orientation="horizontal"
                  padding="none"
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
              actions:
                vehicle.status === "Signal hold" ? (
                  <Button size="xs" emphasis="secondary">
                    Release
                  </Button>
                ) : null,
            }))}
          />
        </View>
      </View>
      <ScrollArea orientation="horizontal" className="transit-footer">
        <View emphasis="tertiary" padding="none">
          <View
            padding="md"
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
              padding="none"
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
              padding="none"
              gap="sm"
              align="center"
            >
              <Text>All times Eastern</Text>
              <Stat fontFamily="mono" value="14:32:08 EDT" />
            </View>
          </View>
        </View>
      </ScrollArea>
    </View>
  );
}
