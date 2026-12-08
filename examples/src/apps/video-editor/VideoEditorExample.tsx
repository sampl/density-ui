import {
  Button,
  Canvas,
  CanvasOverlay,
  Text,
  ToggleGroup,
  View,
  Window,
} from "density-ui/react";
import {
  Check,
  Ellipsis,
  FastForward,
  Maximize2,
  Palette,
  Pause,
  Play,
  Rewind,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useId, useState, type CSSProperties } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import {
  frameRate,
  playheadFrame,
  sequenceDurationFrames,
  shotAtFrame,
  shots,
} from "./editSequence";
import type { MediaClip } from "./mediaLibrary";
import { VideoMediaPool } from "./VideoMediaPool";
import { VideoTimeline } from "./VideoTimeline";
import { VideoWindowHeader } from "./VideoWindowHeader";
import "../example-app-root.css";
import "./video-editor.css";

const lastFrame = sequenceDurationFrames - 1;

function PreviewUtility({
  label,
  icon: Icon,
}: {
  label: string;
  icon: LucideIcon;
}) {
  return (
    <Button
      type="button"
      square
      size="xs"
      appearance="ghost"
      emphasis="tertiary"
      aria-label={label}
      title={label}
    >
      <Icon size={15} aria-hidden="true" />
    </Button>
  );
}

