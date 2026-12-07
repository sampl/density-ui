// cspell:ignore Singulation Downforce naip
import { useId, useState } from "react";
import {
  Badge,
  BarChart,
  Button,
  CameraPreview,
  Canvas,
  CanvasOverlay,
  Heading,
  Indicator,
  MapCompass,
  MapLocationDot,
  MapScale,
  MeterLinear,
  Progress,
  Stat,
  Table,
  Tabs,
  Text,
  View,
  Zoom,
} from "density-ui/react";
import {
  ArrowLeft,
  CircleArrowUp,
  Crosshair,
  ExternalLink,
  Maximize2,
  Navigation,
  Settings2,
  TriangleAlert,
} from "lucide-react";
import PlantingTractor3D from "./PlantingTractor3D";
import forwardFieldCamera from "./assets/forward-field-camera.jpg?url";
import rearPlanterCamera from "./assets/rear-planter-camera.jpg?url";
import sidePlanterCamera from "./assets/side-planter-camera.jpg?url";
import fieldAerial from "./assets/field-naip.jpg?url";
import "./agriculture-planting.css";
import "../example-app-root.css";

const rowUnits = Array.from({ length: 16 }, (_, index) => index + 1);
const passHeading = 2;
const activePassX = 538;
const tractorCenterY = 345;
const planterRowTop = 45;
const planterBarY = planterRowTop + 8;
const fieldBoundary =
  "M285 289 941 281 948 676 467 676 445 627 393 580 285 553Z";

// Sample statuses are authored illustration categories, not agronomic thresholds.
const recentSpacingSamples = (
  [
    [6.2, "success"],
    [6.8, "success"],
    [5.7, "success"],
    [7.3, "success"],
    [6.4, "success"],
    [6.6, "success"],
    [5.9, "success"],
    [7.1, "success"],
    [6.0, "success"],
    [7.0, "success"],
    [5.5, "warning"],
    [7.5, "warning"],
    [6.3, "success"],
    [6.7, "success"],
    [5.8, "success"],
    [7.2, "success"],
    [6.1, "success"],
    [6.9, "success"],
    [5.6, "success"],
    [7.4, "success"],
    [6.4, "success"],
    [6.6, "success"],
    [4.8, "warning"],
    [8.2, "warning"],
    [6.2, "success"],
    [6.8, "success"],
    [5.4, "warning"],
    [7.6, "warning"],
    [6.3, "success"],
    [6.7, "success"],
    [3.2, "destructive"],
    [9.8, "destructive"],
    [6.0, "success"],
    [7.0, "success"],
    [5.7, "success"],
    [7.3, "success"],
    [6.4, "success"],
    [6.6, "success"],
    [4.1, "warning"],
    [8.9, "warning"],
    [6.1, "success"],
    [6.9, "success"],
    [5.3, "warning"],
    [7.7, "warning"],
    [6.2, "success"],
    [6.8, "success"],
    [5.8, "success"],
    [7.2, "success"],
    [6.4, "success"],
    [6.6, "success"],
  ] as const
).map(([value, color], index) => ({
  label: `Sample ${index + 1} · ${color === "destructive" ? "error" : color}`,
  color,
  value,
}));

