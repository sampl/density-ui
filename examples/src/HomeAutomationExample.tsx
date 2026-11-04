// cspell:ignore Mbps precip
import {
  AreaChart,
  Avatar,
  Badge,
  BarChart,
  Button,
  Canvas,
  CanvasOverlay,
  Indicator,
  Label,
  Navigation,
  Panel,
  Slider,
  Stat,
  Switch,
  View,
} from "density-ui/react";
import {
  CloudSun,
  Droplets,
  House,
  Lamp,
  LayoutDashboard,
  Lightbulb,
  Minus,
  Pause,
  Plus,
  Settings,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Sun,
  Thermometer,
  UsersRound,
  Volume2,
  Zap,
} from "lucide-react";

import { useState } from "react";

import "./home-automation.css";

const navigation = [
  {
    id: "overview",
    label: "Overview",
    childrenStart: <LayoutDashboard aria-hidden size={16} />,
  },
  {
    id: "lights",
    label: "Lighting",
    childrenStart: <Lightbulb aria-hidden size={16} />,
  },
  {
    id: "climate",
    label: "Climate",
    childrenStart: <Thermometer aria-hidden size={16} />,
  },
  {
    id: "security",
    label: "Security",
    childrenStart: <ShieldCheck aria-hidden size={16} />,
    childrenEnd: (
      <Badge color="destructive" emphasis="secondary" size="xs">
        2
      </Badge>
    ),
  },
  {
    id: "energy",
    label: "Energy",
    childrenStart: <Zap aria-hidden size={16} />,
  },
  {
    id: "people",
    label: "People",
    childrenStart: <UsersRound aria-hidden size={16} />,
  },
  {
    id: "settings",
    label: "Settings",
    childrenStart: <Settings aria-hidden size={16} />,
  },
];

const climate = [
  {
    label: "Indoor temperature",
    unit: "°C",
    range: "Comfort range 19–24 °C",
    color: "chart-4",
    icon: Thermometer,
    samples: [
      20.9, 20.8, 20.7, 20.6, 20.5, 20.4, 20.4, 20.6, 20.7, 20.9, 21.2, 21.4,
      21.8, 22.1, 22.2, 22.4, 22.6, 22.7, 22.6, 22.5, 22.3, 22.2, 22.3, 22.4,
    ],
  },
  {
    label: "Indoor humidity",
    unit: "%",
    range: "Comfort range 35–55%",
    color: "chart-3",
    icon: Droplets,
    samples: [
      47, 47, 48, 48, 49, 49, 48, 48, 47, 46, 45, 44, 44, 43, 43, 44, 44, 45,
      45, 44, 44, 45, 45, 46,
    ],
  },
] as const;

const outdoorTemperature = {
  label: "Outdoor temperature",
  unit: "°C",
  range: "Last 24 hours",
  color: "chart-1",
  icon: Sun,
  samples: [
    14, 13.6, 13, 12.5, 12.2, 12, 12, 12.4, 13, 14.1, 15.2, 16.3, 17.4, 18.5,
    19.7, 20.4, 21, 21.2, 20.8, 20.1, 19.4, 19, 18.5, 18,
  ],
} as const;

function formatHour(hour: number) {
  return `${hour % 12 || 12} ${hour < 12 ? "am" : "pm"}`;
}

const energyUsage = [
  0.25, 0.23, 0.22, 0.18, 0.16, 0.16, 0.2, 0.28, 0.42, 0.43, 0.56, 0.51, 0.39,
  0.47, 0.34, 0.37, 0.41, 0.62, 0.55, 0.72, 0.53, 0.26, 0.19, 0.15,
].map((value, hour) => ({ label: formatHour(hour), value }));

const weatherForecast = [
  {
    label: "Temperature",
    chartLabel: "Today’s temperature forecast",
    unit: " °C",
    color: "chart-4",
    samples: [13, 12, 14, 18, 21, 20, 18, 15],
  },
  {
    label: "Chance of precip",
    chartLabel: "Today’s precipitation chance forecast",
    unit: "%",
    color: "chart-3",
    samples: [10, 5, 10, 20, 35, 40, 25, 15],
  },
] as const;

const systemMetrics = [
  {
    label: "CPU",
    unit: "%",
    color: "chart-1",
    samples: [14, 18, 15, 27, 22, 18, 19, 30, 24],
  },
  {
    label: "Memory",
    unit: "%",
    color: "chart-2",
    samples: [57, 57, 58, 58, 59, 61, 60, 60, 61],
  },
  {
    label: "Network",
    unit: " Mbps",
    color: "chart-3",
    samples: [3, 4, 9, 6, 13, 5, 7, 11, 8],
  },
] as const;

const volume = 42;

