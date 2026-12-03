// cspell:ignore Jezero Mastcam Navcam Hazcam Sol MMRTG Mbps multispectral Unstow topbar LMST MSSS WATSON watson
import { useId, useState, type CSSProperties } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import MarsRoverArm3D from "./MarsRoverArm3D";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import {
  Badge,
  Button,
  ButtonGroup,
  CameraPreview,
  Canvas,
  CanvasOverlay,
  Field,
  Heading,
  Indicator,
  InfoHover,
  MapCompass,
  MapLocationDot,
  MapMarker,
  MapScale,
  MeterLinear,
  NumberInput,
  Progress,
  ScrollArea,
  Select,
  Separator,
  Stat,
  Text,
  Timeline,
  ToggleGroup,
  View,
} from "density-ui/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BatteryCharging,
  Camera,
  Check,
  ChevronRight,
  Ellipsis,
  FlaskConical,
  Radio,
  RotateCcw,
  Route,
  Settings2,
  ShieldCheck,
  Signal,
  Satellite,
} from "lucide-react";
import nasaLogo from "./assets/nasa-logo.svg?url";
import roverScene from "./assets/rover-scene.jpg?url";
import orbitalScene from "./assets/jezero-orbital.jpg?url";
import navigationStill from "./assets/navcam-tracks.jpg?url";
import hazardStill from "./assets/hazcam-first-drive.jpg?url";
import rockStill from "./assets/watson-abrasion.jpg?url";
import "./mars-rover.css";
import "../example-app-root.css";

const landingSite = { x: 65, y: 161 };

const routeStops = [
  {
    id: "01",
    title: "Landing overlook",
    detail: "Panorama captured · 09:12",
    complete: true,
    waypoint: { x: 121, y: 153 },
  },
  {
    id: "02",
    title: "Ripple crossing",
    detail: "Traverse complete · 09:38",
    complete: true,
    waypoint: { x: 239, y: 141 },
  },
  {
    id: "03",
    title: "Delta approach",
    detail: "Driving · 42 m remaining",
    active: true,
    waypoint: { x: 321, y: 118, showTitle: true },
  },
  {
    id: "04",
    title: "Little ridge",
    detail: "Abrasion + multispectral scan",
    waypoint: { x: 390, y: 127, showTitle: true },
  },
  {
    id: "05",
    title: "Core site alpha",
    detail: "Collect rock core · Tube 24",
    waypoint: { x: 465, y: 116 },
  },
  {
    id: "06",
    title: "Evening waypoint",
    detail: "Park + downlink · 14:30",
    waypoint: { x: 510, y: 107 },
  },
];

function Reading({
  label,
  value,
  unit,
  orientation = "vertical",
}: {
  label: string;
  value: string;
  unit?: string;
  orientation?: "horizontal" | "vertical";
}) {
  return (
    <Stat
      label={label}
      value={value}
      unit={unit}
      monospace
      size="sm"
      orientation={orientation}
    />
  );
}