function PlantingMap() {
  const fieldClip = useId();
  return (
    <svg
      className="planting-scene"
      viewBox="0 0 980 700"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Field boundary, planting coverage, and tractor guidance"
    >
      <defs>
        <clipPath id={fieldClip}>
          <path d={fieldBoundary} />
        </clipPath>
      </defs>
      <image
        href={fieldAerial}
        width="980"
        height="700"
        preserveAspectRatio="xMidYMid slice"
      />
      <path
        className="planting-field"
        d={fieldBoundary}
        aria-label="Field boundary"
      />
      <g clipPath={`url(#${fieldClip})`}>
        <path
          className="planting-coverage"
          d="M100 60H538V720H100Z"
          aria-label="Completed planting passes"
        />
        <g className="planting-completed-lines">
          {[178, 223, 268, 313, 358, 403, 448, 493].map((x) => (
            <path key={x} d={`M${x} 75V720`} />
          ))}
        </g>
        <g
          className="planting-planned-lines"
          aria-label="Planned guidance passes"
        >
          {[583, 628, 673, 718, 763, 808].map((x) => (
            <path key={x} d={`M${x} 75V720`} />
          ))}
        </g>
        <path
          className="planting-active-coverage"
          d={`M${activePassX - 22} ${tractorCenterY + planterBarY}h44V720h-44Z`}
        />
        <path className="planting-active-line" d={`M${activePassX} 80V720`} />
        <path
          className="planting-headland"
          d="M303 307 923 300 930 658 480 658 459 613 405 565 303 539Z"
        />
      </g>
      <g className="planting-map-labels">
        <text x="538" y="315" textAnchor="middle">
          A
        </text>
        <text x="538" y="645" textAnchor="middle">
          B
        </text>
        <text
          x="210"
          y="490"
          transform="rotate(-90 210 490)"
          className="planting-map-subtitle"
        >
          Farm lane
        </text>
      </g>
      <g
        transform={`translate(${activePassX} ${tractorCenterY})`}
        role="img"
        aria-label="Tractor and 16-row planter"
      >
        <g transform={`rotate(${passHeading})`}>
          <path className="planting-heading-cone" d="M0 -1 -47 -87H47Z" />
          <foreignObject x="-54" y="-66" width="108" height="132">
            <PlantingTractor3D />
          </foreignObject>
        </g>
        <path
          className="planting-implement"
          d={`M0 37V${planterBarY}M-65 ${planterBarY}H65`}
        />
        <g role="group" aria-label="Physical planter row indicators">
          {rowUnits.map((row) => (
            <rect
              key={row}
              x={-63 + (row - 1) * 8}
              y={planterRowTop}
              width="6"
              height="16"
              rx="2"
              role="img"
              aria-label={`Planter row ${row}, ${row === 7 ? "blocked" : "planting normally"}`}
              className={
                row === 7 ? "planting-blocked-unit" : "planting-planter-unit"
              }
            />
          ))}
        </g>
      </g>
      <foreignObject
        x={activePassX - 13}
        y="352"
        width="26"
        height="26"
        overflow="visible"
      >
        <MapLocationDot
          size="xs"
          className="planting-location"
          label="Tractor position"
        />
      </foreignObject>
    </svg>
  );
}

function CameraExpandButton({ label }: { label: string }) {
  return (
    <Button
      square
      size="2xs"
      appearance="ghost"
      emphasis="primary"
      aria-label={label}
    >
      <Maximize2 size={14} aria-hidden="true" />
    </Button>
  );
}

function PlantingReadings() {
  return (
    <View padding="none" gap="none">
      <View
        padding="md"
        depth={0}
        role="group"
        aria-label="Field progress"
        border="border"
        gap="lg"
      >
        <View
          padding="none"
          orientation="horizontal"
          align="center"
          justify="between"
        >
          <Text title>Field progress</Text>
          <Stat value="62" unit="%" size="xl" monospace color="success" />
        </View>
        <Progress
          aria-label="Field planting progress"
          value={62}
          size="lg"
          className="planting-field-progress"
        />
        <Text size="sm" emphasis="secondary">
          49.6 of 80.0 ac planted
        </Text>
      </View>
      <View
        padding="md"
        depth={0}
        role="group"
        aria-label="Spacing consistency"
        border="border"
        gap="lg"
      >
        <Heading padding="none" title={<h3>Spacing consistency</h3>} />
        <Stat
          label="Mean seed spacing"
          value="6.5"
          unit="in"
          size="lg"
          orientation="vertical"
          monospace
        />
        <BarChart
          aria-label="Recent seed spacing samples in inches"
          data={recentSpacingSamples}
          height={105}
          showXAxisLabels={false}
          size="xs"
          padding="none"
        />
        <Text size="sm" emphasis="secondary">
          50 recent samples · Active rows only
        </Text>
      </View>
      <View
        padding="md"
        depth={0}
        role="group"
        aria-label="Placement quality"
        border="border"
        gap="lg"
      >
        <Heading padding="none" title={<h3>Placement quality</h3>} />
        <View layout="grid" columns={3} padding="none" gap="sm">
          <Stat
            label="Singulation"
            value="99.4"
            unit="%"
            size="lg"
            orientation="vertical"
            monospace
          />
          <Stat
            label="Skips"
            value="0.4"
            unit="%"
            size="lg"
            orientation="vertical"
            monospace
          />
          <Stat
            label="Multiples"
            value="0.2"
            unit="%"
            size="lg"
            orientation="vertical"
            monospace
          />
        </View>
        <View padding="none" orientation="horizontal" justify="between">
          <Text size="sm" emphasis="secondary">
            Planting depth
          </Text>
          <Text size="sm">2.0 in</Text>
        </View>
        <View padding="none" orientation="horizontal" justify="between">
          <Text size="sm" emphasis="secondary">
            Row spacing
          </Text>
          <Text size="sm">16 rows · 30 in</Text>
        </View>
      </View>
      <View
        padding="md"
        depth={0}
        role="group"
        aria-label="Ground contact"
        border="border"
        gap="lg"
      >
        <Heading padding="none" title={<h3>Ground contact</h3>} />
        <View layout="grid" columns={2} padding="none" gap="sm">
          <Stat
            label="Applied downforce"
            value="120"
            unit="lb"
            size="lg"
            orientation="vertical"
            monospace
          />
          <Stat
            label="Measured margin"
            value="80"
            unit="lb"
            size="lg"
            orientation="vertical"
            monospace
          />
        </View>
        <View padding="none" gap="sm">
          <View padding="none" orientation="horizontal" justify="between">
            <Text size="sm" emphasis="secondary">
              Gauge-wheel contact
            </Text>
            <Stat value="99.1" unit="%" size="lg" monospace />
          </View>
          <MeterLinear
            aria-label="Gauge-wheel ground contact"
            value={99.1}
            max={100}
            size="lg"
            color="chart-2"
          />
          <Text size="sm" emphasis="secondary">
            Target margin 75 lb
          </Text>
        </View>
      </View>
      <View
        padding="md"
        depth={0}
        role="group"
        aria-label="Seed system"
        border="border"
        gap="lg"
      >
        <Heading padding="none" title={<h3>Seed system</h3>} />
        <View layout="grid" columns={2} padding="none" gap="sm">
          <Stat
            label="Vacuum"
            value="16.5"
            unit="in H₂O"
            size="lg"
            orientation="vertical"
            monospace
          />
          <Stat
            label="Seed remaining"
            value="68"
            unit="%"
            size="lg"
            orientation="vertical"
            monospace
          />
        </View>
        <Text size="sm" emphasis="secondary">
          Estimated seed coverage 42.0 ac
        </Text>
      </View>
    </View>
  );
}

