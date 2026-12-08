import { Button, List, Tabs, Text, View } from "density-ui/react";
import {
  Blend,
  Diamond,
  Film,
  Grid2X2,
  List as ListIcon,
  PanelLeft,
  Type,
  WandSparkles,
} from "lucide-react";
import { useId, useState } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { ClipDetails } from "./ClipDetails";
import { formatTimecode } from "./editSequence";
import { mediaGroups, mediaClips, type MediaClip } from "./mediaLibrary";

// Underline tabs meet a baseline inside the scrolling list so their lower edge stays visible.
const resourceTabList = {
  "aria-label": "Editing resources",
  "data-dn-border": "block-end",
} as const;

// Tabs renders a linked panel for an empty fragment and omits it for null content.
const emptyPanel = <></>;

export function VideoMediaPool({
  id,
  selectedId,
  onSelect,
  onPreviewSource,
  onResizeSidebar,
}: {
  id: string;
  selectedId: string;
  onSelect: (frame: number) => void;
  onPreviewSource: (clip: MediaClip) => void;
  onResizeSidebar: (width: number) => void;
}) {
  const sidebarId = useId();
  const [tab, setTab] = useState("media");
  const [bin, setBin] = useState(mediaGroups[0].bins[0]);
  const [showBins, setShowBins] = useState(true);
  const [listMode, setListMode] = useState(false);
  const visible = mediaClips.filter((clip) => bin.shots.includes(clip.id));

  function selectClip(clip: MediaClip) {
    if (clip.startFrame === undefined) onPreviewSource(clip);
    else onSelect(clip.startFrame);
  }
  const media = (
    <View height="full" orientation="horizontal" gap="none" overflow="hidden">
      {showBins && (
        <>
          <aside
            id={sidebarId}
            className="video-editor-bins"
            data-dn-layout="flex"
            data-dn-orientation="vertical"
            data-dn-depth="-1"
          >
            <View padding="md" gap="lg">
              {mediaGroups.map((group) => (
                <View key={group.label} gap="sm" padding="none">
                  <Text as="h2" size="xs" title emphasis="tertiary">
                    {group.label}
                  </Text>
                  <List
                    aria-label={group.label}
                    size="sm"
                    padding="sm"
                    items={group.bins.map((entry) => ({
                      id: entry.id,
                      title: entry.label,
                      kind: "action",
                      emphasis: "secondary",
                      active: bin.id === entry.id,
                      "aria-current": bin.id === entry.id || undefined,
                      childrenStart: (
                        <entry.icon size={14} aria-hidden="true" />
                      ),
                      onClick: () => setBin(entry),
                    }))}
                  />
                </View>
              ))}
            </View>
          </aside>
          <ExampleResizeRail
            className="example-resize-rail video-editor-bin-rail"
            label="Resize media sidebar"
            controls={sidebarId}
            orientation="vertical"
            controlledSide="before"
            minRem={7}
            otherMinRem={7}
            onResize={(width) => onResizeSidebar(width)}
          />
        </>
      )}
      <View flex="fill" gap="none" overflow="hidden">
        <View
          orientation="horizontal"
          role="toolbar"
          aria-label="Footage controls"
          wrap
          justify="between"
          align="center"
          border="block-end"
          padding="sm"
          size="xs"
          flex="fixed"
        >
          <Text size="2xs" emphasis="tertiary" wrap={false}>
            {visible.length} {visible.length === 1 ? "clip" : "clips"}
          </Text>
          <View width="auto" orientation="horizontal" align="center" gap="xs">
            <Button
              className="video-editor-bin-toggle"
              aria-label="Show media bins"
              aria-pressed={showBins}
              title="Show media bins"
              appearance="ghost"
              emphasis="tertiary"
              size="xs"
              square
              onClick={() => setShowBins(!showBins)}
            >
              <PanelLeft size={14} />
            </Button>
            <Button
              aria-label="Thumbnail view"
              aria-pressed={!listMode}
              title="Thumbnail view"
              appearance="ghost"
              emphasis="tertiary"
              selected={!listMode}
              size="xs"
              square
              onClick={() => setListMode(false)}
            >
              <Grid2X2 size={14} />
            </Button>
            <Button
              aria-label="List view"
              aria-pressed={listMode}
              title="List view"
              appearance="ghost"
              emphasis="tertiary"
              selected={listMode}
              size="xs"
              square
              onClick={() => setListMode(true)}
            >
              <ListIcon size={14} />
            </Button>
          </View>
        </View>
        <View flex="fill" overflowY="auto" padding="sm">
          <section
            className="video-editor-clips"
            data-list={listMode || undefined}
            aria-label={bin.label}
            data-dn-layout="grid"
            data-dn-gap="sm"
          >
            {visible.map((shot) => (
              <ClipDetails key={shot.id} fileName={shot.fileName}>
                <button
                  className="video-editor-media-card"
                  type="button"
                  aria-label={`Select ${shot.name}`}
                  aria-pressed={selectedId === shot.id}
                  data-dn-clickable=""
                  data-dn-appearance="ghost"
                  data-dn-radius="sm"
                  onClick={() => selectClip(shot)}
                >
                  <span className="video-editor-thumb">
                    <img src={shot.image} alt="" width={160} height={90} />
                    <Text
                      className="video-editor-clip-length"
                      size="2xs"
                      fontFamily="mono"
                    >
                      {formatTimecode(shot.durationFrames).slice(3)}
                    </Text>
                  </span>
                  <span
                    className="video-editor-clip-caption"
                    data-dn-layout="flex"
                    data-dn-orientation="horizontal"
                    data-dn-align="center"
                    data-dn-gap="xs"
                  >
                    <Film size={12} aria-hidden="true" />
                    <Text size="xs" wrap={false}>
                      {shot.name}
                    </Text>
                  </span>
                </button>
              </ClipDetails>
            ))}
          </section>
        </View>
      </View>
    </View>
  );
  return (
    <View
      id={id}
      role="complementary"
      aria-label="Media browser"
      depth={0}
      overflow="hidden"
    >
      <Tabs
        listProps={resourceTabList}
        className="video-editor-media-tabs"
        tabStyle="underline"
        padding="lg"
        value={tab}
        onValueChange={setTab}
        size="sm"
        gap="none"
        listWrapper={(list) => (
          <View depth={0} padding="none">
            {list}
          </View>
        )}
        items={[
          {
            id: "media",
            label: "Media",
            childrenStart: <Film size={14} aria-hidden="true" />,
            content: media,
          },
          {
            id: "keyframes",
            label: "Keyframes",
            childrenStart: <Diamond size={14} aria-hidden="true" />,
            content: emptyPanel,
          },
          {
            id: "titles",
            label: "Titles",
            childrenStart: <Type size={14} aria-hidden="true" />,
            content: emptyPanel,
          },
          {
            id: "transitions",
            label: "Transitions",
            childrenStart: <Blend size={14} aria-hidden="true" />,
            content: emptyPanel,
          },
          {
            id: "effects",
            label: "Effects",
            childrenStart: <WandSparkles size={14} aria-hidden="true" />,
            content: emptyPanel,
          },
        ]}
      />
    </View>
  );
}
