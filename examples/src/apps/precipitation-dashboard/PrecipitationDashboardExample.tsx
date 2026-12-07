// cspell:ignore ponding
import type { DensityColor } from "density-ui/core";
import {
  Badge,
  Button,
  Canvas,
  CanvasOverlay,
  Indicator,
  Input,
  Legend,
  List,
  MapCompass,
  MapScale,
  Text,
  View,
  Zoom,
} from "density-ui/react";
import {
  CloudDrizzle,
  CloudHail,
  Droplet,
  Snowflake,
  Sun,
  Thermometer,
  Waves,
  Wind,
  type LucideIcon,
  LockKeyhole,
  LocateFixed,
  Plus,
  Search,
  Settings,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type Ref,
} from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import "../example-app-root.css";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "./precipitation-dashboard.css";
import { LocationWeather } from "./LocationWeather";

const mapAssets = import.meta.glob<string>(
  "./assets/themed-political-map.svg",
  {
    eager: true,
    import: "default",
    query: "?url",
  },
);

const mapAsset = mapAssets["./assets/themed-political-map.svg"];
const mapDescription =
  "Political boundaries of Canada, Mexico, and the contiguous United States";
// The contiguous U.S. outline's projected bounds in the bundled SVG.
const usaBounds = { left: 314.3, top: 577.2, right: 1015.3, bottom: 1027 };
const usaPadding = 0.1;
// The compiled projection measures approximately 6.46 km per SVG unit near 40° N, 100° W.
const referenceMetersPerMapUnit = 6463;
const minimumForecastRem = 16;
const minimumMapRem = 27;

const usaWidth = usaBounds.right - usaBounds.left;
const usaHeight = usaBounds.bottom - usaBounds.top;
const mapViewBox = [
  usaBounds.left - usaWidth * usaPadding,
  usaBounds.top - usaHeight * usaPadding,
  usaWidth * (1 + 2 * usaPadding),
  usaHeight * (1 + 2 * usaPadding),
] as const;

type Layer = {
  title: string;
  visual?: { icon?: LucideIcon; color: DensityColor };
};

const layerGroups: { title: string; layers: Layer[] }[] = [
  {
    title: "Precipitation",
    layers: [
      {
        title: "Live precipitation",
        visual: { color: "red" },
      },
      {
        title: "Hourly precipitation",
        visual: { icon: CloudDrizzle, color: "blue" },
      },
      { title: "Hail", visual: { icon: CloudHail, color: "purple" } },
      { title: "Snow depth", visual: { icon: Snowflake, color: "blue" } },
    ],
  },
  {
    title: "Atmosphere",
    layers: [
      { title: "Air temperature", visual: { icon: Thermometer, color: "red" } },
      { title: "Wind speed", visual: { icon: Wind, color: "blue" } },
      { title: "Humidity", visual: { icon: Droplet, color: "blue" } },
      { title: "Solar radiation", visual: { icon: Sun, color: "yellow" } },
      { title: "Air quality", visual: { icon: Waves, color: "green" } },
    ],
  },
  {
    title: "Soil",
    layers: [
      { title: "Soil moisture" },
      { title: "Soil temperature" },
      { title: "Saturation depth" },
      { title: "Ponding" },
      { title: "Frost" },
      { title: "Soil texture" },
    ],
  },
  { title: "Insights", layers: [{ title: "Radar quality" }] },
];

function LayerIcon({ visual }: Pick<Layer, "visual">) {
  const Icon = visual?.icon ?? LockKeyhole;
  return (
    <Badge
      aria-hidden
      appearance="ghost"
      color={visual?.color}
      childrenStart={
        visual && !visual.icon ? (
          <Indicator color={visual.color} size="sm" />
        ) : (
          <Icon />
        )
      }
    />
  );
}

