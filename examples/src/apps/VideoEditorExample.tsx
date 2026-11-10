import {
  Button,
  ButtonGroup,
  Input,
  ScrollArea,
  Separator,
  Stat,
  ToggleGroup,
  Tree,
  View,
  Text,
} from "density-ui/react";
import { useId, useState, type CSSProperties } from "react";
import { ExampleResizeRail } from "./ExampleResizeRail";
import { useExamplePaneSizes } from "./useExamplePaneSizes";
import {
  AudioLines,
  FastForward,
  Image,
  Pause,
  Play,
  Rewind,
  Type,
  Video,
  type LucideIcon,
} from "lucide-react";
import "./example-app-root.css";
import "./video-editor.css";

const mediaTabs: Array<{ label: string; icon: LucideIcon }> = [
  { label: "Video", icon: Video },
  { label: "Audio", icon: AudioLines },
  { label: "Images", icon: Image },
  { label: "Titles", icon: Type },
] as const;

const mediaItems = [
  { name: "Interview", duration: "02:14" },
  { name: "Product", duration: "00:42" },
  { name: "Screen", duration: "01:08" },
  { name: "B-roll", duration: "00:31" },
  { name: "Logo", duration: "00:06" },
  { name: "Music", duration: "03:20" },
];

// Each segment's widthWeight is its relative share of the row (used as a
// flex-grow value, so a row's segments lay out left-to-right proportional
// to their duration). color is a Density core var(--dn-color-*) token, not
// a literal value, so density/no-rogue-inline-style-tokens still catches
// an accidental literal color slipping into the style prop below.
const timelineRows = [
  {
    name: "V1",
    segments: [
      {
        label: "A roll",
        widthWeight: 5,
        color: "var(--dn-color-border-strong)",
      },
      {
        label: "Cutaway",
        widthWeight: 2,
        color: "var(--dn-color-border-strong)",
      },
      {
        label: "End card",
        widthWeight: 3,
        color: "var(--dn-color-border-strong)",
      },
    ],
  },
  {
    name: "V2",
    segments: [
      {
        label: "Product",
        widthWeight: 3,
        color: "var(--dn-color-chart-negative)",
      },
      {
        label: "Screen",
        widthWeight: 4,
        color: "var(--dn-color-chart-series-6)",
      },
      { label: "Logo", widthWeight: 1, color: "var(--dn-color-text-tertiary)" },
    ],
  },
  {
    name: "T1",
    segments: [
      {
        label: "Lower thirds",
        widthWeight: 5,
        color: "var(--dn-color-chart-series-2)",
      },
      { label: "CTA", widthWeight: 2, color: "var(--dn-color-chart-series-2)" },
    ],
  },
  {
    name: "A1",
    segments: [
      {
        label: "Music",
        widthWeight: 6,
        color: "var(--dn-color-text-secondary)",
      },
      {
        label: "Rise",
        widthWeight: 2,
        color: "var(--dn-color-text-secondary)",
      },
    ],
  },
  {
    name: "A2",
    segments: [
      {
        label: "Voiceover",
        widthWeight: 5,
        color: "var(--dn-color-border-strong)",
      },
      {
        label: "Room tone",
        widthWeight: 2,
        color: "var(--dn-color-border-strong)",
      },
    ],
  },
];

// Density does define a categorical color token set for exactly this case
// (--dn-color-chart-series-1..6, see src/core/variables.mjs), and PieChart
// uses it. But it's only wired up via a data-dn-chart-color attribute scoped
// to .dn-base-ui-chart in Chart.css — plain Views don't respond to it,
// and applying the CSS variable directly would require a style prop. Media
// thumbnails don't need to be individually distinguishable the way timeline
// clips do, so they keep cycling through the depth scale rather than taking
// the raw-style exception (see the timeline row rendering below, which does
// take that exception for its clip colors — see the core styling contract).
const SWATCH_DEPTHS = [-2, -1, 0, 1, 2] as const;

function swatchDepth(index: number) {
  return SWATCH_DEPTHS[index % SWATCH_DEPTHS.length];
}

