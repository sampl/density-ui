// cspell:words Arpeggiator
import { createContext, memo, useContext, useState } from "react";
import {
  Button,
  Heading,
  MapMarker,
  ScrollArea,
  Select,
  Text,
  View,
} from "density-ui/react";
import { Ellipsis } from "lucide-react";
import { Dial } from "./Dial";
import { Scrubber } from "./Scrubber";
import { StereoMeter } from "./StereoMeter";

const presets: Record<
  string,
  { name: string; gain: number; ratio: number; feedback: number; decay: number }
> = {
  Drums: { name: "Punch", gain: 4, ratio: 4, feedback: 16, decay: 1.2 },
  Percussion: {
    name: "Bright hits",
    gain: -2,
    ratio: 3,
    feedback: 22,
    decay: 1.6,
  },
  Bass: { name: "Sub lift", gain: 6, ratio: 6, feedback: 8, decay: 0.5 },
  Guitar: { name: "Warm drive", gain: 2, ratio: 3, feedback: 34, decay: 2.1 },
  Keys: { name: "Glass", gain: -1, ratio: 2, feedback: 28, decay: 2.6 },
  Synth: { name: "Wide pad", gain: 1, ratio: 2, feedback: 44, decay: 4.8 },
  Vocal: { name: "Air", gain: -4, ratio: 4, feedback: 26, decay: 2.4 },
  Harmony: { name: "Silk", gain: -3, ratio: 3, feedback: 38, decay: 3.6 },
};

type Parameter = [label: string, value: string, position: number];

function DevicePanel({
  name,
  preset,
  className,
  children,
}: {
  name: string;
  preset?: string;
  className: string;
  children?: React.ReactNode;
}) {
  return (
    <View
      className={className}
      width="auto"
      flex="fixed"
      depth={2}
      radius="sm"
      size="xs"
      padding="md"
      gap="sm"
    >
      <Heading
        title={name}
        subtitle={preset}
        textOrientation="horizontal"
        padding="none"
        childrenEnd={
          <Button
            square
            type="button"
            size="2xs"
            appearance="ghost"
            aria-label={`${name} options`}
          >
            <Ellipsis size={14} aria-hidden="true" />
          </Button>
        }
      />
      {children}
    </View>
  );
}

