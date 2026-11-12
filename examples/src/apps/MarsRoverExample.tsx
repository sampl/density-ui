// cspell:ignore Jezero Mastcam Navcam Hazcam Sol MMRTG Mbps multispectral Unstow topbar LMST MSSS WATSON watson
import { useId, useState, type CSSProperties } from "react";
import { ExampleResizeRail } from "./ExampleResizeRail";
import { useExamplePaneSizes } from "./useExamplePaneSizes";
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
  MapCompass,
  MapLocationDot,
  MapScale,
  MeterLinear,
  NumberInput,
  Progress,
  ScrollArea,
  Select,
  Separator,
  Slider,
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
  Crosshair,
  Ellipsis,
  FlaskConical,
  Pause,
  Radio,
  RotateCcw,
  Route,
  Settings2,
  ShieldCheck,
  Signal,
  Satellite,
  ScanLine,
} from "lucide-react";
import nasaLogo from "../assets/mars/nasa-logo.svg?url";
import roverScene from "../assets/mars/rover-scene.jpg?url";
import orbitalScene from "../assets/mars/jezero-orbital.jpg?url";
import navigationStill from "../assets/mars/navcam-tracks.jpg?url";
import hazardStill from "../assets/mars/hazcam-first-drive.jpg?url";
import rockStill from "../assets/mars/watson-abrasion.jpg?url";
import "./mars-rover.css";
import "./example-app-root.css";

const routeStops = [
  {
    id: "01",
    title: "Landing overlook",
    detail: "Panorama captured · 09:12",
    complete: true,
  },
  {
    id: "02",
    title: "Ripple crossing",
    detail: "Traverse complete · 09:38",
    complete: true,
  },
  {
    id: "03",
    title: "Delta approach",
    detail: "Driving · 42 m remaining",
    active: true,
  },
  { id: "04", title: "Little ridge", detail: "Abrasion + multispectral scan" },
  { id: "05", title: "Core site alpha", detail: "Collect rock core · Tube 24" },
  { id: "06", title: "Evening waypoint", detail: "Park + downlink · 14:30" },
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
          <CanvasOverlay position="top-left" surface="translucent" padding>
            <Text size="xs" className="mars-monospace">
              LOCAL TRAVERSE / 1:2,500
            </Text>
          </CanvasOverlay>
          <CanvasOverlay
            position="top-left"
            surface="translucent"
            padding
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
                padding={false}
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
          <CanvasOverlay position="top-right" surface="translucent">
            <Button
              square
              size="xs"
              appearance="ghost"
              emphasis="secondary"
              aria-label="Center map on rover"
            >
              <Crosshair size={13} aria-hidden="true" />
            </Button>
          </CanvasOverlay>
          <CanvasOverlay position="bottom-left" surface="translucent" padding>
            <MapScale metersPerPixel={0.5} maxWidth={80} size="xs" />
          </CanvasOverlay>
          <CanvasOverlay position="bottom-right" surface="translucent" padding>
            <Text size="xs" className="mars-monospace">
              18.44° N / 77.45° E
            </Text>
          </CanvasOverlay>
        </>
      }
    >
      <svg
        viewBox="0 0 600 260"
        preserveAspectRatio="xMidYMid slice"
        className="mars-topography"
        role="img"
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
          d="M65 210L121 192L177 159L239 149L281 127"
          className="mars-map-tracks"
        />
        <path
          d="M281 127L345 107L402 124L467 93L530 69"
          className="mars-map-planned"
        />
        <g className="mars-waypoints">
          <circle cx="121" cy="192" r="6" />
          <circle cx="239" cy="149" r="6" />
          <circle cx="345" cy="107" r="7" />
          <circle cx="467" cy="93" r="7" />
          <circle cx="530" cy="69" r="7" />
        </g>
        <g className="mars-map-labels">
          <text x="101" y="178">
            01
          </text>
          <text x="218" y="135">
            02
          </text>
          <text x="335" y="89">
            04 / LITTLE RIDGE
          </text>
          <text x="450" y="76">
            05
          </text>
          <text x="515" y="52">
            06
          </text>
          <text x="25" y="47">
            JEZERO DELTA
          </text>
        </g>
        <foreignObject x="263" y="109" width="36" height="36">
          <View
            border="none"
            depth={0}
            padding={false}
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
    label: (
      <span className="mars-avoidance-enabled">
        <Indicator color="success" size="2xs" />
        Enabled
      </span>
    ),
  },
  { value: "disabled", label: "Disabled" },
];