const rooms = [
  {
    id: "living",
    name: "Living room",
    labelX: 70,
    labelY: 41,
    person: {
      name: "Maya",
      initials: "M",
      portrait: new URL("./assets/home-automation/maya.webp", import.meta.url)
        .href,
    },
    pet: {
      name: "Dog",
      initials: "D",
      portrait: new URL("./assets/home-automation/dog.webp", import.meta.url)
        .href,
    },
  },
  {
    id: "kitchen",
    name: "Kitchen",
    labelX: 175,
    labelY: 32,
    person: {
      name: "Alex",
      initials: "A",
      portrait: new URL("./assets/home-automation/alex.webp", import.meta.url)
        .href,
    },
  },
  {
    id: "office",
    name: "Office",
    labelX: 264,
    labelY: 32,
    person: {
      name: "Jules",
      initials: "J",
      portrait: new URL("./assets/home-automation/jules.webp", import.meta.url)
        .href,
    },
  },
  { id: "entry", name: "Entry", labelX: 175, labelY: 135 },
  { id: "bedroom", name: "Bedroom", labelX: 264, labelY: 135 },
];

const lights = [
  { name: "Floor lamp", room: "Living room", on: true, icon: Lamp },
  { name: "Pendant lights", room: "Kitchen", on: true, icon: Lightbulb },
  { name: "Desk lamp", room: "Office", on: false, icon: Lamp },
  { name: "Bedside lamp", room: "Bedroom", on: false, icon: Lamp },
  { name: "Overhead light", room: "Entry", on: true, icon: Lightbulb },
  { name: "Cabinet lights", room: "Kitchen", on: true, icon: Lightbulb },
  { name: "Reading lamp", room: "Living room", on: false, icon: Lamp },
  { name: "Ceiling light", room: "Office", on: false, icon: Lightbulb },
];

function ClimateCard({
  reading,
}: {
  reading: (typeof climate)[number] | typeof outdoorTemperature;
}) {
  const { label, unit, range, samples, color, icon: Icon } = reading;
  const current = samples.at(-1)!;

  return (
    <Panel
      className="home-automation-card"
      role="group"
      aria-label={label}
      border="border"
      gap="sm"
    >
      <View orientation="horizontal" align="center" padding={false} gap="xs">
        <Icon aria-hidden size={16} />
        <Label title>{label}</Label>
      </View>
      <Stat value={String(current)} unit={unit} size="3xl" />
      <Label size="xs" emphasis="secondary">
        {range}
      </Label>
      <AreaChart
        aria-label={`${label} over the last 24 hours`}
        color={color}
        data={samples.map((y, hour) => ({
          x: hour,
          y,
          label: formatHour(hour),
        }))}
        spark
      />
    </Panel>
  );
}

function EnergyCard() {
  const total = energyUsage.reduce((sum, period) => sum + period.value, 0);

  return (
    <Panel
      className="home-automation-card"
      role="group"
      aria-label="Energy usage"
      border="border"
      gap="sm"
    >
      <View orientation="horizontal" align="center" padding={false} gap="xs">
        <Zap aria-hidden size={16} />
        <Label title>Energy usage</Label>
      </View>
      <Stat value={total.toFixed(1)} unit="kWh" size="3xl" />
      <Label size="xs" emphasis="secondary">
        Last 24 hours
      </Label>
      <BarChart
        aria-label="Energy usage over the last 24 hours"
        color="chart-5"
        data={energyUsage}
        spark
      />
    </Panel>
  );
}

function MediaCard() {
  return (
    <Panel
      className="home-automation-card home-automation-media"
      role="group"
      aria-label="Now playing"
      border="border"
      gap="sm"
    >
      <View
        className="home-automation-media-content"
        orientation="horizontal"
        align="stretch"
        padding={false}
      >
        <svg
          className="home-automation-album"
          viewBox="0 0 64 64"
          role="img"
          aria-label="Night Signal album cover"
        >
          <rect
            width="64"
            height="64"
            rx="5"
            className="home-automation-album-background"
          />
          <circle
            cx="41"
            cy="22"
            r="13"
            className="home-automation-album-sun"
          />
          <path
            d="M0 49 19 24l14 18 9-10 22 19v13H0Z"
            className="home-automation-album-mountain"
          />
          <path
            d="M0 56 20 47l17 7 27-7v17H0Z"
            className="home-automation-album-ridge"
          />
        </svg>
        <View orientation="vertical" justify="between" gap="sm" padding={false}>
          <View orientation="vertical" gap="none" padding={false}>
            <Label title>Afterglow</Label>
            <Label size="xs" emphasis="secondary">
              Night Signal
            </Label>
          </View>
          <View
            className="home-automation-transport"
            orientation="horizontal"
            align="center"
            gap="sm"
            padding={false}
            wrap
          >
            <View
              className="home-automation-playback"
              orientation="horizontal"
              gap="xs"
              padding={false}
            >
              <Button
                aria-label="Previous track"
                size="xl"
                square
                emphasis="ghost-primary"
              >
                <SkipBack aria-hidden size={20} fill="currentColor" />
              </Button>
              <Button aria-label="Pause" size="xl" square emphasis="secondary">
                <Pause aria-hidden size={20} fill="currentColor" />
              </Button>
              <Button
                aria-label="Next track"
                size="xl"
                square
                emphasis="ghost-primary"
              >
                <SkipForward aria-hidden size={20} fill="currentColor" />
              </Button>
            </View>
            <Slider
              size="xs"
              label={<Volume2 role="img" aria-label="Volume" size={16} />}
              fieldOrientation="horizontal"
              value={volume}
            />
          </View>
        </View>
      </View>
    </Panel>
  );
}

