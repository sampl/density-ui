import {
  Heatmap,
  Indicator,
  MapCompass,
  MapLocationDot,
  MapMarker,
  Navigation,
  ScrollArea,
  Skeleton,
  Table,
  Timeline,
  View,
  Window,
  Zoom,
} from "density-ui/react";
import { activityCells } from "@/components/examples/components/heatmap/HeatmapExample";
import MarqueeExample from "@/components/examples/components/marquee/MarqueeExample";
import NumberInputExample from "@/components/examples/components/number-input/NumberInputExample";
import ProgressExample from "@/components/examples/components/progress/ProgressExample";

function IndicatorIndexCatalogPreview() {
  return (
    <div style={{ display: "grid" }}>
      <Indicator size="lg" />
    </div>
  );
}

export function HeatmapIndexCatalogPreview() {
  return (
    <Heatmap
      aria-label="Study activity over fourteen weeks"
      data={activityCells}
      height={84}
      padding="none"
      style={{ width: "min(12rem, 100%)" }}
    />
  );
}

function MapCompassIndexCatalogPreview() {
  return (
    <div style={{ display: "grid" }}>
      <MapCompass angle={45} size="sm" />
    </div>
  );
}

function MapLocationDotIndexCatalogPreview() {
  return (
    <div style={{ display: "grid" }}>
      <MapLocationDot size="md" accuracyRadius={24} />
    </div>
  );
}

function MapMarkerIndexCatalogPreview() {
  return (
    <div>
      <MapMarker color="blue" label="Station" />
    </div>
  );
}

export function MarqueeIndexCatalogPreview() {
  return (
    <div style={{ width: "min(15rem, 100%)" }}>
      <MarqueeExample />
    </div>
  );
}

function NavigationIndexCatalogPreview() {
  return (
    <Navigation
      activeId="overview"
      aria-label="Product navigation"
      items={[
        { id: "overview", label: "Overview" },
        { id: "services", label: "Services" },
        { id: "alerts", label: "Alerts" },
      ]}
      orientation="vertical"
    />
  );
}

function NumberInputIndexCatalogPreview() {
  return (
    <div style={{ width: "min(8rem, 100%)" }}>
      <NumberInputExample />
    </div>
  );
}

function ProgressIndexCatalogPreview() {
  return (
    <div style={{ width: "100%", maxWidth: "8rem" }}>
      <ProgressExample />
    </div>
  );
}

export function ScrollAreaIndexCatalogPreview() {
  return (
    <ScrollArea
      scrollbarVisibility="always"
      showFades
      style={{ height: "5.5rem", width: "min(11rem, 100%)" }}
    >
      <View
        gap="xs"
        padding="none"
        size="xs"
        style={{ paddingInlineEnd: "0.75rem" }}
      >
        {[100, 80, 90, 65, 85].map((width) => (
          <Skeleton key={width} style={{ width: `${width}%` }} />
        ))}
      </View>
    </ScrollArea>
  );
}

function TableIndexCatalogPreview() {
  return (
    <Table
      dividers
      columns={[
        { key: "first", header: "Foo" },
        { key: "second", header: "Bar" },
      ]}
      rows={[
        { first: "Baz", second: "Foo" },
        { first: "Bar", second: "Baz" },
      ]}
    />
  );
}

function TimelineIndexCatalogPreview() {
  return (
    <Timeline
      aria-label="Deploy activity"
      items={[
        { id: "queued", title: "Build queued" },
        { id: "checked", title: "Checks passed" },
        { id: "deployed", title: "Build deployed" },
      ]}
    />
  );
}

function ViewIndexCatalogPreview() {
  return (
    <View padding="md" border="border" style={{ width: "min(10rem, 100%)" }}>
      <Skeleton />
    </View>
  );
}

function WindowIndexCatalogPreview() {
  return (
    <Window
      depth={2}
      osControls="mac"
      style={{ minHeight: "7rem", width: "min(11rem, 100%)" }}
    />
  );
}

function ZoomIndexCatalogPreview() {
  return <Zoom appearance="filled" emphasis="secondary" />;
}

export const indexLayoutPreviewOverrides = {
  heatmap: HeatmapIndexCatalogPreview,
  indicator: IndicatorIndexCatalogPreview,
  "map-compass": MapCompassIndexCatalogPreview,
  "map-location-dot": MapLocationDotIndexCatalogPreview,
  "map-marker": MapMarkerIndexCatalogPreview,
  marquee: MarqueeIndexCatalogPreview,
  navigation: NavigationIndexCatalogPreview,
  "number-input": NumberInputIndexCatalogPreview,
  progress: ProgressIndexCatalogPreview,
  "scroll-area": ScrollAreaIndexCatalogPreview,
  table: TableIndexCatalogPreview,
  timeline: TimelineIndexCatalogPreview,
  view: ViewIndexCatalogPreview,
  window: WindowIndexCatalogPreview,
  zoom: ZoomIndexCatalogPreview,
};