function TopographicMap() {
  return (
    <Canvas
      aria-label="Jezero traverse map"
      background={null}
      overlays={
        <>
          <CanvasOverlay position="top-left" surface="translucent" padding="md">
            <Stat
              size="xs"
              fontFamily="mono"
              value="LOCAL TRAVERSE / 1:2,500"
            />
          </CanvasOverlay>
          <CanvasOverlay
            position="top-left"
            surface="translucent"
            padding="md"
            role="group"
            aria-label="Route legend"
          >
            {[
              { label: "Completed", className: "mars-map-tracks" },
              { label: "Planned", className: "mars-map-planned" },
            ].map(({ label, className }) => (
              <View
                key={label}
                orientation="horizontal"
                align="center"
                gap="xs"
                padding="none"
              >
                <svg width="28" height="8" aria-hidden="true">
                  <path d="M0 4H28" className={className} />
                </svg>
                <Text size="xs">{label}</Text>
              </View>
            ))}
          </CanvasOverlay>
          <CanvasOverlay position="top-right" surface="transparent">
            <MapCompass angle={72} size="sm" label="Traverse map compass" />
          </CanvasOverlay>
          <CanvasOverlay
            position="bottom-left"
            surface="translucent"
            padding="md"
          >
            <MapScale metersPerPixel={0.5} maxWidth={80} size="xs" />
          </CanvasOverlay>
          <CanvasOverlay
            position="bottom-right"
            surface="translucent"
            padding="md"
          >
            <Stat size="xs" fontFamily="mono" value="18.44° N / 77.45° E" />
          </CanvasOverlay>
        </>
      }
    >
      <svg
        viewBox="0 0 600 260"
        preserveAspectRatio="xMidYMid slice"
        className="mars-topography"
        role="group"
        aria-label="Completed tracks and planned science waypoints"
      >
        <defs>
          <pattern
            id="mars-map-grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path d="M40 0H0V40" className="mars-grid-line" />
          </pattern>
        </defs>
        <image
          href={orbitalScene}
          width="600"
          height="260"
          preserveAspectRatio="xMidYMid slice"
        />
        <rect width="600" height="260" className="mars-map-ground" />
        <g className="mars-contours">
          <path d="M-20 65C100 160 120-20 260 50S420 160 620 35M-20 86C100 181 125 4 260 72S430 180 620 58M-20 111C100 202 132 30 260 94S440 200 620 83M-20 140C100 223 140 57 260 119S450 224 620 109M-20 170C100 247 150 85 260 145S460 249 620 137M-20 205C100 273 165 116 260 172S480 273 620 165M-20 240C100 303 180 148 260 201S490 300 620 197" />
          <path d="M415 18C390 70 465 95 505 53S472-20 415 18ZM427 26C407 62 459 79 488 50S463-6 427 26Z" />
          <path d="M60 150C10 185 70 250 135 218S110 120 60 150ZM70 164C40 189 78 229 117 208S103 141 70 164Z" />
        </g>
        <rect width="600" height="260" fill="url(#mars-map-grid)" />
        <path
          d={`M${landingSite.x} ${landingSite.y}C86 161 99 151 121 153C138 154 148 160 165 156C182 152 187 142 203 142C215 142 225 148 239 141C252 135 252 130 265 130L281 127`}
          className="mars-map-tracks"
        />
        <path
          d="M281 127C297 124 307 120 321 118C345 113 356 121 372 126C379 128 383 129 390 127C408 123 418 111 431 112C445 113 451 121 465 116C479 111 484 104 496 106L510 107"
          className="mars-map-planned"
        />
        <foreignObject
          x={landingSite.x}
          y={landingSite.y}
          width={1}
          height={1}
          className="mars-waypoint"
        >
          <MapMarker
            size="xs"
            color="blue"
            label="Landing site"
            aria-label="Landing site"
          />
        </foreignObject>
        {routeStops.map(({ id, title, waypoint: { x, y, showTitle } }) => (
          <foreignObject
            key={id}
            x={x}
            y={y}
            width={1}
            height={1}
            className="mars-waypoint"
          >
            <MapMarker
              size="xs"
              color="blue"
              label={showTitle ? `${id} · ${title}` : id}
              aria-label={`${id} · ${title}`}
            />
          </foreignObject>
        ))}
        <foreignObject
          x="349"
          y="151"
          width={1}
          height={1}
          className="mars-waypoint"
        >
          <MapMarker
            size="xs"
            color="yellow"
            label="Basalt outcrop"
            aria-label="Basalt outcrop"
            labelPosition="right"
          />
        </foreignObject>
        <g className="mars-map-labels">
          <text x="25" y="47">
            JEZERO DELTA
          </text>
        </g>
        <foreignObject x="263" y="109" width="36" height="36">
          <View
            border="none"
            depth={0}
            padding="none"
            aria-label="Rover map position"
            align="center"
            justify="center"
            className="mars-map-position"
          >
            <MapLocationDot
              size="sm"
              accuracyRadius={18}
              label="Rover location"
            />
          </View>
        </foreignObject>
      </svg>
    </Canvas>
  );
}

const obstacleAvoidanceOptions = [
  {
    value: "enabled",
    title: "Enabled",
    childrenStart: <Indicator color="success" size="2xs" />,
  },
  { value: "disabled", title: "Disabled" },
];

const driveReadings = [
  { label: "Ground speed", value: "0.042", unit: "m/s" },
  { label: "Steering", value: "+12.4", unit: "°" },
  { label: "Wheel slip", value: "3.2", unit: "%" },
];