function Weather() {
  return (
    <View orientation="vertical" gap="sm" padding={false}>
      <Label as="h2" title>
        Weather
      </Label>
      <Panel
        className="home-automation-card home-automation-weather"
        role="group"
        aria-label="Today’s weather"
        border="border"
        gap="md"
      >
        <View orientation="horizontal" align="center" gap="sm" padding={false}>
          <CloudSun aria-hidden size={24} />
          <Stat
            value={String(outdoorTemperature.samples.at(-1))}
            unit="°C"
            size="xl"
          />
          <Label size="xs" emphasis="secondary">
            Partly cloudy
          </Label>
        </View>
        {weatherForecast.map(({ label, chartLabel, unit, color, samples }) => (
          <View key={label} orientation="vertical" gap="xs" padding={false}>
            <View
              orientation="horizontal"
              align="center"
              justify="between"
              padding={false}
            >
              <Label size="xs">{label}</Label>
              <Label size="xs" emphasis="secondary">
                {Math.min(...samples)}–{Math.max(...samples)}
                {unit}
              </Label>
            </View>
            <AreaChart
              aria-label={chartLabel}
              data={samples.map((y, index) => ({
                x: index * 3,
                label: formatHour(index * 3),
                y,
              }))}
              color={color}
              padding={false}
              spark
            />
          </View>
        ))}
      </Panel>
    </View>
  );
}

const floorPlanZoomLevels = [80, 100, 120, 140] as const;

function FloorPlan() {
  const [zoomIndex, setZoomIndex] = useState(1);
  const zoom = floorPlanZoomLevels[zoomIndex];

  return (
    <View
      className="home-automation-floor-section"
      orientation="vertical"
      gap="sm"
      padding={false}
    >
      <Label as="h2" title>
        Rooms
      </Label>
      <Canvas
        className="home-automation-canvas home-automation-card"
        aria-label="Floor plan room map"
        role="group"
        depth="1"
        background={null}
        overlays={
          <CanvasOverlay position="bottom-right" surface="translucent">
            <View
              orientation="horizontal"
              align="center"
              gap="xs"
              padding={false}
            >
              <Button
                aria-label="Zoom out of floor plan"
                size="sm"
                emphasis="ghost-primary"
                square
                disabled={zoomIndex === 0}
                onClick={() => setZoomIndex((index) => Math.max(0, index - 1))}
              >
                <Minus aria-hidden size={14} />
              </Button>
              <Label size="xs" role="status" aria-label="Floor plan zoom">
                {zoom}%
              </Label>
              <Button
                aria-label="Zoom into floor plan"
                size="sm"
                emphasis="ghost-primary"
                square
                disabled={zoomIndex === floorPlanZoomLevels.length - 1}
                onClick={() =>
                  setZoomIndex((index) =>
                    Math.min(floorPlanZoomLevels.length - 1, index + 1),
                  )
                }
              >
                <Plus aria-hidden size={14} />
              </Button>
            </View>
          </CanvasOverlay>
        }
      >
        <View className="home-automation-floor-viewport" padding={false}>
          <View
            className="home-automation-floor"
            data-zoom={zoom}
            padding={false}
          >
            <svg
              className="home-automation-floor-drawing"
              viewBox="0 0 320 172"
              role="group"
              aria-label="Architectural floor plan"
            >
              <path
                className="home-automation-floor-fill"
                d="M12 12H308V160H12Z"
              />
              <path
                className="home-automation-floor-detail"
                d="M130 12H220V98H130ZM220 98H308V160H220Z"
              />
              <path
                className="home-automation-floor-walls"
                d="M12 12H308V160H184 M158 160H12V12 M130 12V104 M130 129V160 M220 12V98 M130 98H158 M184 98H248 M274 98H308 M220 98V120 M220 145V160"
              />
              <path
                className="home-automation-floor-doors"
                d="M130 104H105A25 25 0 0 0 130 129 M158 98V72A26 26 0 0 1 184 98 M248 98V72A26 26 0 0 1 274 98 M220 120H245A25 25 0 0 1 220 145 M158 160V134A26 26 0 0 1 184 160"
              />
              {rooms.map(({ id, name, labelX, labelY }) => (
                <text key={id} x={labelX} y={labelY} textAnchor="middle">
                  {name}
                </text>
              ))}
            </svg>
            {rooms.map(
              ({ id, name, person, pet }) =>
                (person || pet) && (
                  <View
                    className={`home-automation-location home-automation-room-${id}`}
                    key={id}
                    align="center"
                    justify="center"
                    orientation="horizontal"
                    gap="xs"
                    padding={false}
                  >
                    {[person, pet].map(
                      (occupant) =>
                        occupant && (
                          <Avatar
                            key={occupant.name}
                            role="img"
                            aria-label={`${occupant.name} in ${name}`}
                            alt={occupant.name}
                            fallback={occupant.initials}
                            size="xl"
                            src={occupant.portrait}
                          />
                        ),
                    )}
                  </View>
                ),
            )}
          </View>
        </View>
      </Canvas>
    </View>
  );
}

