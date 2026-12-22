import { Ruler, ScrollArea, View } from "density-ui/react";
import {
  memo,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { Scrubber } from "./Scrubber";
import { sections, tracks, totalBeats, type Mix } from "./session";

function waveform(track: number, start: number, bars: number) {
  // Seed by clip so zooming and playback never change the waveform.
  let seed = 15 + track * 71 + start * 8;
  const random = () =>
    (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
  const top: string[] = [],
    bottom: string[] = [];
  const count = bars * 72;
  for (let x = 0; x < count; x++) {
    const beat = x / 18;
    const hit = track === 1 ? (beat * 2) % 1 : beat % 1;
    const envelope =
      track < 2
        ? Math.exp(-hit * 5) *
            (0.74 + 0.26 * Math.cos(Math.floor(beat) * Math.PI)) +
          0.12
        : track === 3
          ? (0.22 + 0.7 * Math.exp(-hit * 3)) *
            (0.85 + 0.15 * Math.cos(beat * 4))
          : Math.max(
              0.02,
              0.4 +
                Math.sin(beat * 2.5 + start) * 0.28 +
                Math.cos(beat * 4.3) * 0.21 +
                Math.sin(beat * 7.1) * 0.15,
            );
    const height = Math.min(
      49,
      52 * envelope * (0.32 + random() * 0.68) * Math.min(1, (count - x) / 15),
    );
    top.push(`${x},${50 - Math.round(height)}`);
    bottom.push(`${x},${50 + Math.round(height * (0.65 + random() * 0.35))}`);
  }
  return `M${top.join(" ")} L${bottom.reverse().join(" ")}Z`;
}

function notes(track: number, bars: number) {
  const phrases = track === 4 ? [0, 7, 4, 2] : [0, 0, 7, 12, 5, 7, 3, 0];
  const stride = track === 4 ? 8 : track === 2 ? 2 : 1;
  const paths = [];
  for (let x = 0; x < bars * 16; x += stride) {
    if (track === 2 && x % 16 === 12) continue;
    const root = phrases[(x / stride) % phrases.length];
    const width = stride * 4 - (track === 2 && x % 8 !== 0 ? 4 : 1);
    for (const offset of track === 4 ? [0, 4, 7] : [0]) {
      paths.push(`M${x * 4} ${88 - (root + offset) * 5}h${width}v7h-${width}Z`);
    }
  }
  return paths.join("");
}

const clips = tracks.map(({ regions, midi }, index) =>
  regions.map(([start, bars, title]) => ({
    start,
    bars,
    title,
    path: midi ? notes(index, bars) : waveform(index, start, bars),
  })),
);

function SongRuler({ zoom }: { zoom: number }) {
  const header = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const element = header.current;
    if (!element) return;
    // Measure the full zoomed lane in CSS pixels, independent of preview scaling.
    setWidth(element.clientWidth);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <View
      ref={header}
      className="daw-ruler"
      depth={-2}
      overflow="hidden"
      gap="none"
      padding="none"
    >
      <svg width="100%" height="100%" aria-hidden="true">
        {sections.map(([start, title], i) => (
          <svg
            key={start}
            x={`${(start / 32) * 100}%`}
            width={`${(((sections[i + 1]?.[0] ?? 32) - start) / 32) * 100}%`}
            height="100%"
          >
            <g fill="currentColor" stroke="currentColor" opacity=".55">
              <line x1="1" y1="2" x2="1" y2="100%" />
              <path d="M1 2l6 3-6 3" />
            </g>
            <text
              x="10"
              y="14"
              fill="currentColor"
              fontSize="var(--dn-size-2xs-font)"
              opacity=".86"
            >
              {title}
            </text>
          </svg>
        ))}
      </svg>
      {width > 0 && (
        <Ruler
          label="Song bars"
          length={width}
          unitsPerPixel={totalBeats / width}
          majorStep={4}
          minorDivisions={4}
          size="2xs"
          emphasis="secondary"
          formatValue={(beat) =>
            beat < totalBeats && (zoom >= 175 || beat % 8 === 0)
              ? String(1 + beat / 4)
              : ""
          }
        />
      )}
    </View>
  );
}

const Lanes = memo(function Lanes({
  zoom,
  mix,
  selected,
}: {
  zoom: number;
  mix: Mix[];
  selected: number;
}) {
  const pattern = useId();
  return (
    <>
      <SongRuler zoom={zoom} />
      {tracks.map(({ name, color, midi }, index) => (
        <svg
          key={name}
          width="100%"
          height="100%"
          role="img"
          aria-label={`${mix[index].name} regions`}
        >
          {index === 0 && (
            <defs>
              <pattern
                id={pattern}
                width={1 / 8}
                height={1}
                patternContentUnits="objectBoundingBox"
              >
                {Array.from({ length: 16 }, (_, n) => (
                  <rect
                    key={n}
                    x={n / 128}
                    width={(0.00095 * 100) / zoom}
                    height={1}
                    opacity={n % 4 ? 0.055 : 0.16}
                    fill="currentColor"
                  />
                ))}
              </pattern>
            </defs>
          )}
          {/* Skip the first grid line where the timeline meets the track list. */}
          <rect
            width="100%"
            height="100%"
            fill={`url(#${pattern})`}
            clipPath={`inset(0 0 0 ${50 / totalBeats}%)`}
          />
          {clips[index].map(({ start, bars, title, path }) => (
            <svg
              key={start}
              x={`${(start / 32) * 100}%`}
              width={`${(bars / 32) * 100}%`}
              y="4%"
              height="92%"
            >
              <rect
                width="100%"
                height="100%"
                rx="3"
                fill={color}
                fillOpacity={index === selected ? 0.58 : 0.38}
                stroke={color}
              />
              <rect width="100%" height="14" fill={color} fillOpacity=".92" />
              <text
                x="5"
                y="11"
                fontSize="var(--dn-size-2xs-font)"
                fontWeight="600"
                fill="var(--dn-color-depth--2)"
              >
                {title}
              </text>
              <svg
                y="16"
                height="calc(100% - 18px)"
                width="100%"
                viewBox={`0 0 ${bars * (midi ? 64 : 72)} 100`}
                preserveAspectRatio="none"
              >
                <path
                  d={path}
                  fill={`color-mix(in srgb, ${color} 75%, var(--dn-color-text))`}
                />
              </svg>
              <rect
                width="100%"
                height="100%"
                rx="3"
                fill="none"
                stroke="var(--dn-color-depth--3)"
                strokeWidth="2"
              />
            </svg>
          ))}
        </svg>
      ))}
    </>
  );
});

export function Arrangement({
  beat,
  scrollTop,
  zoom,
  mix,
  selected,
  seek,
  setScrubbing,
  select,
}: {
  beat: number;
  scrollTop: number;
  zoom: number;
  mix: Mix[];
  selected: number;
  seek: (beat: number) => void;
  setScrubbing: (scrubbing: boolean) => void;
  select: (i: number) => void;
}) {
  const lanes = useRef<HTMLDivElement>(null);
  const lastZoom = useRef(zoom);
  useLayoutEffect(() => {
    // ScrollArea owns the scrollable viewport and does not expose a viewport ref.
    const el = lanes.current?.closest<HTMLElement>(
      ".dn-base-ui-scroll-area-viewport",
    );
    if (!el) return;
    const x = (beat / totalBeats) * el.scrollWidth;
    // Offset the zoom around the cursor, then follow playback at the viewport edge.
    el.scrollLeft += x * (1 - lastZoom.current / zoom);
    lastZoom.current = zoom;
    if (x < el.scrollLeft || x > el.scrollLeft + el.clientWidth)
      el.scrollLeft = x - el.clientWidth * 0.2;
  }, [beat, zoom]);
  function scrub(event: PointerEvent<HTMLInputElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    seek(
      Math.max(
        0,
        Math.min(
          totalBeats,
          ((event.clientX - box.left) / box.width) * totalBeats,
        ),
      ),
    );
  }
  return (
    <View depth={-3} overflow="hidden" gap="none" padding="none">
      <ScrollArea className="daw-scroll" orientation="horizontal">
        <View
          ref={lanes}
          className="daw-rows daw-lanes"
          layout="grid"
          height="full"
          flex="fixed"
          padding="none"
          gap="none"
          // eslint-disable-next-line examples/no-raw-styles -- Zoom extends only the arrangement while keeping its neighboring controls fixed.
          style={{ width: `${zoom}%` }}
        >
          <Lanes mix={mix} zoom={zoom} selected={selected} />
          <svg
            className="daw-overlay"
            width="100%"
            height="100%"
            aria-hidden="true"
          >
            <Scrubber fraction={beat / totalBeats} scrollTop={scrollTop} />
          </svg>
          <input
            className="daw-overlay daw-seek"
            aria-label="Playhead"
            type="range"
            min={0}
            max={totalBeats}
            step="0.25"
            value={beat}
            onChange={(event) => seek(event.target.valueAsNumber)}
            onKeyDown={(event) => {
              if (
                /^(Arrow(Up|Down|Left|Right)|Home|End|PageUp|PageDown)$/.test(
                  event.key,
                )
              )
                setScrubbing(true);
            }}
            onKeyUp={() => setScrubbing(false)}
            onBlur={() => setScrubbing(false)}
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              event.preventDefault();
              const target = event.currentTarget;
              target.focus({ preventScroll: true });
              target.setPointerCapture(event.pointerId);
              setScrubbing(true);
              const rows = target.parentElement?.children;
              const ruler = rows?.[0]?.getBoundingClientRect();
              if (ruler && event.clientY >= ruler.bottom)
                for (let i = 0; i < tracks.length; i++) {
                  const bounds = rows?.[i + 1]?.getBoundingClientRect();
                  if (
                    bounds &&
                    event.clientY >= bounds.top &&
                    event.clientY < bounds.bottom
                  )
                    select(i);
                }
              scrub(event);
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                scrub(event);
            }}
            onPointerUp={() => setScrubbing(false)}
            onPointerCancel={() => setScrubbing(false)}
            onLostPointerCapture={() => setScrubbing(false)}
          />
        </View>
      </ScrollArea>
    </View>
  );
}