function Dials({
  parameters,
  color,
  grid,
}: {
  parameters: Parameter[];
  color: string;
  grid?: "reverb" | "arpeggiator";
}) {
  return (
    <View
      className={
        grid === "arpeggiator"
          ? "daw-arpeggiator-dials"
          : grid
            ? "daw-dial-grid"
            : undefined
      }
      layout={grid ? "grid" : "flex"}
      columns={
        grid === "arpeggiator"
          ? 2
          : grid
            ? ["max-content", "max-content", "max-content"]
            : undefined
      }
      flex={grid ? "fill" : "fixed"}
      alignContent="start"
      orientation={grid ? "vertical" : "horizontal"}
      align="center"
      justify="start"
      gap="3xl"
    >
      {parameters.map(([label, value, position]) => (
        <View
          key={label}
          orientation="horizontal"
          width="auto"
          align="center"
          gap="2xs"
        >
          <Dial color={color} position={position} />
          <View size="2xs" width="auto" gap="none">
            <Text emphasis="secondary" wrap={false}>
              {label}
            </Text>
            <Text fontFamily="mono" wrap={false}>
              {value}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const graphWidth = 260;
const graphHeight = 58;

function Device({
  name,
  preset,
  color: hue,
  parameters,
  meter,
  markers,
  points,
  children,
}: {
  name: string;
  preset?: string;
  color: "blue" | "yellow" | "green" | "red";
  parameters?: Parameter[];
  meter?: React.ReactNode;
  markers?: number[];
  points?: [number, number][];
  children: React.ReactNode;
}) {
  const color = `var(--dn-color-${hue})`;
  return (
    <DevicePanel
      name={name}
      preset={preset}
      className="daw-device daw-device-graph"
    >
      <View orientation="horizontal" gap="md" flex="fill">
        <View
          className="daw-effect-chart"
          flex="fill"
          depth={-2}
          border
          radius="xs"
          overflow="hidden"
        >
          <svg width="100%" height="100%" aria-hidden="true">
            {/* Scale the graph while keeping scrubber handles at timeline size. */}
            <svg
              viewBox={`0 0 ${graphWidth} ${graphHeight}`}
              preserveAspectRatio="none"
            >
              <path
                d="M26 0V58M52 0V58M78 0V58M104 0V58M130 0V58M156 0V58M182 0V58M208 0V58M234 0V58M0 14H260M0 29H260M0 44H260"
                stroke="currentColor"
                opacity=".1"
              />
              <g fill={color} stroke={color}>
                {children}
              </g>
            </svg>
            {markers?.map((fraction) => (
              <Scrubber key={fraction} fraction={fraction} />
            ))}
          </svg>
          {points?.map(([x, y]) => (
            <MapMarker
              key={x}
              className="daw-effect-point"
              size="lg"
              color={hue}
              aria-hidden="true"
              // eslint-disable-next-line examples/no-raw-styles -- Anchor fixed-size markers to the scaled SVG coordinates.
              style={{
                left: `${(x / graphWidth) * 100}%`,
                top: `${(y / graphHeight) * 100}%`,
              }}
            />
          ))}
        </View>
        {meter}
      </View>
      {parameters && <Dials parameters={parameters} color={color} />}
    </DevicePanel>
  );
}

const roots = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const patterns: Record<string, number[]> = {
  "Up and down": [0, 4, 7, 11, 12, 11, 7, 4],
  Up: [0, 4, 7, 11],
  Down: [11, 7, 4, 0],
  "Down and up": [12, 11, 7, 4, 0, 4, 7, 11],
};
const keyItems = roots.map((title) => ({ title, value: title }));
const patternItems = Object.keys(patterns).map((title) => ({
  title,
  value: title,
}));

function Arpeggiator() {
  const [root, setRoot] = useState("C");
  const [pattern, setPattern] = useState("Up and down");
  const intervals = patterns[pattern];
  const color =
    "color-mix(in srgb, var(--dn-color-blue), var(--dn-color-green))";

  return (
    <DevicePanel name="Arpeggiator" className="daw-device daw-arpeggiator">
      <View layout="grid" columns={2} rows={["fill"]} gap="xl" flex="fill">
        <View
          className="daw-arpeggiator-controls"
          layout="grid"
          columns={["fill"]}
          alignContent="start"
          gap="md"
        >
          <View size="2xs" gap="2xs">
            <Select
              label="Key"
              appearance="outline"
              size="2xs"
              items={keyItems}
              value={root}
              onValueChange={(value) => {
                if (typeof value === "string") setRoot(value);
              }}
            />
            <Select
              label="Pattern"
              appearance="outline"
              size="2xs"
              items={patternItems}
              value={pattern}
              onValueChange={(value) => {
                if (typeof value === "string") setPattern(value);
              }}
            />
          </View>
          <Dials
            grid="arpeggiator"
            color={color}
            parameters={[
              ["Rate", "1/16", 0.63],
              ["Gate", "75%", 0.75],
              ["Swing", "12%", 0.12],
            ]}
          />
        </View>
        <View depth={-2} border radius="xs" overflow="hidden">
          <svg
            role="img"
            aria-label={`Arpeggiator notes in ${root}, ${pattern}`}
            width="100%"
            height="100%"
            viewBox="0 0 256 100"
            preserveAspectRatio="none"
          >
            <path
              d="M64 0V100M128 0V100M192 0V100M0 26H256M0 50H256M0 74H256"
              stroke="currentColor"
              opacity=".15"
            />
            {Array.from({ length: 16 }, (_, i) => {
              // A fixed two-octave range makes transposition visible across all twelve roots.
              const pitch =
                roots.indexOf(root) + intervals[i % intervals.length];
              return (
                <rect
                  key={i}
                  x={1 + i * 16 + (i % 2) * 2}
                  y={94 - pitch * 4}
                  width="12"
                  height="4"
                  fill={color}
                  rx="1"
                  opacity={i % 4 === 0 ? 1 : 0.75}
                />
              );
            })}
          </svg>
        </View>
      </View>
    </DevicePanel>
  );
}

// Stable irregular peaks keep the static displays unchanged during playback.
function peak(i: number) {
  return 0.35 + 0.65 * Math.abs(Math.sin(i * i * 1.7) * Math.cos(i * 0.13));
}

const loopWaveform = Array.from({ length: 104 }, (_, i) => {
  const beat = [24, 12, 21, 15][Math.floor(i / 26)];
  const amplitude = peak(i) * (3 + beat * Math.exp(-(i % 26) / 12));
  // Node and browsers can differ in the last digits of trig results during hydration.
  return `M${i} ${(29 - amplitude).toFixed(3)}v${(2 * amplitude).toFixed(3)}`;
}).join(" ");

// Only the meter needs new values on every playback frame.
const LevelContext = createContext([0, 0]);

function CompressorMeter() {
  const levels = useContext(LevelContext);
  return (
    <StereoMeter levels={levels} label="Compressor levels" height="100%" />
  );
}

type RackProps = {
  id: string;
  height: number;
  track: string;
};

export function Effects({ levels, ...rack }: RackProps & { levels: number[] }) {
  return (
    <LevelContext.Provider value={levels}>
      <Rack {...rack} />
    </LevelContext.Provider>
  );
}

const Rack = memo(function Rack({ id, height, track }: RackProps) {
  const { name, gain, ratio, feedback, decay } = presets[track];
  const low = 29 - gain * 2.5;
  const knee = 17 - 36 / ratio;
  return (
    <View
      id={id}
      className="daw-effects"
      // eslint-disable-next-line examples/no-raw-styles -- The resize rail stores its preferred height in pixels. Flex shrink fits shorter windows.
      style={{ flexBasis: height }}
      role="region"
      aria-label="Effects chain"
      overflow="hidden"
      depth={-2}
      size="sm"
    >
      <ScrollArea orientation="horizontal" showFades fadeDepth={-2}>
        <View
          className="daw-devices"
          orientation="horizontal"
          gap="2xl"
          padding="lg"
        >
          <Device
            name="Equalizer"
            preset={name}
            color="blue"
            points={[
              [48, low],
              [112, 38],
              [182, 20],
              [228, 29],
            ]}
          >
            <path
              opacity=".32"
              stroke="none"
              d={`M0 58 ${Array.from({ length: 130 }, (_, i) => `L${2 * i} ${(58 - peak(i) * (56 - i * 0.24) * Math.min(i / 18, 1, (130 - i) / 10)).toFixed(3)}`).join(" ")} L260 58Z`}
            />
            <path
              d={`M0 64 C24 64 23 ${low} 48 ${low} S99 38 112 38 S155 20 182 20 S209 29 228 29 Q244 29 260 61`}
              fill="none"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </Device>
          <Device
            name="Compressor"
            preset="Studio VCA"
            color="yellow"
            points={[[144, 17]]}
            meter={<CompressorMeter />}
            parameters={[
              ["Thresh", "−18 dB", 0.63],
              ["Ratio", `${ratio}:1`, ratio / 10],
              ["Attack", "8 ms", 0.28],
            ]}
          >
            <path d="M0 58L181 0" strokeDasharray="4 3" opacity=".4" />
            <path
              d={`M0 58L110 23 Q125 18 144 17L260 ${knee} V58Z`}
              fillOpacity=".12"
              stroke="none"
            />
            <path
              d={`M0 58L110 23 Q125 18 144 17L260 ${knee}`}
              fill="none"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </Device>
          <Device
            name="Tape delay"
            preset="Ping pong"
            color="green"
            parameters={[
              ["Time", "1/8", 0.38],
              ["Feedback", `${feedback}%`, feedback / 100],
              ["Mix", "16%", 0.16],
            ]}
          >
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                transform={`translate(${i * 32 + 5} 29) scale(1 ${Math.pow(0.62 + feedback / 160, i)})`}
                d="M0 0L2 -24L4 -11L6 -18L9 -9L11 -14L14 -6L18 -8L21 -3L26 0L20 4L18 2L14 8L10 6L7 19L4 12L2 24Z"
                opacity={i % 2 ? 0.55 : 0.9}
              />
            ))}
          </Device>
          <DevicePanel name="Plate reverb" className="daw-device">
            <View size="2xs" flex="fixed">
              <Select
                label="Preset"
                appearance="outline"
                size="2xs"
                items={[{ value: "Silver room", title: "Silver room" }]}
                value="Silver room"
              />
            </View>
            <Dials
              grid="reverb"
              color="var(--dn-color-purple)"
              parameters={[
                ["Pre-delay", "18 ms", 0.18],
                ["Size", "76%", 0.76],
                ["Width", "90%", 0.9],
                ["Decay", `${decay} s`, decay / 6],
                ["Damp", "62%", 0.62],
                ["Mix", "24%", 0.24],
              ]}
            />
          </DevicePanel>
          <Device
            name="Looper"
            color="red"
            markers={[0.1, 0.9]}
            parameters={[
              ["Length", "2 bars", 0.5],
              ["Overdub", "72%", 0.72],
              ["Mix", "50%", 0.5],
            ]}
          >
            <rect x="26" width="208" height="58" opacity=".1" stroke="none" />
            {[-78, 26, 130, 234].map((x) => (
              <path
                key={x}
                transform={`translate(${x} 0)`}
                d={loopWaveform}
                opacity={x < 26 || x >= 234 ? 0.25 : 0.88}
              />
            ))}
          </Device>
          <Arpeggiator />
        </View>
      </ScrollArea>
    </View>
  );
});
