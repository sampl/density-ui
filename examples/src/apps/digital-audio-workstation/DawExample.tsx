import {
  Button,
  ButtonGroup,
  Input,
  ScrollArea,
  Slider,
  Text,
  View,
  Window,
  Zoom,
} from "density-ui/react";
import {
  Check,
  Circle,
  Ellipsis,
  Headphones,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Square,
  VolumeOff,
} from "lucide-react";
import { memo, useCallback, useEffect, useId, useRef, useState } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import { Arrangement } from "./Arrangement";
import { Dial } from "./Dial";
import { Effects } from "./Effects";
import { StereoMeter } from "./StereoMeter";
import { initialMix, levels, totalBeats, tracks, type Mix } from "./session";
import "../example-app-root.css";
import "./daw.css";

const maxEffectsHeight = 400;

function position(beat: number) {
  return [
    Math.floor(beat / 4) + 1,
    Math.floor(beat % 4) + 1,
    Math.floor((beat % 1) * 4) + 1,
  ]
    .map((n) => String(n).padStart(2, "0"))
    .join(" . ");
}

function parsePosition(value: string) {
  const parts = value.trim().split(/\s*\.\s*/);
  if (parts.length !== 3 || parts.some((part) => !/^\d{1,2}$/.test(part)))
    return;
  const [bar, beat, subdivision] = parts.map(Number);
  if (bar < 1 || beat < 1 || beat > 4 || subdivision < 1 || subdivision > 4)
    return;
  const next = (bar - 1) * 4 + beat - 1 + (subdivision - 1) / 4;
  return next <= totalBeats ? next : undefined;
}

function SongPosition({
  beat,
  seek,
}: {
  beat: number;
  seek: (beat: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const edited = useRef(false);
  return (
    <Input
      className="daw-position"
      size="sm"
      aria-label="Song position"
      title="Bar . Beat . Sixteenth"
      value={draft ?? position(beat)}
      onFocus={(event) => setDraft(event.currentTarget.value)}
      onChange={(event) => {
        edited.current = true;
        setDraft(event.target.value);
      }}
      onBlur={(event) => {
        const next = parsePosition(event.currentTarget.value);
        if (edited.current && next !== undefined) seek(next);
        edited.current = false;
        setDraft(null);
      }}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === "Escape") edited.current = false;
        if (event.key === "Escape" || event.key === "Enter")
          event.currentTarget.blur();
      }}
    />
  );
}

function useTransport() {
  const [beat, setBeat] = useState(40);
  const [tempo, setTempo] = useState("124");
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const cursor = useRef(beat);
  const bpm = Math.min(300, Math.max(30, Number(tempo) || 124));
  function seek(next: number) {
    cursor.current = next;
    setBeat(next);
  }
  useEffect(() => {
    if (!playing) return;
    let last: number | undefined;
    let frame: number;
    function tick(now: number) {
      const next = cursor.current + ((now - (last ?? now)) * bpm) / 60000;
      last = now;
      if (next >= totalBeats && !loop) {
        seek(totalBeats);
        setPlaying(false);
        return;
      }
      seek(next % totalBeats);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, bpm, loop]);
  function toggle() {
    if (!playing && beat >= totalBeats) seek(0);
    setPlaying(!playing);
  }
  function stop() {
    setPlaying(false);
    seek(0);
  }
  return {
    beat,
    seek,
    playing,
    toggle,
    stop,
    loop,
    setLoop,
    tempo,
    setTempo,
    bpm,
  };
}

type Update = (i: number, changes: Partial<Mix>) => void;

function TrackName({
  name,
  rename,
}: {
  name: string;
  rename: (name: string) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const cancelled = useRef(false);
  return (
    <Input
      aria-label={`Rename ${name}`}
      size="sm"
      appearance="ghost"
      emphasis="primary"
      value={draft ?? name}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={(event) => {
        const next = event.currentTarget.value.trim();
        if (!cancelled.current && next && next !== name) rename(next);
        cancelled.current = false;
        setDraft(null);
      }}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === "Escape" || event.key === "Enter") {
          cancelled.current = event.key === "Escape";
          event.currentTarget.blur();
        }
      }}
    />
  );
}

