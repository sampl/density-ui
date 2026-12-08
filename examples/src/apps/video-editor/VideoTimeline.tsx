import { Button, Ruler, Text, View, Zoom } from "density-ui/react";
import {
  AudioLines,
  Bookmark,
  Captions,
  Film,
  MousePointer2,
  Music2,
  Scissors,
} from "lucide-react";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ClipDetails } from "./ClipDetails";
import {
  formatTimecode,
  frameRate,
  playheadFrame,
  sequenceDurationFrames,
  sequenceTitles,
  shots,
} from "./editSequence";

const pictureColor = "var(--dn-color-blue)";
const titleColor = "var(--dn-color-purple)";
const voiceColor = "var(--dn-color-green)";
const scoreColor = "var(--dn-color-yellow)";
const laneBackground = "var(--dn-color-depth--2)";
const cursorColor = "var(--dn-color-red)";

function framePosition(frame: number) {
  return `${(frame / sequenceDurationFrames) * 100}%`;
}

function makeWaveform(seed: number, speech: boolean) {
  const samples = 540;
  const top: string[] = [];
  const bottom: string[] = [];
  for (let index = 0; index <= samples; index++) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    const texture = (seed / 4294967296) ** 0.6;
    const phrase = Math.sin(index * 0.035) + Math.cos(index * 0.093);
    const envelope = speech
      ? Math.max(0.05, phrase / 2 + 0.17)
      : 0.36 + Math.abs(phrase) * 0.31;
    const level =
      (0.6 + 13 * envelope * texture) *
      Math.min(1, index / 6, (samples - index) / 14);
    top.push(`${index},${(15 - level).toFixed(1)}`);
    bottom.push(`${index},${(15 + level * 0.79).toFixed(1)}`);
  }
  return `M${top.join(" ")} L${bottom.reverse().join(" ")} Z`;
}

const narrationPeaks = makeWaveform(157, true);
const musicPeaks = makeWaveform(431, false);

