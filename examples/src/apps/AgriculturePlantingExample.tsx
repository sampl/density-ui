// cspell:ignore Singulation Downforce naip FieldSAFE fieldsafe
import { useId, useState, type CSSProperties } from "react";
import {
  Badge,
  BarChart,
  Button,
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
  Text,
  View,
} from "density-ui/react";
import {
  ArrowLeft,
  ArrowUp,
  Crosshair,
  ExternalLink,
  Layers,
  Maximize2,
  Minus,
  Plus,
  Satellite,
  Settings2,
  Sprout,
  TriangleAlert,
} from "lucide-react";
import { PlantingResizeRail } from "./PlantingResizeRail";
import PlantingTractor3D from "./PlantingTractor3D";
import forwardCameraArchive from "../assets/agriculture/fieldsafe-camera-archive.jpg?url";
import fieldAerial from "../assets/agriculture/field-naip.jpg?url";
import "./agriculture-planting.css";
import "./example-app-root.css";

const rowUnits = Array.from({ length: 16 }, (_, index) => index + 1);
const passHeading = 2;
const activePassX = 538;
const tractorCenterY = 345;
const planterRowTop = 45;
const planterBarY = planterRowTop + 8;
const fieldBoundary =
  "M285 289 941 281 948 676 467 676 445 627 393 580 285 553Z";