function DriveControls() {
  const [avoidance, setAvoidance] = useState("enabled");
  const [speedLimit, setSpeedLimit] = useState<number | null>(0.06);

  return (
    <View
      role="group"
      aria-label="Drive controls"
      gap="sm"
      padding="none"
      size="xs"
      className="mars-drive-controls"
    >
      <ToggleGroup
        aria-label="Drive mode"
        value={["manual"]}
        items={[
          { value: "manual", label: "Manual" },
          { value: "auto", label: "AutoNav" },
          { value: "precision", label: "Precision" },
        ]}
        size="xs"
      />
      <View orientation="horizontal" padding="md" justify="center">
        <View
          border="none"
          align="center"
          padding="none"
          gap="xs"
          size="lg"
          flex="fixed"
          className="mars-direction-pad"
          width="auto"
          columns={["auto", "auto", "auto"]}
          layout="grid"
        >
          <Button square aria-label="Drive forward" emphasis="secondary">
            <ArrowUp size={20} />
          </Button>
          <Button square aria-label="Steer left" emphasis="secondary">
            <ArrowLeft size={20} />
          </Button>
          <Button square aria-label="Steer right" emphasis="secondary">
            <ArrowRight size={20} />
          </Button>
          <Button square aria-label="Drive backward" emphasis="secondary">
            <ArrowDown size={20} />
          </Button>
        </View>
      </View>
      <Field label="Speed limit" orientation="horizontal" controlAlign="end">
        <NumberInput
          size="xs"
          emphasis="secondary"
          value={speedLimit}
          onValueChange={setSpeedLimit}
          min={0}
          step={0.01}
          childrenEnd="m/s"
        />
      </Field>
      <Field
        label="Obstacle avoidance"
        orientation="horizontal"
        controlAlign="end"
      >
        <Select
          size="xs"
          appearance="filled"
          emphasis="secondary"
          items={obstacleAvoidanceOptions}
          value={avoidance}
          onValueChange={(value) => {
            if (value === "enabled" || value === "disabled")
              setAvoidance(value);
          }}
        />
      </Field>
      <table aria-label="Drive telemetry" className="mars-drive-telemetry">
        <tbody>
          {driveReadings.map(({ label, value, unit }) => (
            <tr key={label}>
              <th scope="row">
                <Text>{label}</Text>
              </th>
              <td>
                <Text fontFamily="mono">{value}</Text>
              </td>
              <td>
                <Text emphasis="secondary">{unit}</Text>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </View>
  );
}

function ArmControls() {
  return (
    <View
      padding="md"
      border="none"
      role="group"
      aria-label="Robotic arm controls"
      gap="sm"
      depth={0}
      className="mars-control-section"
    >
      <Heading
        padding="none"
        title="Robotic arm"
        childrenStart={<Settings2 size={15} />}
        childrenEnd={
          <Select
            aria-label="Arm pose"
            appearance="filled"
            emphasis="secondary"
            value="travel"
            readOnly
            items={[
              { value: "travel", title: "Travel / stowed" },
              { value: "survey", title: "Surface survey" },
              { value: "sample", title: "Sample collection" },
            ]}
          />
        }
      />
      <MarsRoverArm3D />
      <View layout="grid" columns={3} padding="none" gap="xs">
        <Reading label="Shoulder" value="−18.0°" />
        <Reading label="Elbow" value="42.6°" />
        <Reading label="Wrist" value="90.0°" />
      </View>
      <Separator />
      <View orientation="horizontal" padding="none" justify="between">
        <Text emphasis="secondary">Tool selected</Text>
        <Text>Rotary corer</Text>
      </View>
      <View orientation="horizontal" padding="none" justify="between">
        <Text emphasis="secondary">Sample tube</Text>
        <Stat fontFamily="mono" value="24 / 43 · Empty" />
      </View>
      <View orientation="horizontal" padding="none" justify="between">
        <Text emphasis="secondary">Contact force</Text>
        <Stat fontFamily="mono" value="0.0 N" />
      </View>
      <ButtonGroup aria-label="Arm actions">
        <Button emphasis="secondary">
          <RotateCcw size={13} />
          Unstow
        </Button>
        <Button emphasis="secondary" disabled>
          <FlaskConical size={13} />
          Collect sample
        </Button>
      </ButtonGroup>
      <Text size="xs" emphasis="tertiary">
        Arm deployment available when traverse is paused.
      </Text>
    </View>
  );
}

function RoutePlan() {
  return (
    <View
      border="none"
      depth={0}
      role="group"
      aria-label="Route and collection plan"
      padding="none"
      gap="none"
      className="mars-route-plan"
    >
      <View padding="md" border="none" depth={0} gap="sm">
        <Heading
          padding="none"
          title="Sol 1,248 plan"
          subtitle="Delta front campaign"
          childrenEnd={
            <Button
              square
              appearance="ghost"
              emphasis="secondary"
              aria-label="Route options"
            >
              <Route size={15} />
            </Button>
          }
        />
        <View orientation="horizontal" padding="none" justify="between">
          <Text emphasis="secondary">Traverse progress</Text>
          <Stat fontFamily="mono" value="218 / 340 m" />
        </View>
        <Progress aria-label="Traverse progress" value={64} />
        <View orientation="horizontal" padding="none" gap="xs">
          <Badge size="xs" emphasis="secondary">
            6 waypoints
          </Badge>
          <Badge size="xs" emphasis="secondary">
            2 science stops
          </Badge>
        </View>
      </View>
      <Separator />
      <ScrollArea
        className="mars-route-list"
        aria-label="Route tasks"
        scrollbarVisibility="always"
      >
        <View padding="md" border="none" depth={0} gap="sm">
          <Text emphasis="secondary" size="xs" fontFamily="mono">
            ROUTE / COLLECTION TASKS
          </Text>
          <Timeline
            aria-label="Planned route and collection stops"
            showHairline
            items={routeStops.map((stop) => ({
              id: stop.id,
              title: stop.title,
              subtitle: stop.detail,
              childrenStart: stop.complete ? (
                <Check size={13} />
              ) : (
                <Stat size="xs" fontFamily="mono" value={stop.id} />
              ),
              childrenEnd: stop.active ? (
                <Badge size="xs" color="success" emphasis="secondary">
                  Now
                </Badge>
              ) : undefined,
            }))}
          />
        </View>
      </ScrollArea>
    </View>
  );
}

function SciencePayload() {
  return (
    <View
      border="none"
      depth={0}
      role="region"
      aria-label="Science payload"
      className="mars-science-payload"
      padding="none"
      gap="none"
    >
      <View
        padding="md"
        border="none"
        depth={0}
        gap="sm"
        size="xs"
        className="mars-payload-content"
      >
        <Heading
          padding="none"
          title={
            <View
              orientation="horizontal"
              align="center"
              gap="xs"
              padding="none"
              width="auto"
            >
              <Text>Science payload</Text>
              <InfoHover
                aria-label="About science payload"
                tooltip="Sample tube capacity, camera readiness, and ground radar status."
                emphasis="secondary"
                size="xs"
              />
            </View>
          }
          childrenStart={<FlaskConical size={15} />}
        />
        <ScrollArea
          className="mars-payload-scroll"
          aria-label="Science payload readings"
          scrollbarVisibility="always"
        >
          <View border="none" depth={0} padding="none" gap="sm">
            <View orientation="horizontal" padding="none" justify="between">
              <Text emphasis="secondary">Samples sealed</Text>
              <Stat fontFamily="mono" value="23 / 43" />
            </View>
            <MeterLinear
              aria-label="Sample tube capacity"
              value={23}
              max={43}
              segments={22}
              size="xs"
            />
            <Text size="xs" emphasis="tertiary">
              Next: sedimentary rock core at site alpha.
            </Text>
            <View orientation="horizontal" padding="none" justify="between">
              <Text emphasis="secondary">Mastcam-Z</Text>
              <Badge
                color="success"
                appearance="ghost"
                emphasis="secondary"
                size="xs"
              >
                Ready
              </Badge>
            </View>
            <View orientation="horizontal" padding="none" justify="between">
              <Text emphasis="secondary">Ground radar</Text>
              <Badge
                color="success"
                appearance="ghost"
                emphasis="secondary"
                size="xs"
              >
                Recording
              </Badge>
            </View>
          </View>
        </ScrollArea>
      </View>
    </View>
  );
}

export default function MarsRoverExample() {
  const sidebarId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes("mars-rover");
  const sidebarWidth = paneSizes.mission;
  return (
    <View
      role="group"
      aria-label="Mars rover example"
      border="border"
      depth={0}
      padding="none"
      gap="none"
      size="sm"
      className="example-app-root mars-shell"
      overflow="auto"
    >
      <View
        padding="md"
        orientation="horizontal"
        wrap
        align="center"
        justify="between"
        border="block-end"
        flex="fixed"
        className="mars-topbar"
        overflowX="auto"
      >
        <View
          orientation="horizontal"
          align="center"
          padding="none"
          gap="sm"
          flex="fixed"
          width="auto"
        >
          <img src={nasaLogo} alt="NASA" className="mars-nasa-logo" />
          <Heading
            padding="none"
            title="PERSEVERANCE"
            subtitle="Surface operations / Jezero crater"
          />
        </View>

        <View
          orientation="horizontal"
          align="center"
          padding="none"
          className="mars-topbar-status"
          flex="fixed"
          width="auto"
        >
          <Stat size="xs" fontFamily="mono" value="SOL 1,248 · 10:42:18 LMST" />
          <Badge
            color="success"
            emphasis="secondary"
            childrenStart={<Signal size={12} />}
          >
            UHF linked
          </Badge>
        </View>
      </View>
      <View
        border="none"
        depth={0}
        padding="none"
        gap="none"
        className="mars-workspace"
        rows={["fill"]}
        flex="grow"
        layout="grid"
        // eslint-disable-next-line examples/no-raw-styles -- Pass the saved route sidebar width to the rover workspace grid.
        style={
          {
            "--mars-sidebar-width":
              sidebarWidth === undefined ? undefined : `${sidebarWidth}px`,
          } as CSSProperties
        }
      >
        <View
          border="none"
          depth={0}
          padding="none"
          gap="none"
          scroll
          scrollbarVisibility="always"
          className="mars-visual-workspace"
          aria-label="Rover visual workspace"
        >
          <Canvas
            aria-label="Rover external view"
            background={null}
            className="mars-rover-viewport"
            overlays={
              <>
                <CanvasOverlay
                  position="top-left"
                  surface="translucent"
                  padding="md"
                >
                  <View
                    orientation="horizontal"
                    padding="none"
                    gap="xs"
                    align="center"
                  >
                    <Camera size={12} />
                    <Text size="xs" fontFamily="mono">
                      EXTERNAL / NASA SELFIE
                    </Text>
                  </View>
                </CanvasOverlay>
                <CanvasOverlay
                  position="top-right"
                  surface="translucent"
                  padding="md"
                >
                  <View padding="none" gap="xs">
                    <View
                      orientation="horizontal"
                      align="center"
                      gap="xs"
                      padding="none"
                      width="auto"
                    >
                      <Stat
                        size="xs"
                        fontFamily="mono"
                        value="HDG 072.4° ENE"
                      />
                      <InfoHover
                        aria-label="About rover heading"
                        tooltip="Heading shows the rover's direction; pitch and roll show its tilt."
                        emphasis="secondary"
                        size="xs"
                      />
                    </View>
                    <Stat
                      size="xs"
                      fontFamily="mono"
                      value="PITCH +4.2° / ROLL −1.8°"
                    />
                  </View>
                </CanvasOverlay>
                <CanvasOverlay
                  position="bottom-right"
                  surface="translucent"
                  padding="md"
                >
                  <View
                    orientation="horizontal"
                    padding="none"
                    gap="lg"
                    align="baseline"
                  >
                    <Reading
                      label="Speed"
                      value="0.042"
                      unit="m/s"
                      orientation="horizontal"
                    />
                    <Reading
                      label="To waypoint 03"
                      value="42.0"
                      unit="m"
                      orientation="horizontal"
                    />
                    <Reading
                      label="Elevation"
                      value="−2,516"
                      unit="m"
                      orientation="horizontal"
                    />
                  </View>
                </CanvasOverlay>
                <CanvasOverlay
                  position="bottom-left"
                  surface="translucent"
                  padding="md"
                >
                  <DriveControls />
                </CanvasOverlay>
              </>
            }
          >
            <img
              src={roverScene}
              alt="NASA photograph of Perseverance rover on the rocky Martian surface"
              className="mars-rover-image"
            />
            <svg
              viewBox="0 0 900 560"
              className="mars-scene-hud"
              aria-hidden="true"
            >
              <path
                d="M460 560C455 450 495 370 560 295M500 560C490 450 520 370 575 300"
                className="mars-scene-route"
              />
              <g className="mars-science-marker">
                <path d="M620 225v-14h14M654 211h14v14M668 245v14h-14M634 259h-14v-14" />
                <path d="M644 260v28" />
              </g>
            </svg>
          </Canvas>
          <View
            border={["block-start", "block-end"]}
            depth={0}
            layout="grid"
            columns={3}
            padding="none"
            gap="none"
            role="group"
            aria-label="Rover camera views"
          >
            {[
              {
                name: "Navcam",
                caption: "Tracks",
                source: navigationStill,
                description:
                  "Navigation camera archive still showing rover deck and winding tracks toward the crater rim",
              },
              {
                name: "Hazcam",
                caption: "First drive",
                source: hazardStill,
                description:
                  "Hazard camera archive still showing a close wheel, rocks and tracks from the first drive",
              },
              {
                name: "WATSON",
                caption: "Rock detail",
                source: rockStill,
                description:
                  "WATSON archive still showing the tool-marked Kenmore rock abrasion patch",
              },
            ].map(({ name, caption, source, description }) => (
              <CameraPreview
                key={name}
                className="mars-camera"
                image={<img src={source} alt={description} />}
                title={name}
                subtitle={caption}
                childrenEnd={
                  <Button
                    square
                    size="2xs"
                    appearance="ghost"
                    emphasis="primary"
                    aria-label={`${name} camera options`}
                  >
                    <Ellipsis size={14} aria-hidden="true" />
                  </Button>
                }
              />
            ))}
          </View>
          <TopographicMap />
        </View>
        <ExampleResizeRail
          label="Resize mission sidebar"
          controls={sidebarId}
          orientation="vertical"
          controlledSide="after"
          minRem={16}
          otherMinRem={24}
          onResize={(size) => setPaneSize("mission", size)}
        />
        <View
          border="none"
          depth={0}
          role="complementary"
          id={sidebarId}
          aria-label="Mission plan, rover controls and health"
          size="xs"
          padding="none"
          gap="none"
          className="mars-right-sidebar"
          overflow="auto"
        >
          <RoutePlan />
          <Separator />
          <ArmControls />
          <Separator />
          <SciencePayload />
          <Separator />
          <View padding="md" border="none" depth={0} gap="sm">
            <Heading
              padding="none"
              title={
                <View
                  orientation="horizontal"
                  align="center"
                  gap="xs"
                  padding="none"
                  width="auto"
                >
                  <Text>Power &amp; thermal</Text>
                  <InfoHover
                    aria-label="About power and thermal readings"
                    tooltip="Battery charge and voltage, power output, and electronics and ambient temperatures."
                    emphasis="secondary"
                    size="xs"
                  />
                </View>
              }
              childrenStart={<BatteryCharging size={15} />}
            />
            <View orientation="horizontal" padding="none" justify="between">
              <Text emphasis="secondary">Battery</Text>
              <Stat fontFamily="mono" value="84% · 28.6 V" />
            </View>
            <MeterLinear
              aria-label="Battery charge"
              value={84}
              segments={20}
              size="xs"
            />
            <View orientation="horizontal" padding="none" justify="between">
              <Text emphasis="secondary">MMRTG output</Text>
              <Stat fontFamily="mono" value="108 W" />
            </View>
            <View orientation="horizontal" padding="none" justify="between">
              <Text emphasis="secondary">Electronics / ambient</Text>
              <Stat fontFamily="mono" value="+21 / −63 °C" />
            </View>
          </View>
        </View>
      </View>
      <View
        border="block-start"
        depth={0}
        padding="none"
        emphasis="tertiary"
        flex="fixed"
        className="mars-footer"
        overflowX="auto"
      >
        <View
          padding="md"
          role="group"
          aria-label="Mars rover status"
          size="xs"
          orientation="horizontal"
          align="center"
          justify="between"
          gap="md"
          className="mars-status-row"
        >
          <View
            orientation="horizontal"
            align="center"
            padding="none"
            gap="sm"
            flex="fixed"
            width="auto"
          >
            <View
              orientation="horizontal"
              align="center"
              padding="none"
              gap="xs"
              flex="fixed"
              width="auto"
            >
              <ShieldCheck size={12} />
              <Text>All subsystems nominal</Text>
            </View>
            <View
              orientation="horizontal"
              align="center"
              padding="none"
              gap="xs"
              flex="fixed"
              width="auto"
            >
              <Satellite size={12} />
              <Text>Orbiter relay · 2.1 Mbps</Text>
            </View>
            <View
              orientation="horizontal"
              align="center"
              padding="none"
              gap="xs"
              flex="fixed"
              width="auto"
            >
              <Radio size={12} />
              <Text>Earth delay 12m 24s</Text>
            </View>
          </View>
          <View
            orientation="horizontal"
            align="center"
            padding="none"
            gap="xs"
            flex="fixed"
            width="auto"
          >
            <Text>Static mission showcase · NASA/JPL-Caltech/MSSS</Text>
            <ChevronRight size={12} />
            <Stat fontFamily="mono" value="SEQ 01248.07" />
          </View>
        </View>
      </View>
    </View>
  );
}
