import {
  Badge,
  Button,
  ButtonGroup,
  Canvas,
  CanvasOverlay,
  Input,
  MapCompass,
  MapLocationDot,
  MapScale,
  Select,
  Tabs,
  Timeline,
  View,
  Zoom,
} from "density-ui/react";
import { Hand, MousePointer2, PenTool, Plus, Search } from "lucide-react";
import { useId, type CSSProperties } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import { MapExplorerMap } from "./MapExplorerMap";
import "./map-explorer.css";
import "../example-app-root.css";

const savedPlaces = [
  [
    "Harbor coffee",
    "Coffee & breakfast",
    "4.9 · Opens at 7 am",
    "Open",
    "success",
  ],
  [
    "The glasshouse",
    "Seasonal dining",
    "4.8 · Waterfront terrace",
    "Book ahead",
    "warning",
  ],
  [
    "Garden square",
    "Park & gardens",
    "Open now · Free entry",
    "Free entry",
    undefined,
  ],
  [
    "North pier",
    "Scenic viewpoint",
    "12 min walk · Sunset spot",
    "Open",
    "success",
  ],
  [
    "Harbor park",
    "Waterfront park",
    "Picnic lawns · Bay views",
    "Free entry",
    undefined,
  ],
  [
    "Old port market",
    "Farmers market",
    "Local produce · Dock street",
    "Weekends",
    undefined,
  ],
  [
    "Maritime museum",
    "Local history",
    "Harbor exhibits · Last entry 4 pm",
    "Tickets",
    undefined,
  ],
  [
    "Dock street bakery",
    "Bakery & café",
    "4.7 · Sourdough pastries",
    "Open",
    "success",
  ],
  [
    "Harbor ferry",
    "Passenger ferry",
    "Pier 2 · Every 30 min",
    "On time",
    "success",
  ],
] as const;

export default function MapExplorerExample() {
  const sidebarId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes("map-explorer");
  const sidebarWidth = paneSizes["saved-places"];
  const mapTypeLabelId = useId();

  return (
    <View
      aria-label="Map explorer example"
      border="border"
      depth={0}
      padding="none"
      gap="none"
      layout="grid"
      className="example-app-root map-example-shell"
      overflow="auto"
      // eslint-disable-next-line examples/no-raw-styles -- Apply the stored sidebar width to the map's saved places grid.
      style={
        {
          "--map-saved-places-track":
            sidebarWidth === undefined
              ? undefined
              : `clamp(12rem, ${sidebarWidth}px, max(15rem, calc(100% - 40rem - 1px)))`,
        } as CSSProperties
      }
    >
      <View
        padding="md"
        border="none"
        role="complementary"
        id={sidebarId}
        aria-label="Saved places"
        depth={0}
        gap="xl"
        overflow="auto"
      >
        <View
          orientation="horizontal"
          align="center"
          justify="between"
          padding="none"
        >
          <Tabs
            aria-label="Places"
            value="saved"
            tabStyle="underline"
            padding="none"
            items={[
              { id: "saved", label: "Saved" },
              { id: "recent", label: "Recent" },
            ]}
          />
          <Button aria-label="New route" emphasis="secondary" square>
            <Plus aria-hidden="true" size={16} />
          </Button>
        </View>
        <Timeline
          aria-label="Saved places list"
          size="sm"
          showHairline
          items={savedPlaces.map(([name, category, detail, status, color]) => ({
            id: name,
            title: name,
            subtitle: `${category} · ${detail}`,
            childrenEnd: (
              <Badge color={color} emphasis="secondary" size="xs">
                {status}
              </Badge>
            ),
          }))}
        />
      </View>
      <ExampleResizeRail
        label="Resize saved places"
        controls={sidebarId}
        orientation="vertical"
        controlledSide="before"
        minRem={12}
        otherMinRem={40}
        onResize={(size) => setPaneSize("saved-places", size)}
      />
      <Canvas
        aria-label="Harbor district map"
        className="map-example-canvas"
        overlays={
          <>
            <CanvasOverlay position="top-right" padding="none">
              <View
                orientation="horizontal"
                padding="none"
                align="center"
                gap="none"
              >
                <Button
                  size="lg"
                  square
                  appearance="ghost"
                  emphasis="primary"
                  aria-label="Search map"
                >
                  <Search size={17} />
                </Button>
                <Input
                  size="lg"
                  aria-label="Search places"
                  value="Harbor district"
                  readOnly
                  appearance="ghost"
                  emphasis="primary"
                />
              </View>
            </CanvasOverlay>
            <CanvasOverlay position="bottom-left" surface="transparent">
              <MapScale metersPerPixel={2} />
            </CanvasOverlay>
            <CanvasOverlay position="top-left" surface="translucent">
              <span id={mapTypeLabelId} hidden>
                Map type
              </span>
              <Select
                aria-labelledby={mapTypeLabelId}
                value="streets"
                readOnly
                items={[
                  { value: "streets", title: "Street map" },
                  { value: "satellite", title: "Satellite" },
                ]}
              />
            </CanvasOverlay>
            <CanvasOverlay position="bottom" surface="translucent" padding="md">
              <ButtonGroup aria-label="Map tools" size="xl">
                <Button
                  square
                  appearance="ghost"
                  emphasis="primary"
                  aria-label="Pointer tool"
                >
                  <MousePointer2 size={20} />
                </Button>
                <Button
                  square
                  appearance="ghost"
                  emphasis="primary"
                  aria-label="Grab tool"
                >
                  <Hand size={20} />
                </Button>
                <Button
                  square
                  appearance="ghost"
                  emphasis="primary"
                  aria-label="Pen tool"
                >
                  <PenTool size={20} />
                </Button>
              </ButtonGroup>
            </CanvasOverlay>
            <CanvasOverlay position="bottom-right" surface="transparent">
              <MapCompass angle={18} />
            </CanvasOverlay>
            <CanvasOverlay position="bottom-right" surface="translucent">
              <Button
                square
                size="lg"
                appearance="ghost"
                emphasis="primary"
                aria-label="Current location"
              >
                <span aria-hidden="true">
                  <MapLocationDot size="sm" />
                </span>
              </Button>
            </CanvasOverlay>
            <CanvasOverlay position="bottom-right" surface="translucent">
              <Zoom
                size="lg"
                appearance="ghost"
                emphasis="primary"
                slider
                sliderProps={{ value: 50 }}
              />
            </CanvasOverlay>
            <CanvasOverlay
              position="bottom-right"
              surface="translucent"
              padding="none"
            >
              <Button
                appearance="ghost"
                emphasis="primary"
                aria-label="3D view off"
                aria-pressed={false}
              >
                3D
              </Button>
            </CanvasOverlay>
          </>
        }
      >
        <MapExplorerMap />
      </Canvas>
    </View>
  );
}