const TrackList = memo(function TrackList({
  id,
  selected,
  select,
  mix,
  update,
}: {
  id: string;
  selected: number;
  select: (i: number) => void;
  mix: Mix[];
  update: Update;
}) {
  return (
    <View
      layout="grid"
      className="daw-rows"
      id={id}
      gap="none"
      padding="none"
      aria-label="Track list"
    >
      <View
        depth={0}
        className="daw-side-header"
        aria-hidden="true"
        border="block-end"
      />
      {mix.map(({ name }, i) => {
        const { icon: Icon, color } = tracks[i];
        return (
          <View
            key={tracks[i].name}
            orientation="horizontal"
            align="center"
            padding="none"
            gap="none"
            depth={selected === i ? 2 : 0}
            border="block-end"
          >
            <View
              orientation="horizontal"
              flex="fill"
              align="center"
              gap="2xs"
              padding="sm"
            >
              <Button
                type="button"
                square
                size="sm"
                aria-label={`Select ${name}`}
                selected={i === selected}
                aria-pressed={i === selected}
                onClick={() => select(i)}
              >
                <Icon size={17} color={color} />
              </Button>
              <View flex="fill" padding="none">
                <TrackName
                  name={name}
                  rename={(next) => update(i, { name: next })}
                />
              </View>
            </View>
            <View orientation="horizontal" width="auto" gap="2xs" padding="sm">
              {(["mute", "solo", "arm"] as const).map((key) => {
                const label = `${key[0].toUpperCase() + key.slice(1)} ${name}`;
                const active = mix[i][key];
                const activeColor =
                  key === "mute" ? "yellow" : key === "solo" ? "blue" : "red";
                return (
                  <Button
                    key={key}
                    type="button"
                    square
                    size="2xs"
                    aria-label={label}
                    title={label}
                    appearance="filled"
                    emphasis={active ? "secondary" : "tertiary"}
                    color={active ? activeColor : undefined}
                    selected={active}
                    aria-pressed={active}
                    onClick={() => update(i, { [key]: !active })}
                  >
                    {key === "arm" ? (
                      <Circle
                        aria-hidden="true"
                        size={10}
                        fill="currentColor"
                      />
                    ) : key === "mute" ? (
                      <VolumeOff aria-hidden="true" size={13} />
                    ) : (
                      <Headphones aria-hidden="true" size={13} />
                    )}
                  </Button>
                );
              })}
            </View>
          </View>
        );
      })}
    </View>
  );
});

