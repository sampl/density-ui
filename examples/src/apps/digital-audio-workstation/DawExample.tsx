import { Button, Input, Stat, View, Text } from "density-ui/react";
import {
  Circle,
  Music2,
  Play,
  Repeat,
  Rewind,
  type LucideIcon,
} from "lucide-react";
import { useId, useState } from "react";
import { ExampleResizeRail } from "../ExampleResizeRail";
import { useExamplePaneSizes } from "../useExamplePaneSizes";
import "../example-app-root.css";
import "./daw.css";

const tracks = [
  {
    name: "Drums",
    level: "82",
    pan: "C",
    armed: true,
    solo: false,
    muted: false,
  },
  {
    name: "Bass",
    level: "68",
    pan: "L12",
    armed: false,
    solo: true,
    muted: false,
  },
  {
    name: "Keys",
    level: "54",
    pan: "R8",
    armed: false,
    solo: false,
    muted: true,
  },
  {
    name: "Vocal",
    level: "74",
    pan: "C",
    armed: true,
    solo: false,
    muted: false,
  },
];

const toolbarActions: Array<{
  label: string;
  icon: LucideIcon;
  fill?: "currentColor";
}> = [
  { label: "Rewind", icon: Rewind },
  { label: "Play", icon: Play, fill: "currentColor" },
  { label: "Record", icon: Circle, fill: "currentColor" },
  { label: "Loop", icon: Repeat },
  { label: "Metronome", icon: Music2 },
];

const effects = [
  { name: "EQ eight", config: "Low cut 72 Hz · +2.5 dB at 4.1 kHz" },
  { name: "Compressor", config: "Ratio 3:1 · attack 12 ms · release 84 ms" },
  { name: "Tape delay", config: "1/8 dotted · feedback 28% · mix 16%" },
  { name: "Plate reverb", config: "Decay 1.8 s · pre-delay 24 ms · mix 11%" },
];

