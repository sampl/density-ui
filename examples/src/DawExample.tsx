import {
  Button,
  Input,
  Panel,
  Stat,
  Toolbar,
  View,
  Label,
} from "density-ui/react";
import {
  Circle,
  Music2,
  Play,
  Repeat,
  Rewind,
  type LucideIcon,
} from "lucide-react";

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
  return (
    <Panel
      border="border"
      gap="none"
      padding={false}
      style={styles.shell}
      aria-label="Audio workstation DAW example"
    >
      <Panel>
        <Toolbar
          aria-label="DAW toolbar"
          size="lg"
          childrenStart={
            <Panel aria-label="Transport controls" orientation="horizontal">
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
            </Panel>
          }
          childrenEnd={
            <Input
              aria-label="Tempo"
              defaultValue="124 bpm"
              placeholder="124 bpm"
            />
          }
        />
      </Panel>
      <View layout="grid" padding={false} style={styles.grid}>
        <View layout="grid" gap="xl" padding={false} style={styles.trackList}>
          {tracks.map((track) => (
            <View
              key={track.name}
              layout="grid"
              align="center"
              gap="xl"
              padding={false}
              style={styles.trackRow}
              depth="2"
            >
              <View layout="grid" padding={false} style={styles.trackIdentity}>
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
        <View layout="grid" gap="xl" padding={false} style={styles.timeline}>
          {tracks.map((track, index) => (
            <View
              key={track.name}
              padding={false}
              gap="none"
              style={styles.clipLane}
              depth="2"
            >
              <Label
                size="xs"
                style={{ ...styles.clip, width: `${58 + index * 8}%` }}
              >
                {track.name} region
              </Label>
            </View>
          ))}
        </View>
        <View layout="grid" gap="xl" padding={false} style={styles.mixer}>
          {tracks.map((track) => (
            <View
              key={track.name}
              layout="grid"
              gap="md"
              padding={false}
              style={styles.channel}
              depth="2"
            >
              <Label size="xs">{track.name}</Label>
              <View
                orientation="horizontal"
                align="end"
                padding={false}
                gap="none"
                style={styles.meter}
                depth="4"
              >
                <span
                  style={{ ...styles.meterFill, height: `${track.level}%` }}
                />
              </View>
              <Label as="small" size="xs">
                {track.pan}
              </Label>
            </View>
          ))}
        </View>
      </View>
      <Panel
        border="border"
        depth="2"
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
          <Label as="strong" size="xs">
            Vocal bus effects
          </Label>
          <Label emphasis="secondary" size="xs">
            Chain active
          </Label>
        </View>
        <View
          layout="grid"
          gap="xs"
          padding={false}
          style={styles.effectsStack}
        >
          {effects.map((effect) => (
            <Panel
              key={effect.name}
              border="border"
              depth="3"
              padding={true}
              size="2xs"
              style={styles.effectCard}
            >
              <Label as="strong" size="2xs">
                {effect.name}
              </Label>
              <Label emphasis="secondary" size="2xs">
                {effect.config}
              </Label>
            </Panel>
          ))}
        </View>
      </Panel>
      <Panel padding={false} border="border" emphasis="ghost-tertiary">
        <Toolbar
          aria-label="DAW status"
          size="sm"
          padding={true}
          childrenStart={
            <Label size="xs" style={styles.statusBarCluster}>
              <Stat size="sm" label="Rate" value="44.1" unit="kHz" />
              <Label size="xs" aria-hidden="true">
                ·
              </Label>
              <Stat size="sm" label="Depth" value="24" unit="bit" />
            </Label>
          }
          childrenEnd={<Stat size="sm" label="Autosaved" value="10:42" />}
          childrenMiddle={<Stat size="sm" label="CPU" value="18" unit="%" />}
        />
      </Panel>
    </Panel>
  );
}

const styles = {
  shell: {
    display: "grid",
    gridTemplateRows: "auto minmax(0, 1fr) auto auto",
    gap: "0.75rem",
    aspectRatio: "16 / 9",
    boxSizing: "border-box",
    width: "100%",
    padding: "1rem 1rem 0",
    color: "var(--dn-color-text)",
  },
  grid: {
    gridTemplateColumns: "12rem minmax(16rem, 1fr) 11rem",
    gap: "0.75rem",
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
    gap: "0.125rem",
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
    color: "var(--dn-color-text)",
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
    display: "flex",
    alignItems: "center",
    padding: 0,
    gap: 0,
    columnGap: "0.5rem",
    minWidth: 0,
  },
} as const;
