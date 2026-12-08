import bridge from "./assets/bridge.jpg?url";
import coast from "./assets/coast.jpg?url";
import falls from "./assets/falls.jpg?url";
import glacier from "./assets/glacier.jpg?url";
import highlands from "./assets/highlands.jpg?url";
import road from "./assets/road.jpg?url";

export const frameRate = 24;

const cut = [
  {
    id: "highlands",
    name: "Highland pass",
    fileName: "A001_C012.mov",
    image: highlands,
    seconds: 5,
  },
  {
    id: "coast",
    name: "Black sand coast",
    fileName: "A001_C018.mov",
    image: coast,
    seconds: 6,
  },
  {
    id: "road",
    name: "Ring road",
    fileName: "A002_C004.mov",
    image: road,
    seconds: 9,
  },
  {
    id: "falls",
    name: "Falls in the mist",
    fileName: "A002_C009.mov",
    image: falls,
    seconds: 5,
  },
  {
    id: "bridge",
    name: "River crossing",
    fileName: "A003_C002.mov",
    image: bridge,
    seconds: 6,
  },
  {
    id: "glacier",
    name: "Glacier lagoon",
    fileName: "A003_C011.mov",
    image: glacier,
    seconds: 5,
  },
];

let nextFrame = 0;
export const shots = cut.map(({ seconds, ...shot }) => {
  const startFrame = nextFrame;
  const durationFrames = seconds * frameRate;
  nextFrame += durationFrames;
  return { ...shot, startFrame, durationFrames };
});

export const sequenceDurationFrames = nextFrame;
export const sequenceTitles = [
  { label: "Iceland road trip", start: 0, length: 6 },
  { label: "South coast", start: 28, length: 6 },
];

export const playheadFrame = 14 * frameRate + 8;

export function shotAtFrame(frame: number) {
  // A cut belongs to the incoming shot. At the out point the viewer holds the last frame.
  return (
    shots.find((shot) => frame < shot.startFrame + shot.durationFrames) ??
    shots[shots.length - 1]
  );
}

export const activeShot = shotAtFrame(playheadFrame);

export function formatTimecode(frame: number) {
  const seconds = Math.floor(frame / frameRate);
  return [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
    frame % frameRate,
  ]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}