export default function VideoEditorExample() {
  const mediaId = useId();
  const timelineId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes("video-editor");
  const [frame, setFrame] = useState(playheadFrame);
  const [playbackStart, setPlaybackStart] = useState<number | null>(null);
  const playing = playbackStart !== null;
  const [source, setSource] = useState<MediaClip | null>(null);
  const shot = shotAtFrame(frame);
  const index = shots.indexOf(shot);

  useEffect(() => {
    if (playbackStart === null) return;
    // Advance from elapsed time so background tabs and slow repaints don't stretch a shot.
    let firstTick: number | undefined;
    let request: number;
    const tick = (now: number) => {
      firstTick ??= now;
      const next = Math.min(
        lastFrame,
        playbackStart + Math.floor(((now - firstTick) * frameRate) / 1000),
      );
      setFrame(next);
      if (next === lastFrame) setPlaybackStart(null);
      else request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [playbackStart]);

  function seek(next: number) {
    setSource(null);
    setPlaybackStart(null);
    setFrame(next);
  }

  function togglePlayback() {
    setSource(null);
    if (playing) setPlaybackStart(null);
    else {
      const from = frame >= lastFrame ? 0 : frame;
      setFrame(from);
      setPlaybackStart(from);
    }
  }

  function runTransport([command]: string[]) {
    switch (command) {
      case "start":
        return seek(0);
      case "rewind":
        return seek(
          frame > shot.startFrame
            ? shot.startFrame
            : shots[Math.max(0, index - 1)].startFrame,
        );
      case "forward":
        return seek(shots[index + 1]?.startFrame ?? lastFrame);
      case "end":
        return seek(lastFrame);
      default:
        // Activating the pressed Play toggle clears the group and pauses the sequence.
        return togglePlayback();
    }
  }

  return (
    <Window
      aria-label="Video editor example"
      className="example-app-root video-editor"
      depth={0}
      border="border"
      padding="none"
      osControls="mac"
      trafficLightsColor="gray"
      header={<VideoWindowHeader />}
      // eslint-disable-next-line examples/no-raw-styles -- The shared resize rails measure the saved pane dimensions in pixels.
      style={
        {
          "--video-media-width": paneSizes.media && `${paneSizes.media}px`,
          "--video-sidebar-width":
            paneSizes.sidebar && `${paneSizes.sidebar}px`,
          "--video-timeline-height":
            paneSizes.timeline && `${paneSizes.timeline}px`,
        } as CSSProperties
      }
    >
      <View
        border={["block-start", "inline-start", "inline-end"]}
        flex="fill"
        gap="none"
        overflow="auto"
      >
        <section
          className="video-editor-workspace"
          aria-label="Editing workspace"
          data-dn-layout="grid"
          data-dn-gap="none"
        >
          <VideoMediaPool
            id={mediaId}
            selectedId={source?.id ?? shot.id}
            onSelect={seek}
            onResizeSidebar={(width) => setPaneSize("sidebar", width)}
            onPreviewSource={(clip) => {
              setPlaybackStart(null);
              setSource(clip);
            }}
          />
          <ExampleResizeRail
            label="Resize media browser"
            controls={mediaId}
            orientation="vertical"
            controlledSide="before"
            minRem={14}
            otherMinRem={18}
            onResize={(size) => setPaneSize("media", size)}
          />
          <View
            className="video-editor-monitor"
            role="region"
            aria-label="Program monitor"
            depth={-2}
            align="center"
            justify="center"
            overflow="hidden"
          >
            <View
              className="video-editor-program-stage"
              depth={-2}
              flex="fill"
              align="center"
              justify="center"
              overflow="hidden"
            >
              <Canvas
                background={null}
                depth={-2}
                data-dn-reveal=""
                className="video-editor-program-picture"
                overlays={
                  <CanvasOverlay
                    position="top-right"
                    surface="translucent"
                    padding="none"
                    data-dn-reveal-target="hover"
                    data-dn-reveal-layout="reserve"
                  >
                    <Button
                      type="button"
                      square
                      size="sm"
                      appearance="ghost"
                      aria-label="Fullscreen"
                      title="Fullscreen"
                      disabled
                      focusableWhenDisabled
                    >
                      <Maximize2 size={16} aria-hidden="true" />
                    </Button>
                  </CanvasOverlay>
                }
              >
                <video
                  muted
                  playsInline
                  aria-label="Video preview"
                  className="video-editor-preview"
                  poster={source?.image ?? shot.image}
                />
              </Canvas>
            </View>
            <View
              className="video-editor-preview-toolbar"
              role="group"
              aria-label="Preview toolbar"
              layout="grid"
              columns={["fill", "max-content", "fill"]}
              align="center"
              gap="none"
              padding="sm"
              size="sm"
              depth={-2}
              flex="fixed"
            >
              <View orientation="horizontal" gap="none" align="center">
                <PreviewUtility label="Options" icon={SlidersHorizontal} />
                <PreviewUtility label="Color palette" icon={Palette} />
              </View>
              <ToggleGroup
                className="video-editor-preview-playback"
                aria-label="Preview transport controls"
                size="lg"
                square
                appearance="ghost"
                emphasis="tertiary"
                value={playing ? ["play"] : []}
                onValueChange={runTransport}
                items={[
                  {
                    value: "start",
                    "aria-label": "Go to beginning",
                    label: <SkipBack size={18} aria-hidden="true" />,
                  },
                  {
                    value: "rewind",
                    "aria-label": "Rewind",
                    label: <Rewind size={18} aria-hidden="true" />,
                  },
                  {
                    value: "play",
                    emphasis: "secondary",
                    "aria-label": playing ? "Pause" : "Play",
                    label: playing ? (
                      <Pause size={18} fill="currentColor" aria-hidden="true" />
                    ) : (
                      <Play size={18} fill="currentColor" aria-hidden="true" />
                    ),
                  },
                  {
                    value: "forward",
                    "aria-label": "Fast-forward",
                    label: <FastForward size={18} aria-hidden="true" />,
                  },
                  {
                    value: "end",
                    "aria-label": "Go to end",
                    label: <SkipForward size={18} aria-hidden="true" />,
                  },
                ]}
              />
              <View
                className="video-editor-preview-more"
                orientation="horizontal"
                align="center"
                justify="end"
                gap="none"
              >
                <PreviewUtility label="More options" icon={Ellipsis} />
              </View>
            </View>
          </View>
        </section>
        <ExampleResizeRail
          label="Resize timeline"
          controls={timelineId}
          orientation="horizontal"
          controlledSide="after"
          minRem={13}
          otherMinRem={15}
          onResize={(size) => setPaneSize("timeline", size)}
        />
        <div
          id={timelineId}
          className="video-editor-timeline-space"
          data-dn-layout="flex"
          data-dn-orientation="vertical"
          data-dn-gap="none"
        >
          <VideoTimeline frame={frame} onFrameChange={seek} />
        </div>
      </View>
      <View
        role="contentinfo"
        aria-label="Editor status"
        depth={-2}
        emphasis="tertiary"
        orientation="horizontal"
        align="center"
        justify="between"
        border="block-start"
        padding="sm"
        size="xs"
        flex="fixed"
        wrap
      >
        <View orientation="horizontal" width="auto" align="center" gap="sm">
          <Check size={14} aria-hidden="true" />
          <Text size="xs">File saved</Text>
        </View>
        <View
          role="group"
          aria-label="Sequence format"
          width="auto"
          orientation="horizontal"
          align="center"
          gap="3xl"
          size="xs"
        >
          <Text size="xs" fontFamily="mono">
            16:9
          </Text>
          <Text size="xs" fontFamily="mono">
            3840 × 2160
          </Text>
          <Text size="xs" fontFamily="mono">
            {frameRate} fps
          </Text>
        </View>
      </View>
    </Window>
  );
}
