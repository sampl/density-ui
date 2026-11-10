import { Button, Input, Stat, Toolbar, View, Text } from "density-ui/react";
import {
  Circle,
  Music2,
  Play,
  Repeat,
  Rewind,
  type LucideIcon,
} from "lucide-react";
import { useId } from "react";
import { ExampleResizeRail } from "./ExampleResizeRail";
import { useExamplePaneSizes } from "./useExamplePaneSizes";
import "./example-app-root.css";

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
      className="example-app-root"
      layout="grid"
      depth={0}
      border="border"
      gap="3xl"
      padding={false}
      style={styles.shell}
      aria-label="Audio workstation DAW example"
    >
      <View border="none" depth={0}>
        <View
          aria-label="DAW toolbar"
          size="lg"
          orientation="horizontal"
          align="center"
          justify="between"
          border="none"
          gap="xl"
        >
          <View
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
          <View className="example-bar-group" padding={false}>
            <Input
              aria-label="Tempo"
              defaultValue="124 bpm"
              placeholder="124 bpm"
            />
          </View>
        </View>
      </View>
      <View
        layout="grid"
        gap="none"
        padding={false}
        style={{
          ...styles.grid,
          gridTemplateColumns: `${boundedTracks} 1px minmax(16rem, 1fr) 1px ${boundedMixer}`,
        }}
      >
        <View
          id={trackListId}
          layout="grid"
          gap="xl"
          padding={false}
          style={styles.trackList}
        >
          {tracks.map((track) => (
            <View
              key={track.name}
              layout="grid"
              align="center"
              gap="xl"
              padding={false}
              style={styles.trackRow}
              depth={1}
            >
              <View
                layout="grid"
                gap="2xs"
                padding={false}
                style={styles.trackIdentity}
              >
                <strong>{track.name}</strong>
                <span>{track.armed ? "Armed" : "Ready"}</span>
              </View>
              <View gap="2xs" padding={false} orientation="horizontal">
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
        <View layout="grid" gap="xl" padding={false} style={styles.timeline}>
          {tracks.map((track, index) => (
            <View
              key={track.name}
              padding={false}
              gap="none"
              style={styles.clipLane}
              depth={-1}
            >
              <Text
                size="xs"
                style={{ ...styles.clip, width: `${58 + index * 8}%` }}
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
          padding={false}
          style={styles.mixer}
        >
          {tracks.map((track) => (
            <View
              key={track.name}
              layout="grid"
              gap="md"
              padding={false}
              style={styles.channel}
              depth={0}
            >
              <Text size="xs">{track.name}</Text>
              <View
                orientation="horizontal"
                align="end"
                padding={false}
                gap="none"
                style={styles.meter}
                depth={-1}
              >
                <span
                  style={{ ...styles.meterFill, height: `${track.level}%` }}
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
        border="border"
        depth={0}
        padding={true}
        gap="xl"
        style={styles.effectsPanel}
        aria-label="Effects chain"
      >
        <View
          layout="grid"
          gap="xs"
          padding={false}
          style={styles.effectsHeader}
        >
          <Text as="strong" size="xs">
            Vocal bus effects
          </Text>
          <Text emphasis="secondary" size="xs">
            Chain active
          </Text>
        </View>
        <View
          layout="grid"
          gap="xs"
          padding={false}
          style={styles.effectsStack}
        >
          {effects.map((effect) => (
            <View
              key={effect.name}
              border="border"
              depth={1}
              padding={true}
              size="2xs"
              style={styles.effectCard}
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
      <View depth={0} padding={false} border="border" emphasis="ghost-tertiary">
        <Toolbar
          aria-label="DAW status"
          size="sm"
          padding={true}
          childrenStart={
            <View
              size="xs"
              orientation="horizontal"
              align="center"
              gap="xl"
              padding={false}
              style={styles.statusBarCluster}
            >
              <Stat size="sm" label="Rate" value="44.1" unit="kHz" />
              <Text size="xs" aria-hidden="true">
                ·
              </Text>
              <Stat size="sm" label="Depth" value="24" unit="bit" />
            </View>
          }
          childrenEnd={<Stat size="sm" label="Autosaved" value="10:42" />}
          childrenMiddle={<Stat size="sm" label="CPU" value="18" unit="%" />}
        />
      </View>
    </View>
  );
}

const styles = {
  shell: {
    gridTemplateRows: "auto minmax(0, 1fr) auto auto",
    overflow: "auto",
  },
  grid: {
    columnGap: "0.28125rem",
    minHeight: 0,
    overflow: "auto",
  },
  trackList: {
    alignContent: "stretch",
    minHeight: 0,
  },
  trackRow: {
    gridTemplateColumns: "minmax(0, 1fr) auto",
    minHeight: "2.25rem",
    padding: "0.5rem",
    border: "1px solid var(--dn-color-border)",
  },
  trackIdentity: {
    minWidth: 0,
  },
  timeline: {
    minWidth: "16rem",
    minHeight: 0,
  },
  clipLane: {
    display: "block",
    minHeight: "2.25rem",
    padding: "0.3125rem",
    border: "1px solid var(--dn-color-border)",
  },
  clip: {
    display: "block",
    padding: "0.3125rem 0.5rem",
    background: "color-mix(in srgb, var(--dn-color-accent) 34%, #1f7a6d)",
  },
  mixer: {
    gridTemplateColumns: "repeat(4, minmax(2.25rem, 1fr))",
    minWidth: "10rem",
    minHeight: 0,
  },
  channel: {
    justifyItems: "center",
    padding: "0.5rem 0.25rem",
    border: "1px solid var(--dn-color-border)",
  },
  meter: {
    width: "0.75rem",
    height: "4.5rem",
  },
  meterFill: {
    display: "block",
    width: "100%",
    background: "color-mix(in srgb, var(--dn-color-accent) 28%, #2f7d32)",
  },
  effectsPanel: {
    display: "grid",
    gridTemplateColumns: "9rem minmax(0, 1fr)",
    minHeight: 0,
  },
  effectsHeader: {
    alignContent: "start",
  },
  effectsStack: {
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    minWidth: 0,
  },
  effectCard: {
    minWidth: 0,
  },
  statusBarCluster: {
    width: "auto",
    minWidth: 0,
  },
} as const;