// Sample colors are authored illustration categories, not agronomic thresholds.
const recentSpacingSamples = (
  [
    [6.2, "green"],
    [6.8, "green"],
    [5.7, "green"],
    [7.3, "green"],
    [6.4, "green"],
    [6.6, "green"],
    [5.9, "green"],
    [7.1, "green"],
    [6.0, "green"],
    [7.0, "green"],
    [5.5, "yellow"],
    [7.5, "yellow"],
    [6.3, "green"],
    [6.7, "green"],
    [5.8, "green"],
    [7.2, "green"],
    [6.1, "green"],
    [6.9, "green"],
    [5.6, "green"],
    [7.4, "green"],
    [6.4, "green"],
    [6.6, "green"],
    [4.8, "orange"],
    [8.2, "orange"],
    [6.2, "green"],
    [6.8, "green"],
    [5.4, "yellow"],
    [7.6, "yellow"],
    [6.3, "green"],
    [6.7, "green"],
    [3.2, "red"],
    [9.8, "red"],
    [6.0, "green"],
    [7.0, "green"],
    [5.7, "green"],
    [7.3, "green"],
    [6.4, "green"],
    [6.6, "green"],
    [4.1, "orange"],
    [8.9, "orange"],
    [6.1, "green"],
    [6.9, "green"],
    [5.3, "yellow"],
    [7.7, "yellow"],
    [6.2, "green"],
    [6.8, "green"],
    [5.8, "green"],
    [7.2, "green"],
    [6.4, "green"],
    [6.6, "green"],
  ] as const
).map(([value, color], index) => ({
  label: `Sample ${index + 1} · ${color}`,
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
        <text x="356" y="334">
          North field
        </text>
        <text x="356" y="358" className="planting-map-subtitle">
          80.0 ac · Corn
        </text>
        <text x="538" y="315" textAnchor="middle">
          A
        </text>
        <text x="538" y="645" textAnchor="middle">
          B
        </text>
        <text
          x="725"
          y="450"
          textAnchor="middle"
          className="planting-map-subtitle"
        >
          Next pass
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

function CameraPreview({ rear = false, id }: { rear?: boolean; id?: string }) {
  return (
    <View
      depth={0}
      id={id}
      padding={false}
      gap="none"
      className="planting-camera"
      border="border"
    >
      <Canvas
        background={null}
        className="planting-camera-image"
        overlays={
          <CanvasOverlay position="top-right" surface="translucent">
            <Button
              square
              size="lg"
              emphasis="ghost-primary"
              aria-label={rear ? "Expand rear planter" : "Expand forward field"}
            >
              <Maximize2 size={20} aria-hidden="true" />
            </Button>
          </CanvasOverlay>
        }
      >
        {rear ? (
          <svg
            viewBox="0 0 240 118"
            role="img"
            aria-label="Rear planter illustration"
            className="planting-camera-visual"
          >
            <rect width="240" height="118" className="planting-camera-sky" />
            <path
              d="M0 40 45 35 100 40 168 34 240 39V118H0Z"
              className="planting-camera-soil"
            />
            <g className="planting-camera-furrows">
              {[-140, -70, 0, 70, 140, 210, 280, 350].map((x) => (
                <path key={x} d={`M${120 + (x - 120) * 0.16} 40 ${x} 118`} />
              ))}
            </g>
            {rear ? (
              <g>
                <path
                  d="M14 69H226M120 70V118"
                  className="planting-camera-frame"
                />
                {Array.from({ length: 8 }, (_, i) => (
                  <g key={i}>
                    <rect
                      x={18 + i * 27}
                      y="65"
                      width="14"
                      height="15"
                      rx="3"
                      className="planting-tractor"
                    />
                    <rect
                      x={20 + i * 27}
                      y="79"
                      width="10"
                      height="20"
                      rx="4"
                      className="planting-tires"
                    />
                  </g>
                ))}
              </g>
            ) : (
              <path
                d="M60 118 78 103H163L181 118Z"
                className="planting-tractor"
              />
            )}
          </svg>
        ) : (
          <img
            src={forwardCameraArchive}
            alt="FieldSAFE tractor-camera archive, mowing safety test"
            className="planting-camera-visual"
          />
        )}
      </Canvas>
      <View orientation="horizontal" justify="between" padding gap="sm">
        <Text size="xs" title>
          {rear ? "Rear planter" : "Forward field"}
        </Text>
      </View>
    </View>
  );
}

export default function AgriculturePlantingExample() {
  const layoutId = useId();
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const resize =
    (track: string, minRem: number, otherMin: string) => (size: number) => {
      setSizes((previous) => ({
        ...previous,
        [track]: `clamp(${minRem}rem, ${size}px, calc(100% - ${otherMin}))`,
      }));
    };

  return (
    <View
      aria-label="Planting console example"
      border="border"
      depth={0}
      padding={false}
      gap="none"
      size="lg"
      className="example-app-root planting-shell"
      style={sizes as CSSProperties}
    >
      <View
        border="none"
        depth={0}
        role="group"
        aria-label="Field and operator"
        orientation="horizontal"
        size="xl"
        className="planting-header"
      >
        <View orientation="horizontal" align="center" padding={false} gap="lg">
          <Button
            square
            size="xl"
            emphasis="secondary"
            aria-label="Back to fields"
          >
            <ArrowLeft size={24} />
          </Button>
          <View padding={false} gap="xs">
            <Text size="xl" title>
              North field
            </Text>
            <Text size="sm" emphasis="secondary">
              Cedar Creek Farm · Spring planting
            </Text>
          </View>
        </View>
        <View
          orientation="horizontal"
          align="center"
          justify="end"
          padding={false}
          className="planting-header-status"
        >
          <Badge
            size="lg"
            emphasis="secondary"
            color="success"
            childrenStart={<Satellite />}
          >
            RTK fixed
          </Badge>
          <Text size="lg">
            <time dateTime="10:42" className="planting-clock">
              10:42 AM
            </time>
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
      <View
        border="none"
        depth={0}
        padding={false}
        gap="none"
        className="planting-workspace"
      >
        <View
          border="none"
          depth={0}
          padding={false}
          gap="none"
          className="planting-map-column"
        >
          <Canvas
            background={null}
            aria-label="North field planting map"
            className="planting-canvas"
            overlays={
              <>
                <CanvasOverlay position="top-left" padding>
                  <View
                    padding={false}
                    orientation="horizontal"
                    align="center"
                    gap="lg"
                  >
                    <ArrowUp size={28} aria-hidden="true" />
                    <View padding={false} gap="xs">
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
                <CanvasOverlay position="top-right" surface="transparent">
                  <MapCompass angle={passHeading} size="xl" />
                </CanvasOverlay>
                <CanvasOverlay position="bottom-left" padding>
                  <Stat
                    label="Ground speed"
                    value="5.2"
                    unit="mph"
                    size="3xl"
                    orientation="vertical"
                    monospace
                  />
                </CanvasOverlay>
                <CanvasOverlay position="bottom-left" surface="transparent">
                  <MapScale metersPerPixel={0.65} units="imperial" size="lg" />
                </CanvasOverlay>
                <CanvasOverlay position="bottom-right" padding>
                  <View padding={false} gap="sm">
                    <Button
                      square
                      size="xl"
                      emphasis="secondary"
                      aria-label="Zoom in"
                    >
                      <Plus size={24} />
                    </Button>
                    <Button
                      square
                      size="xl"
                      emphasis="secondary"
                      aria-label="Zoom out"
                    >
                      <Minus size={24} />
                    </Button>
                    <Button
                      square
                      size="xl"
                      emphasis="secondary"
                      aria-label="Center on tractor"
                    >
                      <Crosshair size={24} />
                    </Button>
                    <Button
                      square
                      size="xl"
                      emphasis="secondary"
                      aria-label="Map layers"
                    >
                      <Layers size={24} />
                    </Button>
                  </View>
                </CanvasOverlay>
                <CanvasOverlay position="top" padding>
                  <View
                    orientation="horizontal"
                    padding={false}
                    gap="lg"
                    align="center"
                  >
                    <Badge
                      color="success"
                      emphasis="secondary"
                      size="lg"
                      childrenStart={<Indicator color="success" size="sm" />}
                    >
                      Guidance engaged
                    </Badge>
                    <Stat
                      value="0.8"
                      unit="in"
                      label="Right of line"
                      size="lg"
                      monospace
                    />
                  </View>
                </CanvasOverlay>
              </>
            }
          >
            <PlantingMap />
          </Canvas>
          <PlantingResizeRail
            label="Resize map and camera previews"
            controls={`${layoutId}-cameras`}
            orientation="horizontal"
            controlledSide="after"
            minRem={6}
            otherMinRem={22}
            onResize={resize("--planting-camera-height", 6, "22rem - 1px")}
          />
          <View
            border="none"
            depth={0}
            id={`${layoutId}-cameras`}
            padding={false}
            gap="none"
            className="planting-camera-row"
            aria-label="Camera previews"
          >
            <CameraPreview id={`${layoutId}-forward-camera`} />
            <PlantingResizeRail
              label="Resize forward and rear cameras"
              controls={`${layoutId}-forward-camera`}
              orientation="vertical"
              controlledSide="before"
              minRem={8}
              otherMinRem={8}
              onResize={resize("--planting-forward-width", 8, "8.5rem")}
            />
            <CameraPreview rear />
          </View>
        </View>
        <PlantingResizeRail
          label="Resize planting readings sidebar"
          controls={`${layoutId}-readings`}
          orientation="vertical"
          controlledSide="after"
          minRem={22}
          otherMinRem={40}
          onResize={resize("--planting-readings-width", 22, "40rem - 1px")}
        />
        <View
          border="none"
          depth={0}
          id={`${layoutId}-readings`}
          role="complementary"
          aria-label="Planting readings and settings"
          size="lg"
          padding={false}
          scroll
          scrollbarVisibility="always"
          className="planting-readings"
        >
          <View padding={false} gap="none">
            <View
              depth={0}
              role="group"
              aria-label="Planting"
              border="border"
              gap="lg"
            >
              <Heading
                padding={false}
                title={<h2>Planting</h2>}
                childrenEnd={
                  <Badge
                    emphasis="secondary"
                    size="md"
                    childrenStart={<Sprout />}
                  >
                    Corn
                  </Badge>
                }
              />
              <View
                padding={false}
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
              depth={0}
              role="group"
              aria-label="Spacing consistency"
              border="border"
              gap="lg"
            >
              <Heading padding={false} title={<h3>Spacing consistency</h3>} />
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
                color="positive"
                className="planting-spacing-chart"
                size="xs"
                padding={false}
              />
              <Text size="sm" emphasis="secondary">
                50 recent samples · Active rows only
              </Text>
            </View>
            <View
              depth={0}
              role="group"
              aria-label="Planting prescription"
              border="border"
              gap="lg"
            >
              <View padding={false} gap="sm">
                <Heading
                  padding={false}
                  title={<h3>Planting prescription</h3>}
                />
                <View padding={false} orientation="horizontal">
                  <Button
                    size="sm"
                    emphasis="secondary"
                    radius="full"
                    aria-label="Open prescription"
                  >
                    Open prescription{" "}
                    <ExternalLink size={16} aria-hidden="true" />
                  </Button>
                </View>
              </View>
              <View padding={false} gap="xs">
                <View
                  padding={false}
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
                padding={false}
                orientation="horizontal"
                justify="between"
                align="center"
              >
                <Text title>Zone B · Loam</Text>
                <Badge size="sm" color="success" emphasis="secondary">
                  Active
                </Badge>
              </View>
              <View padding={false} gap="sm">
                <View padding={false} className="planting-metrics">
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
              <View
                role="group"
                aria-label="Zone population rates"
                padding={false}
              >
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
                        <Badge emphasis="secondary" size="xs">
                          B · Loam · Active
                        </Badge>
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
            <View
              depth={0}
              role="group"
              aria-label="Placement quality"
              border="border"
              gap="lg"
            >
              <Heading padding={false} title={<h3>Placement quality</h3>} />
              <View
                padding={false}
                gap="sm"
                className="planting-quality-metrics"
              >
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
              <View padding={false} orientation="horizontal" justify="between">
                <Text size="sm" emphasis="secondary">
                  Planting depth
                </Text>
                <Text size="sm">2.0 in</Text>
              </View>
              <View padding={false} orientation="horizontal" justify="between">
                <Text size="sm" emphasis="secondary">
                  Row spacing
                </Text>
                <Text size="sm">16 rows · 30 in</Text>
              </View>
            </View>
            <View
              depth={0}
              role="group"
              aria-label="Ground contact"
              border="border"
              gap="lg"
            >
              <Heading padding={false} title={<h3>Ground contact</h3>} />
              <View padding={false} className="planting-metrics" gap="sm">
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
              <View padding={false} gap="sm">
                <View
                  padding={false}
                  orientation="horizontal"
                  justify="between"
                >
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
              depth={0}
              role="group"
              aria-label="Seed system"
              border="border"
              gap="lg"
            >
              <Heading padding={false} title={<h3>Seed system</h3>} />
              <View padding={false} className="planting-metrics" gap="sm">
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
        </View>
      </View>
      <PlantingResizeRail
        label="Resize planter row health strip"
        controls={`${layoutId}-row-health`}
        orientation="horizontal"
        controlledSide="after"
        minRem={6}
        otherMinRem={28}
        onResize={(size, total) => {
          setSizes((previous) => ({
            ...previous,
            "--planting-row-strip-height": `${size}px`,
            "--planting-workspace-min-height": `${total - size}px`,
          }));
        }}
      />
      <View
        border="none"
        depth={0}
        id={`${layoutId}-row-health`}
        aria-label="Planter row health"
        gap="lg"
        size="lg"
        className="planting-row-strip"
        scroll
      >
        <View
          role="list"
          aria-label="16 planter rows"
          layout="grid"
          padding={false}
          gap="sm"
          className="planting-rows"
        >
          {rowUnits.map((row) => (
            <View
              border="none"
              key={row}
              role="listitem"
              aria-label={`Row ${row}, ${row === 7 ? "blocked" : "planting normally"}`}
              depth={1}
              gap="sm"
              padding={false}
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
  );
}