function PlantingPrescription() {
  return (
    <View
      padding="md"
      depth={0}
      role="group"
      aria-label="Planting prescription"
      border="border"
      gap="lg"
    >
      <View padding="none" gap="sm">
        <Heading padding="none" title={<h2>Planting prescription</h2>} />
        <View padding="none" orientation="horizontal">
          <Button
            size="sm"
            emphasis="secondary"
            radius="full"
            aria-label="Open prescription"
          >
            Open prescription <ExternalLink size={16} aria-hidden="true" />
          </Button>
        </View>
      </View>
      <View padding="none" gap="xs">
        <View
          padding="none"
          orientation="horizontal"
          align="center"
          justify="between"
        >
          <Text title>Cedar CX-114</Text>
          <Badge size="sm" emphasis="secondary">
            Corn
          </Badge>
        </View>
        <Text size="sm" emphasis="secondary">
          Fictional sample hybrid
        </Text>
      </View>
      <View
        padding="none"
        orientation="horizontal"
        justify="between"
        align="center"
      >
        <Text title>Zone B · Loam</Text>
        <Badge size="sm" color="success" emphasis="secondary">
          Active
        </Badge>
      </View>
      <View padding="none" gap="sm">
        <View layout="grid" columns={2} padding="none">
          <Stat
            label="Prescribed"
            value="32,000"
            size="lg"
            orientation="vertical"
            monospace
          />
          <Stat
            label="Actual"
            value="30,000"
            size="lg"
            orientation="vertical"
            monospace
          />
        </View>
        <Text size="sm" emphasis="secondary">
          seeds/ac · Actual across all 16 rows
        </Text>
      </View>
      <View role="group" aria-label="Zone population rates" padding="none">
        <Table
          size="sm"
          dividers
          columns={[
            { key: "zone", header: "Zone" },
            { key: "rate", header: "seeds/ac" },
          ]}
          rows={[
            { zone: "A · Ridge", rate: "30,000" },
            {
              zone: (
                <>
                  <span>B · Loam</span>
                  {" · "}
                  <Badge emphasis="secondary" size="xs">
                    Active
                  </Badge>
                </>
              ),
              rate: "32,000",
            },
            { zone: "C · Lowland", rate: "34,000" },
          ]}
        />
      </View>
      <Text size="sm" emphasis="secondary">
        Next: Zone C · Lowland
      </Text>
    </View>
  );
}