export default function VideoEditorExample() {
  const mediaId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes("video-editor");
  const mediaWidth = paneSizes.media;
  const [projectName, setProjectName] = useState("Launch cut v2");
  const [selectedMediaTabs, setSelectedMediaTabs] = useState<string[]>([
    "Video",
  ]);
  const [expandedMediaFolderIds, setExpandedMediaFolderIds] = useState([
    "project-media",
  ]);
  const [selectedMediaFolderId, setSelectedMediaFolderId] = useState<string>();

  return (
    <View
      border="border"
      depth={0}
      gap="md"
      padding={true}
      aria-label="Video editor example"
      className="example-app-root video-editor"
    >
      <View border="none" depth={0}>
        <View
          aria-label="Video editor toolbar"
          size="lg"
          orientation="horizontal"
          align="center"
          justify="between"
          border="none"
          gap="xl"
        >
          <View className="example-bar-group" padding={false}>
            <Input
              aria-label="Project name"
              value={projectName}
              onChange={(event) => setProjectName(event.target.value)}
            />
          </View>
          <Button type="button" size="lg">
            Export
          </Button>
        </View>
      </View>
      {/* This mimics a desktop editor UI, so narrow viewports should scroll
      the sidebar/preview/properties columns horizontally rather than wrap
      them into a stack. ScrollArea's fit-content content wrapper lets the
      unwrapped row overflow instead of squishing, without a raw overflow-x
      style. */}
      <ScrollArea orientation="horizontal">
        <View
          className="video-editor-workspace"
          layout="grid"
          gap="sm"
          padding={false}
          align="stretch"
          style={
            {
              "--video-media-track":
                mediaWidth === undefined
                  ? undefined
                  : `clamp(14rem, ${mediaWidth}px, calc(100% - 30.9375rem - 1px))`,
            } as CSSProperties
          }
        >
          <View
            border="none"
            aria-label="Media types"
            role="complementary"
            depth={-1}
            padding={false}
          >
            <ToggleGroup
              aria-label="Media types"
              value={selectedMediaTabs}
              onValueChange={setSelectedMediaTabs}
              size="sm"
              items={mediaTabs.map((tab) => {
                const TabIcon = tab.icon;

                return {
                  value: tab.label,
                  label: (
                    <TabIcon aria-hidden="true" size={16} strokeWidth={1.75} />
                  ),
                  "aria-label": tab.label,
                };
              })}
            />
            <Tree
              size="xs"
              aria-label="Media folders"
              expandedIds={expandedMediaFolderIds}
              onExpandedIdsChange={setExpandedMediaFolderIds}
              selectedId={selectedMediaFolderId}
              onSelectedIdChange={setSelectedMediaFolderId}
              items={[
                {
                  id: "project-media",
                  label: "Project media",
                  children: [
                    { id: "interview", label: "Interview" },
                    { id: "product", label: "Product" },
                  ],
                },
                { id: "favorites", label: "Favorites" },
                { id: "recent-imports", label: "Recent imports" },
                { id: "shared", label: "Shared" },
              ]}
            />
          </View>
          <View
            border="none"
            id={mediaId}
            aria-label="Media browser"
            role="complementary"
            depth={-1}
            padding={true}
            gap="sm"
          >
            <View border="none" depth={0} orientation="horizontal">
              <Text as="strong" size="xs">
                Project media
              </Text>
              <Stat size="xs" label="Assets" value="24" />
            </View>
            <View orientation="horizontal" gap="sm" padding={false} wrap>
              {mediaItems.map((item, index) => (
                <Button key={item.name} type="button">
                  <View
                    depth={swatchDepth(index)}
                    padding={true}
                    aria-hidden="true"
                  />
                  <View
                    orientation="horizontal"
                    justify="between"
                    padding={false}
                    gap="xs"
                  >
                    <Text size="2xs">{item.name}</Text>
                    <Stat size="2xs" label="Duration" value={item.duration} />
                  </View>
                </Button>
              ))}
            </View>
          </View>
          <ExampleResizeRail
            label="Resize media browser"
            controls={mediaId}
            orientation="vertical"
            controlledSide="before"
            minRem={14}
            otherMinRem={18}
            onResize={(size) => setPaneSize("media", size)}
          />
          <View orientation="vertical" gap="sm" padding={false}>
            {/* View has no grow/flex-fill prop (confirmed against
            View.tsx/layout.css — no equivalent exists), so this frame sizes
            to its padding and content instead of filling the remaining
            column height the way the original grid-row layout did. Left as
            an honest gap rather than reaching for a raw style. */}
            <View depth={-1} justify="center" align="center" padding={true}>
              {/* Density has no aspect-ratio prop or data-dn-* token
              (checked View.tsx and src/core/styles — padding,
              gap, and depth don't cover intrinsic sizing ratios), so a
              real <video> preview surface needs one set directly. No
              color is set in the style below — the surrounding
              depth={-1} View supplies the surface background, so only
              the aspect-ratio sizing needs the raw-style exception (see
              the core styling contract). */}
              <video
                muted
                playsInline
                aria-label="Video preview"
                // eslint-disable-next-line examples/no-raw-styles -- no Density aspect-ratio prop/token exists yet; see the core styling contract
                style={{ width: "100%", aspectRatio: "16 / 9" }}
              />
            </View>
            <ButtonGroup aria-label="Preview transport controls" size="md">
              <Button type="button" aria-label="Scrub backward" square>
                <Rewind aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
              <Button type="button" aria-label="Play" square>
                <Play
                  aria-hidden="true"
                  size={16}
                  strokeWidth={1.75}
                  fill="currentColor"
                />
              </Button>
              <Button type="button" aria-label="Pause" square>
                <Pause aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
              <Button type="button" aria-label="Scrub forward" square>
                <FastForward aria-hidden="true" size={16} strokeWidth={1.75} />
              </Button>
            </ButtonGroup>
          </View>
        </View>
      </ScrollArea>
      <View orientation="vertical" gap="xs" padding={false}>
        {timelineRows.map((row) => (
          <View
            key={row.name}
            orientation="horizontal"
            depth={-1}
            align="center"
            padding={false}
          >
            <View padding={true} align="center" justify="center">
              <Text emphasis="secondary" size="2xs">
                {row.name}
              </Text>
            </View>
            <Separator orientation="vertical" />
            {/* Density has no prop or data-dn-* attribute for proportional
            (grid-track/flex-basis) element widths, and no arbitrary
            per-element background color outside chart components (checked
            View.tsx and src/core/styles — data-dn-depth is a
            five-level surface scale, and chart series colors only
            apply within .dn-base-ui-chart per Chart.css). A track lane
            needs both to read as real clip segments, so each segment sets
            flex-grow (from its relative duration) and a background color
            directly (see the core styling contract). wrap is dropped here
            on purpose — clips must stay in one horizontal lane, not wrap
            into a stack. */}
            <View
              gap="xs"
              orientation="horizontal"
              padding={true}
              align="stretch"
            >
              {row.segments.map((segment) => (
                <View
                  border="none"
                  depth={0}
                  key={`${row.name}-${segment.label}`}
                  padding={true}
                  // eslint-disable-next-line examples/no-raw-styles -- proportional track-segment width and per-clip color have no Density prop or data-dn-* attribute; see the core styling contract
                  style={{
                    flex: `${segment.widthWeight} 1 0%`,
                    backgroundColor: segment.color,
                  }}
                >
                  <Text size="xs">{segment.label}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
