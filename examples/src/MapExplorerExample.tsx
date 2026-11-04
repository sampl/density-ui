import {
  Badge,
  Button,
  ButtonGroup,
  Canvas,
  CanvasOverlay,
  Input,
  Label,
  ListItem,
  MapCompass,
  MapLocationDot,
  MapScale,
  Panel,
  Select,
  Slider,
  View,
} from "density-ui/react";
import {
  Bookmark,
  Coffee,
  Hand,
  Minus,
  MousePointer2,
  Orbit,
  PenTool,
  Plus,
  Search,
  Utensils,
} from "lucide-react";
import { useId } from "react";
import { MapExplorerMap } from "./MapExplorerMap";
import "./spatial-examples.css";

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
  const mapTypeLabelId = useId();
  const zoomLabelId = useId();

  return (
    <Panel
      aria-label="Map explorer example"
      border="border"
      padding={false}
      gap="none"
      className="map-example-shell"
    >
      <Panel
        role="complementary"
        aria-label="Saved places"
        depth="1"
        gap="xl"
        className="map-example-sidebar"
      >
        <View orientation="horizontal" padding={false}>
          <Button emphasis="secondary">
            <Bookmark size={15} />
            Saved
          </Button>
          <Button emphasis="ghost-secondary">Recent</Button>
        </View>
        {savedPlaces.map(([name, category, detail, status, color]) => (
          <ListItem
            as="div"
            key={name}
            title={name}
            childrenEnd={
              <Badge color={color} emphasis="secondary" size="xs">
                {status}
              </Badge>
            }
            subtitle={
              <>
                {category}
                <br />
                {detail}
              </>
            }
          />
        ))}
        <View padding={false} className="spatial-example-bottom">
          <Button>New Route</Button>
        </View>
      </Panel>
      <Canvas
        aria-label="Harbor district map"
        className="map-example-canvas"
        overlays={
          <>
            <CanvasOverlay position="top-left" padding={false}>
              <View
                orientation="horizontal"
                padding={false}
                align="center"
                gap="none"
              >
                <Button
                  size="lg"
                  square
                  emphasis="ghost-primary"
                  aria-label="Search map"
                >
                  <Search size={17} />
                </Button>
                <Input
                  size="lg"
                  aria-label="Search places"
                  value="Harbor district"
                  readOnly
                  emphasis="ghost-primary"
                />
              </View>
            </CanvasOverlay>
            <CanvasOverlay
              position="top"
              surface="translucent"
              padding
              className="map-example-collection"
            >
              <View orientation="horizontal" align="center" padding={false}>
                <Label title size="lg">
                  A day by the water
                </Label>
                <Label emphasis="ghost-secondary">
                  Your weekend collection · {savedPlaces.length} places
                </Label>
              </View>
            </CanvasOverlay>
            <CanvasOverlay
              position="top-right"
              padding={false}
              surface="translucent"
            >
              <View orientation="horizontal" padding={false} gap="none">
                <Button emphasis="ghost-primary">
                  <Utensils size={15} />
                  Restaurants
                </Button>
                <Button emphasis="ghost-primary">
                  <Coffee size={15} />
                  Coffee
                </Button>
              </View>
            </CanvasOverlay>
            <CanvasOverlay position="bottom-left" surface="transparent">
              <MapScale metersPerPixel={2} />
            </CanvasOverlay>
            <CanvasOverlay position="bottom-left" surface="translucent">
              <span id={mapTypeLabelId} hidden>
                Map type
              </span>
              <Select
                aria-labelledby={mapTypeLabelId}
                value="streets"
                readOnly
                items={[
                  { value: "streets", label: "Street map" },
                  { value: "satellite", label: "Satellite" },
                ]}
              />
            </CanvasOverlay>
            <CanvasOverlay position="bottom" surface="translucent" padding>
              <ButtonGroup aria-label="Map tools" size="xl">
                <Button
                  square
                  emphasis="ghost-primary"
                  aria-label="Pointer tool"
                >
                  <MousePointer2 size={20} />
                </Button>
                <Button square emphasis="ghost-primary" aria-label="Grab tool">
                  <Hand size={20} />
                </Button>
                <Button square emphasis="ghost-primary" aria-label="Orbit tool">
                  <Orbit size={20} />
                </Button>
                <Button square emphasis="ghost-primary" aria-label="Pen tool">
                  <PenTool size={20} />
                </Button>
              </ButtonGroup>
            </CanvasOverlay>
            <CanvasOverlay position="bottom-right" surface="transparent">
              <MapCompass angle={18} />
            </CanvasOverlay>
            <CanvasOverlay
              position="bottom-right"
              surface="translucent"
              padding={false}
            >
              <Button
                emphasis="ghost-primary"
                aria-label="3D view off"
                aria-pressed={false}
              >
                3D
              </Button>
            </CanvasOverlay>
            <CanvasOverlay position="bottom-right" surface="translucent">
              <span id={zoomLabelId} hidden>
                Zoom
              </span>
              <View
                className="map-example-zoom"
                orientation="vertical"
                align="center"
                gap="xs"
                padding={false}
              >
                <Button
                  square
                  size="lg"
                  emphasis="ghost-primary"
                  aria-label="Zoom in"
                >
                  <Plus size={17} />
                </Button>
                <Slider
                  aria-labelledby={zoomLabelId}
                  className="map-example-zoom-slider"
                  orientation="vertical"
                  value={50}
                />
                <Button
                  square
                  size="lg"
                  emphasis="ghost-primary"
                  aria-label="Zoom out"
                >
                  <Minus size={17} />
                </Button>
              </View>
            </CanvasOverlay>
            <CanvasOverlay position="bottom-right" surface="translucent">
              <Button
                square
                size="lg"
                emphasis="ghost-primary"
                aria-label="Current location"
              >
                <span aria-hidden="true">
                  <MapLocationDot size="sm" />
                </span>
              </Button>
            </CanvasOverlay>
          </>
        }
      >
        <MapExplorerMap />
      </Canvas>
    </Panel>
  );
}