function TimeRuler({
  frame,
  bookmarks,
}: {
  frame: number;
  bookmarks: number[];
}) {
  const axis = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const duration = sequenceDurationFrames / frameRate;

  useEffect(() => {
    const element = axis.current;
    if (!element) return;
    setWidth(element.clientWidth);
    if (typeof ResizeObserver === "undefined") return;
    // The shared ruler takes logical pixels. The preview may scale the entire editor.
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function formatTick(seconds: number) {
    const time = formatTimecode(Math.floor(seconds) * frameRate).slice(3, 8);
    const fraction = String(seconds).split(".")[1];
    const label = fraction ? `${time}.${fraction}` : time;
    // Reserve the ruler's 3px inset and one monospace character cell per glyph.
    const spaceAfterTick = ((duration - seconds) * width) / duration;
    return spaceAfterTick >= 3 + label.length * 8 ? label : "";
  }

  return (
    <View
      ref={axis}
      className="video-time-ruler"
      depth={-2}
      overflow="hidden"
      justify="end"
      padding="none"
      gap="none"
    >
      {width > 0 && (
        <Ruler
          label="Timeline time ruler"
          length={width}
          unitsPerPixel={duration / width}
          formatValue={formatTick}
          depth={-2}
          emphasis="tertiary"
          size="sm"
        />
      )}
      <svg
        className="video-time-marker"
        aria-hidden="true"
        width="100%"
        height="100%"
      >
        {bookmarks.map((at) => (
          <svg
            key={at}
            x={framePosition(at)}
            y="100%"
            width="1"
            height="1"
            overflow="visible"
          >
            <path d="M-4 -10h8v9l-4-2-4 2Z" fill="var(--dn-color-yellow)" />
          </svg>
        ))}
        <svg
          x={framePosition(frame)}
          width="1"
          height="100%"
          overflow="visible"
        >
          <path d="M-5 0h10v7l-5 5-5-5Z" fill={cursorColor} />
          <line
            x1="0"
            x2="0"
            y1="8"
            y2="100%"
            stroke={cursorColor}
            strokeWidth="2"
          />
        </svg>
      </svg>
    </View>
  );
}

function TitleClip({
  start,
  length,
  label,
}: {
  start: number;
  length: number;
  label: string;
}) {
  return (
    <svg
      x={framePosition(start * frameRate)}
      width={framePosition(length * frameRate)}
      y="11%"
      height="78%"
    >
      <rect
        width="100%"
        height="100%"
        rx="2"
        fill={titleColor}
        fillOpacity=".22"
      />
      <rect width="3" height="100%" fill={titleColor} />
      <text x="8" y="50%" dy=".34em" fill="currentColor">
        {label}
      </text>
    </svg>
  );
}

type PictureClip = (typeof shots)[number];

function segmentsForCuts(cuts: number[]): PictureClip[] {
  return shots.flatMap((shot) => {
    const end = shot.startFrame + shot.durationFrames;
    const starts = [
      shot.startFrame,
      ...cuts.filter((cut) => cut > shot.startFrame && cut < end),
    ];
    return starts.map((startFrame, index) => ({
      ...shot,
      startFrame,
      durationFrames: (starts[index + 1] ?? end) - startFrame,
    }));
  });
}

function Filmstrip({
  clips,
  selected,
}: {
  clips: PictureClip[];
  selected: PictureClip;
}) {
  const id = useId();
  return clips.map((shot) => {
    const pattern = `${id}-${shot.startFrame}`;
    return (
      <svg
        key={shot.startFrame}
        x={framePosition(shot.startFrame)}
        width={framePosition(shot.durationFrames)}
        y="5%"
        height="90%"
      >
        <defs>
          <pattern
            id={pattern}
            width="78"
            height="100%"
            patternUnits="userSpaceOnUse"
          >
            <image
              href={shot.image}
              width="78"
              height="100%"
              preserveAspectRatio="xMidYMid slice"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${pattern})`} />
        <rect width="100%" height="16" fill={laneBackground} opacity=".83" />
        <text x="6" y="12" fill="currentColor">
          {shot.name}
        </text>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="none"
          stroke={shot === selected ? pictureColor : laneBackground}
          strokeWidth={shot === selected ? 4 : 2}
        />
      </svg>
    );
  });
}

function AudioClip({
  start,
  end,
  color,
  label,
  peaks,
}: {
  start: number;
  end: number;
  color: string;
  label: string;
  peaks: string;
}) {
  return (
    <svg
      x={framePosition(start * frameRate)}
      width={framePosition((end - start) * frameRate)}
      y="7%"
      height="86%"
    >
      <rect width="100%" height="100%" fill={color} fillOpacity=".22" rx="2" />
      <rect width="3" height="100%" fill={color} />
      <text x="7" y="12" fill="currentColor">
        {label}
      </text>
      <svg
        x="3"
        width="99.5%"
        y="32%"
        height="68%"
        viewBox="0 0 540 30"
        preserveAspectRatio="none"
      >
        <path d={peaks} fill={color} fillOpacity=".89" />
      </svg>
    </svg>
  );
}

function Track({
  name,
  icon: Icon,
  frame,
  children,
}: {
  name: string;
  icon: typeof Film;
  frame: number;
  children: ReactNode;
}) {
  const x = framePosition(frame);
  return (
    <>
      <span
        className="video-track-label"
        data-dn-layout="flex"
        data-dn-gap="md"
        data-dn-align="center"
        data-dn-depth="-1"
        data-dn-border="block-end inline-end"
      >
        <Icon aria-hidden="true" size={14} />
        <Text size="xs">{name}</Text>
      </span>
      <svg className="video-track-art" aria-hidden="true">
        <rect width="100%" height="100%" fill={laneBackground} />
        {children}
        <line
          x1="0"
          x2="100%"
          y1="100%"
          y2="100%"
          stroke="var(--dn-color-border)"
        />
        <line
          x1={x}
          x2={x}
          y1="0"
          y2="100%"
          stroke={cursorColor}
          strokeWidth="2"
        />
      </svg>
    </>
  );
}

function pointerFrame(event: PointerEvent<HTMLElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const fraction = (event.clientX - bounds.left) / bounds.width;
  return Math.max(
    0,
    Math.min(
      sequenceDurationFrames - 1,
      Math.floor(fraction * sequenceDurationFrames),
    ),
  );
}

function PictureClipTargets({
  clips,
  selected,
  onSeek,
}: {
  clips: PictureClip[];
  selected: PictureClip;
  onSeek: (frame: number) => void;
}) {
  const pictureColumns = clips
    .map((shot) => `${shot.durationFrames}fr`)
    .join(" ");
  return (
    <span
      className="video-picture-targets"
      role="group"
      aria-label="Picture clips"
      data-dn-layout="grid"
      data-dn-gap="none"
      data-dn-padding="none"
      // eslint-disable-next-line examples/no-raw-styles -- Each shot's focusable target must cover its frame-accurate filmstrip.
      style={{ gridTemplateColumns: pictureColumns }}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        onSeek(pointerFrame(event));
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId))
          onSeek(pointerFrame(event));
      }}
    >
      {clips.map((shot) => (
        <ClipDetails key={shot.startFrame} fileName={shot.fileName}>
          <button
            type="button"
            className="video-picture-target"
            aria-label={`Cue ${shot.name}${clips.filter((clip) => clip.id === shot.id).length > 1 ? ` at ${formatTimecode(shot.startFrame)}` : ""}`}
            aria-pressed={shot === selected}
            onClick={(event) => {
              // Pointer scrubbing lands at the exact frame; keyboard activation cues the cut.
              if (event.detail === 0) onSeek(shot.startFrame);
            }}
          />
        </ClipDetails>
      ))}
    </span>
  );
}

type TimelineProps = {
  frame?: number;
  onFrameChange?: (frame: number) => void;
};

export function VideoTimeline({
  frame = playheadFrame,
  onFrameChange,
}: TimelineProps) {
  const [zoom, setZoom] = useState(100);
  const [cuts, setCuts] = useState<number[]>([]);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const viewport = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLSpanElement>(null);
  const previousZoom = useRef(zoom);
  const clips = useMemo(() => segmentsForCuts(cuts), [cuts]);
  const selected =
    clips.find((clip) => frame < clip.startFrame + clip.durationFrames) ??
    clips[clips.length - 1];
  const bookmarked = bookmarks.includes(frame);

  function split(at: number) {
    if (
      at <= 0 ||
      at >= sequenceDurationFrames ||
      shots.some((shot) => shot.startFrame === at)
    )
      return;
    setCuts((current) =>
      current.includes(at) ? current : [...current, at].sort((a, b) => a - b),
    );
  }

  useLayoutEffect(() => {
    const scroll = viewport.current;
    if (!scroll || !rail.current || !scroll.clientWidth) return;
    const laneWidth = scroll.clientWidth - rail.current.offsetWidth;
    const fraction = frame / sequenceDurationFrames;
    const position = laneWidth * (zoom / 100) * fraction;
    // Anchor zoom at the playhead, then follow transport seeks beyond either viewport edge.
    const anchored =
      scroll.scrollLeft +
      laneWidth * ((zoom - previousZoom.current) / 100) * fraction;
    scroll.scrollLeft = Math.max(
      0,
      Math.min(position, Math.max(anchored, position - laneWidth + 1)),
    );
    previousZoom.current = zoom;
  }, [zoom, frame]);

  return (
    // eslint-disable-next-line examples/no-layout-html-elements -- The editor demonstrates Core attributes directly on the named timeline region.
    <section
      className="video-sequence"
      aria-label="Editing timeline"
      data-dn-flex="fill"
      data-dn-layout="flex"
      data-dn-orientation="vertical"
      data-dn-gap="none"
      data-dn-padding="none"
      data-dn-size="2xs"
    >
      <View
        className="video-sequence-tools"
        role="toolbar"
        aria-label="Timeline tools"
        orientation="horizontal"
        depth={0}
        border="block-end"
        align="center"
        padding="sm"
        gap="sm"
        flex="fixed"
        wrap
      >
        <View
          width="auto"
          orientation="horizontal"
          align="center"
          gap="xs"
          padding="none"
        >
          <Button
            type="button"
            appearance="ghost"
            emphasis="tertiary"
            size="md"
            square
            title="Split at playhead"
            aria-label="Split at playhead"
            disabled={frame === selected.startFrame}
            onClick={() => split(frame)}
          >
            <Scissors size={15} />
          </Button>
          <Button
            type="button"
            appearance="ghost"
            emphasis="tertiary"
            size="md"
            square
            title={bookmarked ? "Remove bookmark" : "Add bookmark"}
            aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
            aria-pressed={bookmarked}
            onClick={() =>
              setBookmarks((current) =>
                current.includes(frame)
                  ? current.filter((at) => at !== frame)
                  : [...current, frame],
              )
            }
          >
            <Bookmark size={15} fill={bookmarked ? "currentColor" : "none"} />
          </Button>
          <Button
            type="button"
            appearance="ghost"
            emphasis="tertiary"
            size="md"
            showChevron
            title="Cursor type"
            aria-label="Cursor type"
          >
            <MousePointer2 size={15} />
          </Button>
        </View>
        <span data-dn-flex="fill" />
        <View
          width="auto"
          orientation="horizontal"
          align="center"
          gap="sm"
          padding="none"
        >
          <Text
            as="output"
            aria-label="Timeline zoom percentage"
            fontFamily="mono"
            size="xs"
            emphasis="tertiary"
          >
            {zoom}%
          </Text>
          <Zoom
            aria-label="Timeline zoom controls"
            orientation="horizontal"
            slider
            size="sm"
            appearance="ghost"
            emphasis="tertiary"
            zoomOutDisabled={zoom === 100}
            zoomInDisabled={zoom === 400}
            onZoomOut={() => setZoom(Math.max(100, zoom - 25))}
            onZoomIn={() => setZoom(Math.min(400, zoom + 25))}
            sliderProps={{
              "aria-label": "Timeline zoom",
              min: 100,
              max: 400,
              step: 25,
              value: zoom,
              onValueChange: (value) => {
                if (typeof value === "number") setZoom(value);
              },
            }}
          />
        </View>
      </View>
      <View
        ref={viewport}
        className="video-track-viewport"
        flex="fill"
        overflowX="auto"
        overflowY="hidden"
        gap="none"
        padding="none"
      >
        <View
          className="video-sequence-grid"
          layout="grid"
          gap="none"
          padding="none"
          height="full"
          // eslint-disable-next-line examples/no-raw-styles -- Zoom scales only the time axis; the sticky track rail retains its original width.
          style={{
            width: `calc(var(--video-track-rail) + (100% - var(--video-track-rail)) * ${zoom / 100})`,
          }}
        >
          <span
            ref={rail}
            role="group"
            aria-label="Timeline timing"
            className="video-track-label"
            data-dn-layout="flex"
            data-dn-orientation="horizontal"
            data-dn-align="center"
            data-dn-gap="xs"
            data-dn-wrap=""
            data-dn-depth="-2"
            data-dn-border="block-end inline-end"
          >
            <Text
              as="output"
              aria-label="Program timecode"
              fontFamily="mono"
              size="sm"
              emphasis="secondary"
            >
              {formatTimecode(frame)}
            </Text>
            <span
              data-dn-layout="flex"
              data-dn-align="center"
              data-dn-gap="xs"
              data-dn-padding="none"
            >
              <Text size="xs" emphasis="tertiary" aria-hidden="true">
                /
              </Text>
              <Text
                aria-label="Sequence duration"
                fontFamily="mono"
                size="xs"
                emphasis="tertiary"
              >
                {formatTimecode(sequenceDurationFrames)}
              </Text>
            </span>
          </span>
          <TimeRuler frame={frame} bookmarks={bookmarks} />
          <Track name="Titles" icon={Captions} frame={frame}>
            {sequenceTitles.map((title) => (
              <TitleClip key={title.start} {...title} />
            ))}
          </Track>
          <Track name="Picture" icon={Film} frame={frame}>
            <Filmstrip clips={clips} selected={selected} />
          </Track>
          <Track name="Voiceover" icon={AudioLines} frame={frame}>
            <AudioClip
              start={2}
              end={16}
              label="Road notes · Take 01"
              color={voiceColor}
              peaks={narrationPeaks}
            />
            <AudioClip
              start={19}
              end={30}
              label="Road notes · Take 02"
              color={voiceColor}
              peaks={narrationPeaks}
            />
          </Track>
          <Track name="Music" icon={Music2} frame={frame}>
            <AudioClip
              start={0}
              end={36}
              label="Northern lights.wav"
              color={scoreColor}
              peaks={musicPeaks}
            />
          </Track>
          {onFrameChange && (
            <>
              <PictureClipTargets
                clips={clips}
                selected={selected}
                onSeek={onFrameChange}
              />
              <input
                className="video-sequence-seek"
                type="range"
                aria-label="Timeline playhead"
                aria-valuetext={formatTimecode(frame)}
                min="0"
                max={sequenceDurationFrames - 1}
                value={frame}
                onPointerDown={(event) => {
                  if (!event.isPrimary || event.button !== 0) return;
                  event.preventDefault();
                  event.currentTarget.focus({ preventScroll: true });
                  event.currentTarget.setPointerCapture(event.pointerId);
                  onFrameChange(pointerFrame(event));
                }}
                onPointerMove={(event) => {
                  if (event.currentTarget.hasPointerCapture(event.pointerId))
                    onFrameChange(pointerFrame(event));
                }}
                onChange={(event) => onFrameChange(Number(event.target.value))}
              />
            </>
          )}
        </View>
      </View>
    </section>
  );
}