function DriveControls() {
  const [avoidance, setAvoidance] = useState("enabled");
  const [wheelSlip, setWheelSlip] = useState<number | null>(3.2);

  return (
    <View
      role="group"
      aria-label="Drive controls"
      gap="sm"
      padding={false}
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
      <View orientation="horizontal" padding gap="sm" align="center">
        <View
          border="none"
          align="center"
          padding={false}
          gap="xs"
          size="sm"
          className="mars-direction-pad"
          layout="grid"
        >
          <Button square aria-label="Drive forward" emphasis="secondary">
            <ArrowUp size={16} />
          </Button>
          <Button square aria-label="Steer left" emphasis="secondary">
            <ArrowLeft size={16} />
          </Button>
          <Button square aria-label="Hold position" emphasis="primary">
            <Pause size={16} />
          </Button>
          <Button square aria-label="Steer right" emphasis="secondary">
            <ArrowRight size={16} />
          </Button>
          <Button square aria-label="Drive backward" emphasis="secondary">
            <ArrowDown size={16} />
          </Button>
        </View>
        <View padding={false} gap="sm">
          <Reading label="Ground speed" value="0.042" unit="m/s" />
          <Reading label="Steering" value="+12.4" unit="°" />
        </View>
      </View>
      <View padding={false} gap="xs">
        <View orientation="horizontal" padding={false} justify="between">
          <Text emphasis="secondary">Speed limit</Text>
          <Text className="mars-monospace">0.06 m/s</Text>
        </View>
        <Slider aria-label="Drive speed limit" value={60} />
      </View>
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
      <Field label="Wheel slip" orientation="horizontal" controlAlign="end">
        <NumberInput
          size="xs"
          emphasis="secondary"
          value={wheelSlip}
          onValueChange={setWheelSlip}
          step={0.1}
          childrenEnd="%"
        />
      </Field>
      <Button emphasis="secondary">
        <Pause size={13} />
        Pause traverse
      </Button>
    </View>
  );
}

