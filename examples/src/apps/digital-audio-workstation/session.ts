// cspell:words Outro
import {
  AudioLines,
  Drum,
  Guitar,
  Mic,
  MicVocal,
  Piano,
  Radio,
  Waves,
} from "lucide-react";

export const totalBeats = 128;
export const sections = [
  [0, "Intro"],
  [4, "Verse"],
  [12, "Chorus"],
  [20, "Bridge"],
  [24, "Chorus"],
  [30, "Outro"],
] as const;

const blue = "var(--dn-color-blue)";
const green = "var(--dn-color-green)";
const purple = "var(--dn-color-purple)";
const red = "var(--dn-color-red)";
const yellow = "var(--dn-color-yellow)";
const blend = (a: string, b: string) => `color-mix(in srgb, ${a}, ${b})`;

type Region = [startBar: number, bars: number, title: string];

function instrument(
  name: string,
  icon: typeof Drum,
  color: string,
  volume: number,
  pan: number,
  regions: Region[],
  midi = false,
) {
  return { name, icon, color, volume, pan, regions, midi };
}

export const tracks = [
  instrument("Drums", Drum, blend(red, yellow), 82, 0, [
    [0, 4, "Kick"],
    [4, 4, "Pocket"],
    [8, 4, "Pocket"],
    [12, 8, "Full kit"],
    [20, 4, "Break"],
    [24, 6, "Full kit"],
    [30, 2, "Fill"],
  ]),
  instrument("Percussion", AudioLines, yellow, 57, 16, [
    [2, 2, "Hat"],
    [4, 8, "Shaker"],
    [12, 4, "Open hat"],
    [16, 4, "Open hat"],
    [22, 2, "Roll"],
    [24, 6, "Open hat"],
  ]),
  instrument(
    "Bass",
    Waves,
    green,
    76,
    0,
    [
      [0, 4, "Sub"],
      [4, 8, "Bass riff"],
      [12, 8, "Octaves"],
      [21, 3, "Pickup"],
      [24, 8, "Octaves"],
    ],
    true,
  ),
  instrument("Guitar", Guitar, blend(green, blue), 64, -22, [
    [4, 4, "Clean"],
    [8, 4, "Clean"],
    [12, 8, "Wide rhythm"],
    [20, 3, "Delay"],
    [24, 6, "Wide rhythm"],
  ]),
  instrument(
    "Keys",
    Piano,
    blue,
    69,
    12,
    [
      [0, 8, "Electric piano"],
      [8, 4, "Chords"],
      [12, 8, "Chords"],
      [20, 4, "Solo"],
      [24, 8, "Chords"],
    ],
    true,
  ),
  instrument(
    "Synth",
    Radio,
    purple,
    53,
    -14,
    [
      [0, 3, "Pulse"],
      [10, 2, "Rise"],
      [12, 8, "Arpeggio"],
      [20, 4, "Pulse"],
      [24, 6, "Arpeggio"],
    ],
    true,
  ),
  instrument("Vocal", MicVocal, blend(red, purple), 85, 0, [
    [3.5, 4, "Lead 01"],
    [8, 3.5, "Lead 02"],
    [12, 7.5, "Hook"],
    [20, 3, "Bridge"],
    [24, 6, "Hook"],
  ]),
  instrument("Harmony", Mic, red, 60, 24, [
    [6, 1.5, "Air"],
    [10, 1.5, "Air"],
    [12, 4, "High"],
    [16, 4, "Low"],
    [24, 6, "Double"],
    [30, 2, "Tail"],
  ]),
];

export type Mix = {
  name: string;
  volume: number;
  pan: number;
  mute: boolean;
  solo: boolean;
  arm: boolean;
};

export function initialMix() {
  return tracks.map(({ name, volume, pan }) => ({
    name,
    volume,
    pan,
    mute: false,
    solo: false,
    arm: false,
  }));
}

export function levels(index: number, beat: number, mix: Mix, silent: boolean) {
  if (
    silent ||
    !tracks[index].regions.some(
      ([start, length]) => beat >= start * 4 && beat < (start + length) * 4,
    )
  )
    return [0, 0];
  const level =
    mix.volume *
    (0.68 +
      0.2 * Math.cos(beat * Math.PI * 2 + index) +
      0.12 * Math.sin(beat * 17 + index));
  return [
    Math.round(level * (1 - Math.max(0, mix.pan) / 50)),
    Math.round(
      level *
        (1 + Math.min(0, mix.pan) / 50) *
        (0.92 + 0.08 * Math.cos(beat * 7)),
    ),
  ];
}
