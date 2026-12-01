import { examplePortraits, examplePetPortrait } from "../../examplePortraits";
import { useId } from "react";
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
  Text,
  Navigation,
  Slider,
  Stat,
  Switch,
  View,
  Zoom,
} from "density-ui/react";
import {
  CloudSun,
  Droplets,
  Lamp,
  LayoutDashboard,
  Lightbulb,
  Pause,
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
import "../example-app-root.css";

import albumCover from "./assets/afterglow.webp?url";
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
    chart: "area",
    label: "Temperature",
    chartLabel: "Today’s temperature forecast",
    unit: " °C",
    color: "chart-4",
    samples: [13, 12, 14, 18, 21, 20, 18, 15],
  },
  {
    chart: "bar",
    label: "Chance of precip",
    chartLabel: "Today’s precipitation chance forecast",
    unit: "%",
    color: "chart-3",
    samples: [
      10, 8, 6, 5, 5, 7, 10, 12, 15, 20, 24, 30, 35, 37, 39, 40, 36, 31, 25, 21,
      18, 15, 12, 10,
    ],
  },
] as const;

const systemMetrics = [
  {
    label: "CPU",
    unit: "%",
    samples: [14, 18, 15, 27, 22, 18, 19, 30, 24],
  },
  {
    label: "Memory",
    unit: "%",
    samples: [57, 57, 58, 58, 59, 61, 60, 60, 61],
  },
  {
    label: "Network",
    unit: " Mbps",
    samples: [3, 4, 9, 6, 13, 5, 7, 11, 8],
  },
] as const;

const volume = 42;

const rooms = [
  {
    id: "living",
    name: "Living room",
    person: {
      name: "Maya",
      initials: "M",
      portrait: examplePortraits[0].src,
    },
    pet: {
      name: "Dog",
      initials: "D",
      portrait: examplePetPortrait.src,
    },
  },
  {
    id: "kitchen",
    name: "Kitchen",
    person: {
      name: "Alex",
      initials: "A",
      portrait: examplePortraits[1].src,
    },
  },
  {
    id: "office",
    name: "Office",
    person: {
      name: "Jules",
      initials: "J",
      portrait: examplePortraits[3].src,
    },
  },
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
  { name: "Wall sconces", room: "Hallway", on: true, icon: Lightbulb },
  { name: "Vanity lights", room: "Bathroom", on: false, icon: Lightbulb },
  { name: "Table lamp", room: "Guest room", on: false, icon: Lamp },
  { name: "Lantern", room: "Front porch", on: true, icon: Lightbulb },
  { name: "String lights", room: "Patio", on: false, icon: Lightbulb },
  { name: "Task light", room: "Laundry room", on: false, icon: Lamp },
  { name: "Track lights", room: "Dining room", on: true, icon: Lightbulb },
  { name: "Workshop light", room: "Garage", on: false, icon: Lightbulb },
];

function ClimateCard({
  reading,
}: {
  reading: (typeof climate)[number] | typeof outdoorTemperature;
}) {
  const { label, unit, range, samples, color, icon: Icon } = reading;
  const current = samples.at(-1)!;

  return (
    <View
      depth={0}
      radius="xl"
      role="group"
      aria-label={label}
      border="border"
      padding="lg"
      gap="sm"
    >
      <View orientation="horizontal" align="center" padding={false} gap="xs">
        <Icon aria-hidden size={16} />
        <Text title>{label}</Text>
      </View>
      <Stat value={String(current)} unit={unit} size="3xl" />
      <Text size="xs" emphasis="secondary">
        {range}
      </Text>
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
    </View>
  );
}

function EnergyCard() {
  const total = energyUsage.reduce((sum, period) => sum + period.value, 0);

  return (
    <View
      depth={0}
      radius="xl"
      role="group"
      aria-label="Energy usage"
      border="border"
      padding="lg"
      gap="sm"
    >
      <View orientation="horizontal" align="center" padding={false} gap="xs">
        <Zap aria-hidden size={16} />
        <Text title>Energy usage</Text>
      </View>
      <Stat value={total.toFixed(1)} unit="kWh" size="3xl" />
      <Text size="xs" emphasis="secondary">
        Last 24 hours
      </Text>
      <BarChart
        aria-label="Energy usage over the last 24 hours"
        color="chart-5"
        data={energyUsage}
        spark
      />
    </View>
  );
}