export default function DawExample() {
  const [tempo, setTempo] = useState("124 bpm");
  const trackListId = useId();
  const mixerId = useId();
  const [paneSizes, setPaneSize] = useExamplePaneSizes(
    "digital-audio-workstation",
  );
  const trackWidth =
    paneSizes.tracks === undefined ? "12rem" : `${paneSizes.tracks}px`;
  const mixerWidth =
    paneSizes.mixer === undefined ? "11rem" : `${paneSizes.mixer}px`;
  const boundedTracks = `clamp(9rem, ${trackWidth}, calc(100% - 26rem - 1.125rem - 2px))`;
  const boundedMixer = `clamp(10rem, ${mixerWidth}, calc(100% - 16rem - 1.125rem - 2px - ${boundedTracks}))`;
  return (
    <View
      rows={["auto", "fill", "auto", "auto"]}
      overflow="auto"
      className="example-app-root"
      layout="grid"
      depth={0}
      border="border"
      gap="3xl"
      padding="none"

      aria-label="Audio workstation DAW example"
    >
      <View padding="md" border="none" depth={0}>
        <View
          padding="md"
          aria-label="DAW toolbar"
          size="lg"
          orientation="horizontal"
          align="center"
          justify="between"
          border="none"
          gap="xl"
        >
          <View
            padding="md"
            className="example-bar-group"
            aria-label="Transport controls"
            border="none"
            depth={0}
            orientation="horizontal"
          >
            {toolbarActions.map((action) => {
              const ActionIcon = action.icon;

              return (
                <Button
                  key={action.label}
                  type="button"
                  aria-label={action.label}
                  size="lg"
                >
                  <ActionIcon
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.75}
                    fill={action.fill ?? "none"}
                  />
                </Button>
              );
            })}
          </View>
          <View className="example-bar-group" padding="none">
            <Input
              aria-label="Tempo"
              value={tempo}
              onChange={(event) => setTempo(event.target.value)}
              placeholder="124 bpm"
            />
          </View>
        </View>
      </View>
      <View
        layout="grid"
        gap="none"
        padding="none"
        overflow="auto"
        className="daw-grid"
        // eslint-disable-next-line examples/no-raw-styles -- Size both resizable audio panes without shrinking the timeline below its minimum.
        style={{
          gridTemplateColumns: `${boundedTracks} 1px minmax(16rem, 1fr) 1px ${boundedMixer}`,
        }}
      >
        <View
          id={trackListId}
          layout="grid"
          gap="xl"
          padding="none"
          className="daw-track-list"
        >
          {tracks.map((track) => (
            <View
              key={track.name}
              layout="grid"
              align="center"
              gap="xl"
              padding="sm"
              columns={["fill", "auto"]}
              className="daw-track-row"
              depth={1}
            >
              <View layout="grid" gap="2xs" padding="none">
                <strong>{track.name}</strong>
                <span>{track.armed ? "Armed" : "Ready"}</span>
              </View>
              <View gap="2xs" padding="none" orientation="horizontal">
                <Button
                  type="button"
                  size="2xs"
                  square
                  selected={track.solo}
                  aria-pressed={track.solo}
                >
                  S
                </Button>
                <Button
                  type="button"
                  size="2xs"
                  square
                  selected={track.muted}
                  aria-pressed={track.muted}
                >
                  M
                </Button>
              </View>
            </View>
          ))}
        </View>
        <ExampleResizeRail
          label="Resize track list"
          controls={trackListId}
          orientation="vertical"
          controlledSide="before"
          minRem={9}
          otherMinRem={16}
          onResize={(size) => setPaneSize("tracks", size)}
        />
        <View layout="grid" gap="xl" padding="none" className="daw-timeline">
          {tracks.map((track, index) => (
            <View
              key={track.name}
              padding="none"
              gap="none"
              className="daw-clip-lane"
              depth={-1}
            >
              <Text
                size="xs"
                className="daw-clip"
                // eslint-disable-next-line examples/no-raw-styles -- Each sample clip width reflects its position in the track data.
                style={{ width: `${58 + index * 8}%` }}
              >
                {track.name} region
              </Text>
            </View>
          ))}
        </View>
        <ExampleResizeRail
          label="Resize mixer"
          controls={mixerId}
          orientation="vertical"
          controlledSide="after"
          minRem={10}
          otherMinRem={16}
          onResize={(size) => setPaneSize("mixer", size)}
        />
        <View
          id={mixerId}
          layout="grid"
          gap="xl"
          padding="none"
          className="daw-mixer"
        >
          {tracks.map((track) => (
            <View
              key={track.name}
              layout="grid"
              gap="md"
              padding="none"
              className="daw-channel"
              depth={0}
            >
              <Text size="xs">{track.name}</Text>
              <View
                orientation="horizontal"
                align="end"
                padding="none"
                gap="none"
                className="daw-meter"
                depth={-1}
                width="auto"
              >
                <span
                  className="daw-meter-fill"
                  // eslint-disable-next-line examples/no-raw-styles -- The custom mixer meter uses the sample level as its fill height.
                  style={{ height: `${track.level}%` }}
                />
              </View>
              <Text as="small" size="xs">
                {track.pan}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <View
        layout="grid"
        border="border"
        depth={0}
        padding="md"
        gap="xl"
        className="daw-effects-panel"
        aria-label="Effects chain"
      >
        <View
          layout="grid"
          gap="xs"
          padding="none"
          className="daw-effects-header"
        >
          <Text as="strong" size="xs">
            Vocal bus effects
          </Text>
          <Text emphasis="secondary" size="xs">
            Chain active
          </Text>
        </View>
        <View layout="grid" columns={4} gap="xs" padding="none">
          {effects.map((effect) => (
            <View
              key={effect.name}
              border="border"
              depth={1}
              padding="md"
              size="2xs"
            >
              <Text as="strong" size="2xs">
                {effect.name}
              </Text>
              <Text emphasis="secondary" size="2xs">
                {effect.config}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <View depth={0} padding="none" border="border" emphasis="tertiary">
        <View
          padding="md"
          aria-label="DAW status"
          className="example-centered-bar"
          size="sm"
          border="none"
          layout="grid"
          orientation="horizontal"
          align="center"
          gap="none"
        >
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
          >
            <View
              size="xs"
              orientation="horizontal"
              align="center"
              gap="xl"
              padding="none"
              width="auto"
              className="daw-status-bar-cluster"
            >
              <Stat size="sm" label="Rate" value="44.1" unit="kHz" />
              <Text size="xs" aria-hidden="true">
                ·
              </Text>
              <Stat size="sm" label="Depth" value="24" unit="bit" />
            </View>
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
          >
            <Stat size="sm" label="CPU" value="18" unit="%" />
          </View>
          <View
            orientation="horizontal"
            align="center"
            width="auto"
            padding="none"
            gap="none"
          >
            <Stat size="sm" label="Autosaved" value="10:42" />
          </View>
        </View>
      </View>
    </View>
  );
}