export default function HomeAutomationExample() {
  return (
    <Panel
      aria-label="Home automation example"
      role="region"
      className="home-automation-shell"
      border="border"
      gap="none"
      padding={false}
    >
      <View
        className="home-automation-top-bar"
        role="group"
        aria-label="Home"
        orientation="horizontal"
        align="center"
        gap="sm"
      >
        <House aria-hidden size={20} />
        <Label size="lg" title>
          Cedar House
        </Label>
      </View>

      <Panel className="home-automation-sidebar" aria-label="Home sidebar">
        <Navigation
          aria-label="Home controls"
          orientation="vertical"
          activeId="overview"
          items={navigation}
          size="md"
          gap="xl"
        />
      </Panel>

      <Panel className="home-automation-dashboard" depth="2">
        <View orientation="vertical" gap="sm" padding={false}>
          <Label as="h2" title>
            Stats
          </Label>
          <View className="home-automation-monitoring" padding={false}>
            {climate.map((reading) => (
              <ClimateCard key={reading.label} reading={reading} />
            ))}
            <ClimateCard reading={outdoorTemperature} />
            <EnergyCard />
          </View>
        </View>

        <View className="home-automation-overview" padding={false}>
          <FloorPlan />
          <View orientation="vertical" gap="sm" padding={false}>
            <Label as="h2" title>
              Now playing
            </Label>
            <MediaCard />
          </View>
          <Weather />
        </View>

        <View orientation="vertical" gap="sm" padding={false}>
          <Label as="h2" title>
            Lights
          </Label>
          <View className="home-automation-lights" padding={false}>
            {lights.map(({ name, room, on, icon: Icon }) => (
              <Panel
                className="home-automation-card"
                key={name}
                border="border"
                gap="sm"
              >
                <View
                  orientation="horizontal"
                  align="center"
                  justify="between"
                  padding={false}
                >
                  <Icon
                    aria-hidden
                    className={on ? "home-automation-light-on" : undefined}
                    size={20}
                  />
                  <Switch
                    aria-label={`${room} ${name.toLowerCase()}`}
                    size="md"
                    checked={on}
                    readOnly
                  />
                </View>
                <View orientation="vertical" gap="none" padding={false}>
                  <Label title>{name}</Label>
                  <Label size="xs" emphasis="secondary">
                    {room} · {on ? "On" : "Off"}
                  </Label>
                </View>
              </Panel>
            ))}
          </View>
        </View>
      </Panel>

      <Panel
        className="home-automation-status-bar"
        padding={false}
        border="border"
        emphasis="ghost-tertiary"
      >
        <View
          role="group"
          aria-label="Home status"
          size="sm"
          orientation="horizontal"
          align="center"
          justify="center"
          gap="xl"
          wrap
        >
          <Badge color="success" emphasis="secondary" size="xs">
            <Indicator color="success" size="xs" />
            All systems online
          </Badge>
          {systemMetrics.map(({ label, unit, color, samples }) => (
            <View
              className="home-automation-system-metric"
              key={label}
              orientation="horizontal"
              align="center"
              gap="xs"
              padding={false}
            >
              <Label size="xs">
                {label} {samples.at(-1)}
                {unit}
              </Label>
              <AreaChart
                className="home-automation-system-spark"
                aria-label={`${label} usage over the last nine minutes`}
                data={samples.map((y, minute) => ({ x: minute, y }))}
                color={color}
                padding={false}
                spark
              />
            </View>
          ))}
        </View>
      </Panel>
    </Panel>
  );
}