function PlantingSidebar() {
  const [activeTab, setActiveTab] = useState("planting");

  return (
    <View
      border="none"
      depth={0}
      role="complementary"
      aria-label="Planting readings and settings"
      size="lg"
      padding="none"
      gap="none"
    >
      <Tabs
        aria-label="Planting sidebar"
        value={activeTab}
        onValueChange={setActiveTab}
        tabStyle="button"
        size="xl"
        padding="md"
        gap="none"
        className="planting-readings-tabs"
        listWrapper={(list) => (
          <View padding="md" size="xl">
            {list}
          </View>
        )}
        items={[
          {
            id: "planting",
            label: "Planting",
            content: (
              <View
                padding="none"
                scroll
                scrollbarVisibility="always"
                height="full"
              >
                <PlantingReadings />
              </View>
            ),
          },
          {
            id: "rx",
            label: "Rx",
            content: (
              <View
                padding="none"
                scroll
                scrollbarVisibility="always"
                height="full"
              >
                <PlantingPrescription />
              </View>
            ),
          },
        ]}
      />
    </View>
  );
}

export default function AgriculturePlantingExample() {
  const [autoSteerEngaged, setAutoSteerEngaged] = useState(true);

  return (
    <View
      aria-label="Planting console example"
      border="border"
      depth={0}
      padding="none"
      gap="none"
      size="lg"
      overflow="auto"
      className="example-app-root planting-shell"
    >
      <View
        padding="md"
        border="block-end"
        depth={0}
        role="group"
        aria-label="Field and operator"
        orientation="horizontal"
        align="center"
        justify="between"
        size="xl"
        className="planting-header"
      >
        <View orientation="horizontal" align="center" padding="none" gap="lg">
          <Button
            square
            size="xl"
            emphasis="secondary"
            aria-label="Back to fields"
          >
            <ArrowLeft size={24} />
          </Button>
          <View padding="none" gap="xs">
            <View
              orientation="horizontal"
              align="baseline"
              padding="none"
              gap="xl"
            >
              <Text size="xl" title>
                North field
              </Text>
              <Text size="sm" emphasis="secondary">
                80.0 ac · Corn
              </Text>
            </View>
            <Text size="sm" emphasis="secondary">
              Cedar Creek Farm · Spring planting
            </Text>
          </View>
        </View>
        <View
          orientation="horizontal"
          align="center"
          justify="end"
          padding="none"
          width="auto"
        >
          <Badge
            size="lg"
            emphasis="secondary"
            color="green"
            appearance="filled"
            className="planting-rtk-status"
            childrenStart={<Indicator color="green" size="sm" />}
          >
            RTK fixed
          </Badge>
          <Text size="lg" fontFamily="mono" wrap={false}>
            <time dateTime="10:42">10:42 AM</time>
          </Text>
          <Button
            square
            size="xl"
            emphasis="secondary"
            aria-label="Planting settings"
          >
            <Settings2 size={24} />
          </Button>
        </View>
      </View>
      <View padding="none" gap="2xs" flex="grow">
        <View
          layout="grid"
          border="none"
          depth={0}
          padding="none"
          gap="2xs"
          rows={["fill"]}
          className="planting-workspace"
        >
          <View
            layout="grid"
            border="none"
            depth={0}
            padding="none"
            gap="2xs"
            className="planting-map-column"
          >
            <Canvas
              background={null}
              aria-label="North field planting map"
              className="planting-canvas"
              overlays={
                <>
                  <CanvasOverlay position="top-left" padding="md">
                    <View
                      padding="none"
                      orientation="horizontal"
                      align="center"
                      gap="lg"
                    >
                      <View
                        padding="none"
                        gap="none"
                        width="auto"
                        flex="fixed"
                        emphasis="tertiary"
                      >
                        <CircleArrowUp
                          size={28}
                          aria-hidden="true"
                          transform={`rotate(${passHeading})`}
                        />
                      </View>
                      <View padding="none" gap="xs">
                        <Text title size="lg">
                          Pass 09 / 16
                        </Text>
                        <Text size="sm" emphasis="secondary">
                          A–B straight · Heading{" "}
                          {String(passHeading).padStart(3, "0")}°
                        </Text>
                      </View>
                    </View>
                  </CanvasOverlay>
                  <CanvasOverlay position="top-right" padding="none">
                    <View padding="md" size="lg">
                      <Tabs
                        aria-label="Field map layers"
                        value="planting"
                        tabStyle="button"
                        size="lg"
                        padding="md"
                        items={[
                          { id: "planting", label: "Planting" },
                          { id: "texture", label: "Texture" },
                          { id: "elevation", label: "Elevation" },
                          { id: "yield", label: "Yield" },
                        ]}
                      />
                    </View>
                  </CanvasOverlay>
                  <CanvasOverlay position="top-right" surface="transparent">
                    <MapCompass angle={passHeading} size="xl" />
                  </CanvasOverlay>
                  <CanvasOverlay position="bottom-left" padding="md">
                    <Stat
                      label="Ground speed"
                      value="5.2"
                      unit="mph"
                      size="3xl"
                      orientation="vertical"
                      monospace
                    />
                  </CanvasOverlay>
                  <CanvasOverlay position="bottom-left" padding="md">
                    <Button
                      aria-pressed={autoSteerEngaged}
                      selected={autoSteerEngaged}
                      color={autoSteerEngaged ? "green" : undefined}
                      appearance={autoSteerEngaged ? "filled" : "outline"}
                      emphasis="secondary"
                      onClick={() => setAutoSteerEngaged((engaged) => !engaged)}
                      size="lg"
                    >
                      <Navigation size={18} aria-hidden="true" />
                      Auto steer {autoSteerEngaged ? "ON" : "OFF"}
                    </Button>
                    <Stat
                      value="0.8"
                      unit="in"
                      label="Right of line"
                      size="lg"
                      monospace
                    />
                  </CanvasOverlay>
                  <CanvasOverlay position="bottom" surface="transparent">
                    <MapScale
                      metersPerPixel={0.65}
                      units="imperial"
                      size="lg"
                    />
                  </CanvasOverlay>
                  <CanvasOverlay position="bottom-right" padding="md">
                    <View padding="none" gap="sm">
                      <Zoom size="xl" emphasis="secondary" />
                      <Button
                        square
                        size="xl"
                        emphasis="secondary"
                        aria-label="Center on tractor"
                      >
                        <Crosshair size={24} />
                      </Button>
                    </View>
                  </CanvasOverlay>
                </>
              }
            >
              <PlantingMap />
            </Canvas>
            <View
              border="none"
              depth={0}
              padding="none"
              gap="xl"
              layout="grid"
              columns={3}
              aria-label="Camera previews"
            >
              <CameraPreview
                image={
                  <img
                    src={forwardFieldCamera}
                    alt="View from a tractor cab looking across a furrowed field"
                  />
                }
                title="Forward field"
                zoomOnHover
                childrenEnd={
                  <CameraExpandButton label="Expand forward field" />
                }
              />
              <CameraPreview
                image={
                  <img
                    src={rearPlanterCamera}
                    alt="Rear view from a tractor seat looking back at a red seed drill"
                  />
                }
                title="Rear planter"
                zoomOnHover
                childrenEnd={<CameraExpandButton label="Expand rear planter" />}
              />
              <CameraPreview
                image={
                  <img
                    src={sidePlanterCamera}
                    alt="Side view of red planter row units beside a furrowed field"
                  />
                }
                title="Side planter"
                zoomOnHover
                childrenEnd={<CameraExpandButton label="Expand side planter" />}
              />
            </View>
          </View>
          <PlantingSidebar />
        </View>
        <View
          padding="md"
          border="none"
          depth={0}
          aria-label="Planter row health"
          gap="lg"
          size="lg"
          flex="fixed"
          className="planting-row-strip"
        >
          <View
            role="list"
            aria-label="16 planter rows"
            layout="grid"
            columns={16}
            padding="none"
            gap="xl"
          >
            {rowUnits.map((row) => (
              <View
                border="none"
                key={row}
                role="listitem"
                aria-label={`Row ${row}, ${row === 7 ? "blocked" : "planting normally"}`}
                depth={1}
                align="center"
                gap="sm"
                padding="none"
                radius="sm"
                className={`planting-row ${row === 7 ? "planting-row-blocked" : ""}`}
              >
                <Text size="md">{String(row).padStart(2, "0")}</Text>
                {row === 7 ? (
                  <TriangleAlert
                    width={24}
                    height={36}
                    aria-hidden="true"
                    className="planting-row-indicator"
                  />
                ) : (
                  <svg
                    width="24"
                    height="36"
                    viewBox="0 0 24 36"
                    aria-hidden="true"
                    className="planting-row-indicator"
                  >
                    <path d="m8 18 3 3 6-7" />
                  </svg>
                )}
                <Text size="xs">{row === 7 ? "Blocked" : "OK"}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