function Pan({
  name,
  value,
  onChange,
}: {
  name: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const drag = useRef<{
    pointer: number;
    x: number;
    y: number;
    start: number;
  } | null>(null);
  return (
    <View width="auto" align="center" gap="none" className="daw-pan">
      <Dial color="var(--dn-color-blue)" position={(value + 50) / 100} />
      <View
        orientation="horizontal"
        size="2xs"
        justify="between"
        emphasis="tertiary"
        aria-hidden="true"
      >
        <Text>L</Text>
        <Text>R</Text>
      </View>
      <input
        type="range"
        className="daw-overlay daw-pan-input"
        aria-label={`${name} pan`}
        aria-valuetext={
          value === 0
            ? "Center"
            : `${Math.abs(value)} ${value > 0 ? "right" : "left"}`
        }
        min={-50}
        max={50}
        value={value}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        onPointerDown={(event) => {
          if (event.button !== 0 || drag.current) return;
          // A dial drag starts at the current pan, regardless of where the pointer lands.
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = {
            pointer: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            start: value,
          };
        }}
        onPointerMove={(event) => {
          const origin = drag.current;
          if (!origin || event.pointerId !== origin.pointer) return;
          const delta = event.clientX - origin.x + origin.y - event.clientY;
          onChange(
            Math.max(-50, Math.min(50, origin.start + Math.round(delta))),
          );
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      />
    </View>
  );
}

const Faders = memo(function Faders({
  i,
  channel,
  update,
}: {
  i: number;
  channel: Mix;
  update: Update;
}) {
  const { name } = channel;
  const volumeId = useId();
  return (
    <View
      flex="fill"
      layout="grid"
      columns={["max-content", "fill"]}
      align="center"
      gap="xl"
      padding="none"
    >
      <Pan
        name={name}
        value={channel.pan}
        onChange={(pan) => update(i, { pan })}
      />
      <View padding="none" gap="none">
        <span hidden id={volumeId}>
          {name} volume
        </span>
        <Slider
          size="xs"
          emphasis="secondary"
          radius="xs"
          aria-labelledby={volumeId}
          min={0}
          max={100}
          value={channel.volume}
          onValueChange={(value) => {
            if (typeof value === "number") update(i, { volume: value });
          }}
        />
      </View>
    </View>
  );
});

function Mixer({
  id,
  zoom,
  setZoom,
  trackLevels,
  selected,
  mix,
  update,
}: {
  id: string;
  zoom: number;
  setZoom: (value: number) => void;
  trackLevels: number[][];
  selected: number;
  mix: Mix[];
  update: Update;
}) {
  return (
    <View
      id={id}
      aria-label="Mixer"
      className="daw-rows"
      layout="grid"
      gap="none"
      padding="none"
    >
      <View
        depth={0}
        className="daw-side-header"
        orientation="horizontal"
        align="center"
        justify="between"
        padding="sm"
        gap="none"
        border="block-end"
        emphasis="tertiary"
      >
        <Zoom
          aria-label="Timeline zoom controls"
          orientation="horizontal"
          slider
          size="2xs"
          appearance="ghost"
          emphasis="tertiary"
          zoomOutDisabled={zoom === 100}
          zoomInDisabled={zoom === 400}
          onZoomOut={() => setZoom(Math.max(100, zoom - 25))}
          onZoomIn={() => setZoom(Math.min(400, zoom + 25))}
          sliderProps={{
            "aria-label": "Timeline zoom",
            size: "2xs",
            emphasis: "tertiary",
            min: 100,
            max: 400,
            step: 25,
            value: zoom,
            onValueChange: (value) => {
              if (typeof value === "number") setZoom(value);
            },
          }}
        />
        <Button
          square
          disabled
          size="2xs"
          appearance="ghost"
          emphasis="tertiary"
          aria-label="Mixer options"
        >
          <Ellipsis size={14} aria-hidden="true" />
        </Button>
      </View>
      {mix.map((channel, i) => (
        <View
          key={tracks[i].name}
          orientation="horizontal"
          align="center"
          padding="sm"
          gap="md"
          border="block-end"
          depth={selected === i ? 2 : 0}
        >
          <Faders channel={channel} i={i} update={update} />
          <StereoMeter
            levels={trackLevels[i]}
            label={`${channel.name} levels`}
          />
        </View>
      ))}
    </View>
  );
}

export default function DawExample() {
  const [mix, setMix] = useState(initialMix);
  const [selected, select] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(100);
  const [scrubbing, setScrubbing] = useState(false);
  const {
    beat,
    seek,
    playing,
    toggle,
    stop,
    loop,
    setLoop,
    tempo,
    setTempo,
    bpm,
  } = useTransport();
  const [paneSizes, setPaneSize] = useExamplePaneSizes(
    "digital-audio-workstation",
  );
  const trackListId = useId(),
    mixerId = useId(),
    effectsId = useId();
  const left = `clamp(12rem, ${paneSizes.tracks ? paneSizes.tracks + "px" : "12rem"}, calc(100% - 26rem - 2px))`;
  const right = `clamp(10rem, ${paneSizes.mixer ? paneSizes.mixer + "px" : "12rem"}, calc(100% - 16rem - 2px - ${left}))`;
  const update = useCallback<Update>(
    (index, changes) =>
      setMix((current) =>
        current.map((channel, i) =>
          i === index ? { ...channel, ...changes } : channel,
        ),
      ),
    [],
  );
  const solo = mix.some((channel) => channel.solo);
  const trackLevels = mix.map((channel, i) =>
    levels(
      i,
      beat,
      channel,
      !playing || scrubbing || channel.mute || (solo && !channel.solo),
    ),
  );
  const actions = [
    { label: "Go to start", icon: SkipBack, run: () => seek(0) },
    { label: "Stop", icon: Square, run: stop, large: true },
    {
      label: playing ? "Pause" : "Play",
      icon: playing ? Pause : Play,
      run: toggle,
      large: true,
    },
    { label: "Go to end", icon: SkipForward, run: () => seek(totalBeats) },
  ];
  return (
    <Window
      aria-label="Audio workstation DAW example"
      className="example-app-root"
      osControls="mac"
      trafficLightsColor="gray"
      padding="none"
      header={
        <View
          layout="grid"
          align="center"
          className="daw-toolbar"
          padding="lg"
          overflowX="auto"
        >
          <View orientation="horizontal" width="auto" align="center" gap="sm">
            <SongPosition beat={beat} seek={seek} />
            <View width="auto" depth={-2} padding="sm" border="border">
              <Text fontFamily="mono" size="sm" emphasis="secondary">
                4/4
              </Text>
            </View>
            <Input
              className="daw-tempo"
              type="number"
              size="sm"
              aria-label="Tempo"
              title="Tempo in beats per minute"
              value={tempo}
              min={30}
              max={300}
              onChange={(event) => setTempo(event.target.value)}
              onBlur={() => setTempo(String(bpm))}
            />
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            gap="sm"
            role="group"
            aria-label="Transport controls"
          >
            <ButtonGroup aria-label="Playback">
              {actions.map(({ label, icon: Icon, run, large }) => (
                <Button
                  key={label}
                  type="button"
                  aria-label={label}
                  title={label}
                  appearance="filled"
                  square
                  size={large ? "lg" : "md"}
                  onClick={run}
                >
                  <Icon size={large ? 20 : 16} fill="currentColor" />
                </Button>
              ))}
            </ButtonGroup>
            <Button
              type="button"
              aria-label="Loop"
              title="Loop"
              appearance="filled"
              square
              size="md"
              onClick={() => setLoop(!loop)}
              selected={loop}
              aria-pressed={loop}
            >
              <Repeat size={16} />
            </Button>
          </View>
        </View>
      }
    >
      <View
        flex="fill"
        border="block-start"
        gap="none"
        padding="none"
        overflow="auto"
      >
        <View className="daw-arrangement" flex="fill" padding="none" gap="none">
          <ScrollArea
            className="daw-scroll"
            orientation="both"
            onScrollCapture={({ target }) => {
              // Only the outer viewport moves the track headers. Ignore horizontal lane scrolls.
              if (
                target instanceof HTMLElement &&
                target.contains(grid.current)
              )
                setScrollTop(target.scrollTop);
            }}
          >
            <View
              ref={grid}
              layout="grid"
              rows={["fill"]}
              className="daw-grid"
              padding="none"
              gap="none"
              height="full"
              // eslint-disable-next-line examples/no-raw-styles -- Size both audio panes and pin the ruler and zoom scrollbar to the visible rows.
              style={
                {
                  gridTemplateColumns: `${left} 1px minmax(16rem, 1fr) 1px ${right}`,
                  "--daw-scroll": `${scrollTop}px`,
                } as React.CSSProperties
              }
            >
              <TrackList
                id={trackListId}
                selected={selected}
                select={select}
                mix={mix}
                update={update}
              />
              <ExampleResizeRail
                className="example-resize-rail daw-track-rail"
                label="Resize track list"
                controls={trackListId}
                orientation="vertical"
                controlledSide="before"
                minRem={12}
                otherMinRem={16}
                onResize={(size) => setPaneSize("tracks", size)}
              />
              <Arrangement
                mix={mix}
                scrollTop={scrollTop}
                beat={beat}
                zoom={zoom}
                selected={selected}
                seek={seek}
                setScrubbing={setScrubbing}
                select={select}
              />
              <ExampleResizeRail
                label="Resize mixer"
                controls={mixerId}
                orientation="vertical"
                controlledSide="after"
                minRem={10}
                otherMinRem={16}
                onResize={(size) => setPaneSize("mixer", size)}
              />
              <Mixer
                id={mixerId}
                zoom={zoom}
                setZoom={setZoom}
                trackLevels={trackLevels}
                selected={selected}
                mix={mix}
                update={update}
              />
            </View>
          </ScrollArea>
        </View>
        <ExampleResizeRail
          label="Resize effects"
          controls={effectsId}
          orientation="horizontal"
          controlledSide="after"
          minRem={8}
          maxPx={maxEffectsHeight}
          otherMinRem={12}
          onResize={(size) => setPaneSize("effects", size)}
        />
        <Effects
          id={effectsId}
          height={Math.min(paneSizes.effects ?? 168, maxEffectsHeight)}
          track={tracks[selected].name}
          levels={trackLevels[selected]}
        />
        <View
          flex="fixed"
          emphasis="tertiary"
          border="block-start"
          depth={-2}
          padding="sm"
        >
          <View
            aria-label="DAW status"
            orientation="horizontal"
            align="center"
            justify="between"
            gap="none"
          >
            <View orientation="horizontal" width="auto" align="center" gap="sm">
              <Check size={13} />
              <Text size="xs">File saved</Text>
            </View>
            <View orientation="horizontal" width="auto" gap="3xl">
              <Text size="xs" fontFamily="mono">
                32 bars
              </Text>
              <Text size="xs" fontFamily="mono">
                44.1 kHz
              </Text>
              <Text size="xs" fontFamily="mono">
                24 bit
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Window>
  );
}