function MapOptions({ compact }: { compact: boolean }) {
  return (
    <View
      role="complementary"
      aria-label="Map options"
      className="precipitation-map-options"
      padding="md"
      layout={compact ? "flex" : "grid"}
      rows={compact ? undefined : ["fill"]}
      overflow={compact ? undefined : "hidden"}
      scroll={!compact && "vertical"}
    >
      <View gap="md">
        {layerGroups.map(({ title, layers }) => (
          <View key={title} gap="xs">
            <Text as="h3" emphasis="tertiary" title>
              {title}
            </Text>
            <List
              aria-label={title}
              padding="none"
              items={layers.map((layer) => ({
                id: layer.title,
                title: layer.title,
                emphasis: "secondary",
                "aria-label": `${layer.title}, unavailable in this snapshot`,
                childrenStart: <LayerIcon visual={layer.visual} />,
              }))}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

function PrecipitationMap({
  compact,
  mapRef,
}: {
  compact: boolean;
  mapRef: Ref<HTMLDivElement>;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const mapSvg = useRef<SVGSVGElement>(null);
  const [viewport, setViewport] = useState({ width: 480, height: 410 });
  const showImage = mapAsset !== undefined && !imageFailed;
  const mapSourceRef = useCallback((source: SVGUseElement | null) => {
    if (!source) return;

    // SVG use reports loading failures on the element without bubbling.
    const showFallback = () => setImageFailed(true);
    source.addEventListener("error", showFallback);
    return () => source.removeEventListener("error", showFallback);
  }, []);

  useEffect(() => {
    const svg = mapSvg.current;
    if (!svg) return;

    function updateViewport(width: number, height: number) {
      if (width > 0 && height > 0) {
        setViewport((current) =>
          current.width === width && current.height === height
            ? current
            : { width, height },
        );
      }
    }

    updateViewport(svg.clientWidth, svg.clientHeight);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry)
        updateViewport(entry.contentRect.width, entry.contentRect.height);
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, [compact, showImage]);

  const fittedScale = Math.min(
    viewport.width / mapViewBox[2],
    viewport.height / mapViewBox[3],
  );
  const map = showImage ? (
    <svg
      ref={mapSvg}
      role="img"
      aria-label={mapDescription}
      width="100%"
      height={compact ? 240 : "100%"}
      viewBox={mapViewBox.join(" ")}
      preserveAspectRatio="xMidYMid meet"
    >
      <use ref={mapSourceRef} href={`${mapAsset}#map-geometry`} />
    </svg>
  ) : (
    <View padding="lg" align="center" justify="center" height="full">
      <Text emphasis="secondary">Map image unavailable</Text>
    </View>
  );

  const searchLocations = (
    <Input
      aria-label="Find a location"
      type="search"
      placeholder="Find a location"
      readOnly

      childrenStart={<Search aria-hidden width="1em" height="1em" />}
    />
  );
  const mapControls = (
    <View
      orientation={compact ? "horizontal" : "vertical"}
      gap="xs"
      align="center"
    >
      <MapCompass angle={0} size="sm" />
      <Button
        aria-label="Find current location"
        title="Find current location"
        square
      >
        <LocateFixed aria-hidden width="1em" height="1em" />
      </Button>
      <Zoom />
    </View>
  );
  const scale = showImage && (
    <MapScale
      metersPerPixel={referenceMetersPerMapUnit / fittedScale}
      units="imperial"
      size="xs"
      emphasis="tertiary"
    />
  );
  const rainLegend = (
    <Legend
      aria-label="Illustrative rain intensity"

      items={[
        { color: "blue", title: "Less rain" },
        { color: "yellow", title: "More rain" },
      ]}
    />
  );

  if (compact) {
    return (
      <View
        ref={mapRef}
        tabIndex={-1}
        depth={-1}
        size="lg"
        role="region"
        aria-label="Political boundaries map"
      >
        <View padding="sm" gap="sm">
          <MapOptions compact={compact} />
          {searchLocations}
        </View>
        <View depth={-2}>{map}</View>
        <View
          padding="sm"
          orientation="horizontal"
          align="center"
          justify="between"
          gap="sm"
          wrap
        >
          {scale}
          {rainLegend}
          {mapControls}
        </View>
      </View>
    );
  }

  return (
    <View size="lg" height="full">
      <Canvas
        ref={mapRef}
        tabIndex={-1}
        role="region"
        aria-label="Political boundaries map"
        depth={-2}
        background={showImage ? null : "grid"}
        overlays={
          <>
            <CanvasOverlay
              className="precipitation-layers-overlay"
              position="top-left"
              surface="solid"
              padding="none"
            >
              <MapOptions compact={compact} />
            </CanvasOverlay>
            <CanvasOverlay position="top-right" surface="solid" padding="none">
              {searchLocations}
            </CanvasOverlay>
            <CanvasOverlay position="bottom-left" surface="solid" padding="sm">
              {rainLegend}
            </CanvasOverlay>
            {scale && (
              <CanvasOverlay
                position="bottom-left"
                surface="transparent"
                padding="none"
              >
                {scale}
              </CanvasOverlay>
            )}
            <CanvasOverlay
              position="bottom-right"
              surface="transparent"
              padding="none"
            >
              {mapControls}
            </CanvasOverlay>
          </>
        }
      >
        {map}
      </Canvas>
    </View>
  );
}

export default function PrecipitationDashboardExample() {
  const rootRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const forecastRef = useRef<HTMLDivElement>(null);
  const weatherId = useId();
  const [{ weather: weatherWidth }, setPaneSize] = useExamplePaneSizes(
    "precipitation-dashboard",
  );
  const [compact, setCompact] = useState(false);

  function showForecast() {
    forecastRef.current?.focus();
  }

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(([entry]) => {
      setCompact(entry.contentRect.width < 800);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <View
      ref={rootRef}
      aria-label="Precipitation dashboard example"
      border="border"
      className="example-app-root"
      depth={0}
      layout="grid"
      rows={compact ? ["auto", "auto"] : ["auto", "fill"]}
      overflow={compact ? "auto" : "hidden"}
      gap="none"
    >
      <View
        role="banner"
        orientation="horizontal"
        align="center"
        justify="between"
        gap="md"
        wrap={compact}
        border="block-end"
        padding="md"
      >
        <View
          orientation="horizontal"
          align="center"
          gap="md"
          width="auto"
          wrap={compact}
        >
          <Text as="h1" size="lg" title>
            Precipitation dashboard
          </Text>
          <View
            role="navigation"
            aria-label="Dashboard"
            orientation="horizontal"
            align="center"
            gap="xs"
            width="auto"
          >
            <Button
              size="sm"
              appearance="ghost"
              onClick={() => mapRef.current?.focus()}
            >
              Map
            </Button>
            <Button size="sm" appearance="ghost" onClick={showForecast}>
              Forecast
            </Button>
          </View>
        </View>
        <View orientation="horizontal" align="center" gap="xs" width="auto">
          <Button appearance="filled" emphasis="secondary" size="sm">
            <Plus aria-hidden width="1em" height="1em" />
            Add location
          </Button>
          <Button
            aria-label="Settings"
            title="Settings"
            appearance="ghost"
            size="sm"
            square
          >
            <Settings aria-hidden size={16} />
          </Button>
        </View>
      </View>
      <View
        layout="grid"
        columns={compact ? ["fill"] : undefined}
        rows={compact ? ["auto", "auto"] : ["fill"]}
        gap="none"
        // eslint-disable-next-line examples/no-raw-styles -- The desktop resize rail needs fixed and stateful column sizes outside View's grid presets.
        style={
          compact
            ? undefined
            : {
                gridTemplateColumns: `minmax(${minimumMapRem}rem, 1fr) 1px clamp(${minimumForecastRem}rem, ${weatherWidth === undefined ? "19rem" : `${weatherWidth}px`}, calc(100% - ${minimumMapRem}rem - 1px))`,
              }
        }
      >
        <PrecipitationMap compact={compact} mapRef={mapRef} />
        {!compact && (
          <ExampleResizeRail
            label="Resize weather sidebar"
            controls={weatherId}
            orientation="vertical"
            controlledSide="after"
            minRem={minimumForecastRem}
            otherMinRem={minimumMapRem}
            onResize={(width) => setPaneSize("weather", width)}
          />
        )}
        <LocationWeather
          id={weatherId}
          compact={compact}
          forecastRef={forecastRef}
        />
      </View>
    </View>
  );
}