function MediaCard() {
  const volumeLabelId = useId();

  return (
    <View
      depth={0}
      className="home-automation-media"
      flex="fill"
      radius="xl"
      role="group"
      aria-label="Now playing"
      border="border"
      padding="lg"
      gap="sm"
    >
      <View
        className="home-automation-media-content"
        flex="fill"
        orientation="horizontal"
        align="stretch"
        padding={false}
      >
        <img
          className="home-automation-album"
          src={albumCover}
          alt="Night Signal album cover"
          width={480}
          height={480}
        />
        <View
          flex="fill"
          orientation="vertical"
          justify="between"
          gap="sm"
          padding={false}
        >
          <View orientation="vertical" gap="none" padding={false}>
            <Text title>Afterglow</Text>
            <Text size="xs" emphasis="secondary">
              Night Signal
            </Text>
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
              width="auto"
              orientation="horizontal"
              gap="xs"
              padding={false}
            >
              <Button
                aria-label="Previous track"
                size="xl"
                square
                appearance="ghost"
                emphasis="primary"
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
                appearance="ghost"
                emphasis="primary"
              >
                <SkipForward aria-hidden size={20} fill="currentColor" />
              </Button>
            </View>
            <View
              className="home-automation-volume"
              orientation="horizontal"
              align="center"
              gap="xs"
              padding={false}
            >
              <Volume2 aria-hidden="true" size={16} />
              <span id={volumeLabelId} hidden>
                Volume
              </span>
              <Slider
                aria-labelledby={volumeLabelId}
                size="xs"
                value={volume}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

function Weather() {
  return (
    <View orientation="vertical" gap="sm" padding={false}>
      <Text as="h2" title>
        Weather
      </Text>
      <View
        depth={0}
        className="home-automation-weather"
        flex="fill"
        radius="xl"
        role="group"
        aria-label="Today’s weather"
        border="border"
        padding="lg"
        gap="md"
      >
        <View orientation="horizontal" align="center" gap="sm" padding={false}>
          <CloudSun aria-hidden size={24} />
          <Stat
            value={String(outdoorTemperature.samples.at(-1))}
            unit="°C"
            size="xl"
          />
          <Text size="xs" emphasis="secondary">
            Partly cloudy
          </Text>
        </View>
        <View
          className="home-automation-forecasts"
          orientation="vertical"
          gap="lg"
          padding={false}
        >
          {weatherForecast.map(
            ({ chart, label, chartLabel, unit, color, samples }) => (
              <View key={label} orientation="vertical" gap="xs" padding={false}>
                <View
                  orientation="horizontal"
                  align="center"
                  justify="between"
                  padding={false}
                >
                  <Text size="xs">{label}</Text>
                  <Text size="xs" emphasis="secondary">
                    {Math.min(...samples)}–{Math.max(...samples)}
                    {unit}
                  </Text>
                </View>
                {chart === "bar" ? (
                  <BarChart
                    aria-label={chartLabel}
                    data={samples.map((value, hour) => ({
                      label: formatHour(hour),
                      value,
                    }))}
                    color={color}
                    padding={false}
                    spark
                  />
                ) : (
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
                )}
              </View>
            ),
          )}
        </View>
      </View>
    </View>
  );
}

function FloorPlan() {
  return (
    <View
      className="home-automation-floor-section"
      orientation="vertical"
      gap="sm"
      padding={false}
    >
      <Text as="h2" title>
        Rooms
      </Text>
      <Canvas
        className="home-automation-canvas"
        aria-label="Floor plan room map"
        role="group"
        depth={0}
        background="dots"
        overlays={
          <CanvasOverlay position="bottom-right" surface="translucent">
            <Zoom
              size="sm"
              appearance="ghost"
              emphasis="primary"
              zoomInLabel="Zoom into floor plan"
              zoomOutLabel="Zoom out of floor plan"
              zoomInDisabled
              zoomOutDisabled
            />
          </CanvasOverlay>
        }
      >
        <View className="home-automation-floor-viewport" padding={false}>
          <View className="home-automation-floor" padding={false}>
            <svg
              className="home-automation-floor-drawing"
              viewBox="0 0 320 172"
              preserveAspectRatio="xMidYMid meet"
              role="group"
              aria-label="Architectural floor plan"
            >
              <path
                className="home-automation-floor-fill"
                d="M12 12H308V160H12Z"
              />
              <path
                className="home-automation-floor-walls"
                d="M12 12H308V160H184 M158 160H12V12 M130 12V104 M130 129V160 M220 12V98 M130 98H158 M184 98H248 M274 98H308 M220 98V120 M220 145V160"
              />
              <path
                className="home-automation-floor-doors"
                d="M130 104H105A25 25 0 0 0 130 129 M158 98V72A26 26 0 0 1 184 98 M248 98V72A26 26 0 0 1 274 98 M220 120H245A25 25 0 0 1 220 145 M158 160V134A26 26 0 0 1 184 160"
              />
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
    <View
      aria-label="Home automation example"
      role="region"
      rows={["fill", "auto"]}
      className="example-app-root home-automation-shell"
      layout="grid"
      depth={0}
      border="border"
      gap="none"
      padding={false}
    >
      <View
        className="home-automation-workspace"
        layout="grid"
        rows={["fill"]}
        padding={false}
        gap="none"
      >
        <View
          border="inline-end"
          depth={0}
          padding="lg"
          className="home-automation-sidebar"
          aria-label="Home sidebar"
        >
          <Navigation
            aria-label="Home controls"
            orientation="vertical"
            activeId="overview"
            items={navigation}
            size="md"
            gap="xl"
          />
        </View>

        <View scroll padding={false} depth={1}>
          <View border="none" className="home-automation-dashboard">
            <View orientation="vertical" gap="sm" padding={false}>
              <Text as="h2" title>
                Stats
              </Text>
              <View
                columns={["fill", "fill", "fill", "fill"]}
                className="home-automation-monitoring"
                layout="grid"
                padding={false}
              >
                {climate.map((reading) => (
                  <ClimateCard key={reading.label} reading={reading} />
                ))}
                <ClimateCard reading={outdoorTemperature} />
                <EnergyCard />
              </View>
            </View>

            <View
              className="home-automation-overview"
              layout="grid"
              padding={false}
            >
              <FloorPlan />
              <View orientation="vertical" gap="sm" padding={false}>
                <Text as="h2" title>
                  Now playing
                </Text>
                <MediaCard />
              </View>
              <Weather />
            </View>

            <View orientation="vertical" gap="sm" padding={false}>
              <Text as="h2" title>
                Lights
              </Text>
              <View
                columns={["fill", "fill", "fill", "fill"]}
                className="home-automation-lights"
                layout="grid"
                padding={false}
              >
                {lights.map(({ name, room, on, icon: Icon }) => (
                  <View
                    depth={0}
                    radius="xl"
                    key={name}
                    border="border"
                    padding="lg"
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
                      <Text title>{name}</Text>
                      <Text size="xs" emphasis="secondary">
                        {room} · {on ? "On" : "Off"}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      </View>

      <View
        depth={0}
        className="home-automation-status-bar"
        padding={false}
        border="border"
        emphasis="tertiary"
      >
        <View
          className="home-automation-status-layout"
          layout="grid"
          role="group"
          aria-label="Home status"
          size="sm"
          align="center"
          gap="lg"
        >
          <View
            className="home-automation-status-start"
            orientation="horizontal"
            padding={false}
          >
            <Badge color="success" emphasis="secondary" size="xs">
              <Indicator color="success" size="xs" />
              All systems online
            </Badge>
          </View>
          <View
            className="home-automation-status-end"
            orientation="horizontal"
            align="center"
            justify="end"
            gap="xl"
            padding={false}
            wrap
          >
            {systemMetrics.map(({ label, unit, samples }) => (
              <View
                className="home-automation-system-metric"
                key={label}
                orientation="horizontal"
                align="center"
                gap="xs"
                padding={false}
              >
                <Text size="xs">
                  {label} {samples.at(-1)}
                  {unit}
                </Text>
                <AreaChart
                  className="home-automation-system-spark"
                  aria-label={`${label} usage over the last nine minutes`}
                  data={samples.map((y, minute) => ({ x: minute, y }))}
                  color="neutral"
                  padding={false}
                  spark
                />
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