function ArmControls() {
  return (
    <View
      border="none"
      role="group"
      aria-label="Robotic arm controls"
      gap="sm"
      depth={0}
      className="mars-control-section"
    >
      <Heading
        padding={false}
        title="Robotic arm"
        childrenStart={<Settings2 size={15} />}
        childrenEnd={
          <Badge size="xs" emphasis="secondary">
            Stowed
          </Badge>
        }
      />
      <Select
        aria-label="Arm pose"
        value="travel"
        readOnly
        items={[
          { value: "travel", label: "Travel / stowed" },
          { value: "survey", label: "Surface survey" },
          { value: "sample", label: "Sample collection" },
        ]}
      />
      <svg
        viewBox="0 0 240 85"
        role="img"
        aria-label="Robotic arm in travel pose"
        className="mars-arm-diagram"
      >
        <g className="mars-arm-guide">
          <path d="M16 70H224M25 15V75M85 15V75M145 15V75M205 15V75" />
        </g>
        <g className="mars-arm-body">
          <path d="M45 66L78 30L156 48L195 30" />
          <circle cx="45" cy="66" r="7" />
          <circle cx="78" cy="30" r="7" />
          <circle cx="156" cy="48" r="7" />
          <path d="M190 22L203 28L200 38L187 32Z" />
        </g>
      </svg>
      <View layout="grid" columns={3} padding={false} gap="xs">
        <Reading label="Shoulder" value="−18.0°" />
        <Reading label="Elbow" value="42.6°" />
        <Reading label="Wrist" value="90.0°" />
      </View>
      <Separator />
      <View orientation="horizontal" padding={false} justify="between">
        <Text emphasis="secondary">Tool selected</Text>
        <Text>Rotary corer</Text>
      </View>
      <View orientation="horizontal" padding={false} justify="between">
        <Text emphasis="secondary">Sample tube</Text>
        <Text className="mars-monospace">24 / 43 · Empty</Text>
      </View>
      <View orientation="horizontal" padding={false} justify="between">
        <Text emphasis="secondary">Contact force</Text>
        <Text className="mars-monospace">0.0 N</Text>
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
      padding={false}
      gap="none"
      className="mars-route-plan"
    >
      <View border="none" depth={0} gap="sm">
        <Heading
          padding={false}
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
        <View orientation="horizontal" padding={false} justify="between">
          <Text emphasis="secondary">Traverse progress</Text>
          <Text className="mars-monospace">218 / 340 m</Text>
        </View>
        <Progress aria-label="Traverse progress" value={64} />
        <View orientation="horizontal" padding={false} gap="xs">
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
        <View border="none" depth={0} gap="sm">
          <Text emphasis="secondary" size="xs" className="mars-monospace">
            ROUTE / COLLECTION TASKS
          </Text>
          <Timeline
            aria-label="Planned route and collection stops"
            showHairline
            items={routeStops.map((stop) => ({
              id: stop.id,
              title: stop.title,
              detail: stop.detail,
              childrenStart: stop.complete ? (
                <Check size={13} />
              ) : (
                <Text className="mars-monospace" size="xs">
                  {stop.id}
                </Text>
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
      padding={false}
      gap="none"
    >
      <View
        border="none"
        depth={0}
        gap="sm"
        size="xs"
        className="mars-payload-content"
      >
        <Heading
          padding={false}
          title="Science payload"
          childrenStart={<FlaskConical size={15} />}
        />
        <ScrollArea
          className="mars-payload-scroll"
          aria-label="Science payload readings"
          scrollbarVisibility="always"
        >
          <View border="none" depth={0} padding={false} gap="sm">
            <View orientation="horizontal" padding={false} justify="between">
              <Text emphasis="secondary">Samples sealed</Text>
              <Text className="mars-monospace">23 / 43</Text>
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
            <View orientation="horizontal" padding={false} justify="between">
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
            <View orientation="horizontal" padding={false} justify="between">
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
      padding={false}
      gap="none"
      size="sm"
      className="example-app-root mars-shell"
    >
      <View
        orientation="horizontal"
        wrap
        align="center"
        justify="between"
        className="mars-topbar"
      >
        <View orientation="horizontal" align="center" padding={false} gap="sm">
          <img src={nasaLogo} alt="NASA" className="mars-nasa-logo" />
          <Heading
            padding={false}
            title="PERSEVERANCE"
            subtitle="Surface operations / Jezero crater"
          />
        </View>

        <View
          orientation="horizontal"
          align="center"
          padding={false}
          className="mars-topbar-status"
        >
          <Text className="mars-monospace" size="xs">
            SOL 1,248 · 10:42:18 LMST
          </Text>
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
        padding={false}
        gap="none"
        className="mars-workspace"
        layout="grid"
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
          padding={false}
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
                  padding
                >
                  <View
                    orientation="horizontal"
                    padding={false}
                    gap="xs"
                    align="center"
                  >
                    <Camera size={12} />
                    <Text size="xs" className="mars-monospace">
                      EXTERNAL / NASA SELFIE
                    </Text>
                  </View>
                </CanvasOverlay>
                <CanvasOverlay
                  position="top-right"
                  surface="translucent"
                  padding
                >
                  <View padding={false} gap="xs">
                    <Text className="mars-monospace" size="xs">
                      HDG 072.4° ENE
                    </Text>
                    <Text className="mars-monospace" size="xs">
                      PITCH +4.2° / ROLL −1.8°
                    </Text>
                  </View>
                </CanvasOverlay>
                <CanvasOverlay
                  position="bottom-right"
                  surface="translucent"
                  padding
                >
                  <View
                    orientation="horizontal"
                    padding={false}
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
                  padding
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
            <View
              border="none"
              depth={0}
              className="mars-science-label"
              align="start"
              padding={false}
              gap="none"
            >
              <Badge
                emphasis="primary"
                size="xs"
                childrenStart={<ScanLine size={11} />}
              >
                03 · Delta approach
              </Badge>
              <Badge emphasis="secondary" size="xs">
                42 m / Basalt outcrop
              </Badge>
            </View>
          </Canvas>
          <View
            border="none"
            depth={0}
            className="mars-camera-strip"
            layout="grid"
            columns={3}
            padding={false}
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
          padding={false}
          gap="none"
          className="mars-right-sidebar"
        >
          <RoutePlan />
          <Separator />
          <ArmControls />
          <Separator />
          <SciencePayload />
          <Separator />
          <View border="none" depth={0} gap="sm">
            <Heading
              padding={false}
              title="Power & thermal"
              childrenStart={<BatteryCharging size={15} />}
            />
            <View orientation="horizontal" padding={false} justify="between">
              <Text emphasis="secondary">Battery</Text>
              <Text className="mars-monospace">84% · 28.6 V</Text>
            </View>
            <MeterLinear
              aria-label="Battery charge"
              value={84}
              segments={20}
              size="xs"
            />
            <View orientation="horizontal" padding={false} justify="between">
              <Text emphasis="secondary">MMRTG output</Text>
              <Text className="mars-monospace">108 W</Text>
            </View>
            <View orientation="horizontal" padding={false} justify="between">
              <Text emphasis="secondary">Electronics / ambient</Text>
              <Text className="mars-monospace">+21 / −63 °C</Text>
            </View>
          </View>
        </View>
      </View>
      <View
        border="none"
        depth={0}
        padding={false}
        emphasis="tertiary"
        className="mars-footer"
      >
        <View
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
            padding={false}
            gap="sm"
            className="mars-status-group"
          >
            <View
              orientation="horizontal"
              align="center"
              padding={false}
              gap="xs"
              className="mars-status-item"
            >
              <ShieldCheck size={12} />
              <Text>All subsystems nominal</Text>
            </View>
            <View
              orientation="horizontal"
              align="center"
              padding={false}
              gap="xs"
              className="mars-status-item"
            >
              <Satellite size={12} />
              <Text>Orbiter relay · 2.1 Mbps</Text>
            </View>
            <View
              orientation="horizontal"
              align="center"
              padding={false}
              gap="xs"
              className="mars-status-item"
            >
              <Radio size={12} />
              <Text>Earth delay 12m 24s</Text>
            </View>
          </View>
          <View
            orientation="horizontal"
            align="center"
            padding={false}
            gap="xs"
            className="mars-status-group"
          >
            <Text>Static mission showcase · NASA/JPL-Caltech/MSSS</Text>
            <ChevronRight size={12} />
            <Text className="mars-monospace">SEQ 01248.07</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
