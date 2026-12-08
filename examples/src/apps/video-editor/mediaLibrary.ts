import { Cloud, Film, Folder, HardDrive } from "lucide-react";
import church from "./assets/church.jpg?url";
import horses from "./assets/horses.jpg?url";
import lagoon from "./assets/lagoon.jpg?url";
import lighthouse from "./assets/lighthouse.jpg?url";
import puffins from "./assets/puffins.jpg?url";
import switchbacks from "./assets/switchbacks.jpg?url";
import { frameRate, shots } from "./editSequence";

export type MediaClip = {
  id: string;
  name: string;
  fileName: string;
  image: string;
  durationFrames: number;
  startFrame?: number;
};

export const mediaClips: MediaClip[] = [
  ...shots,
  {
    id: "church",
    name: "Country church",
    fileName: "A004_C003.mov",
    image: church,
    durationFrames: 8 * frameRate,
  },
  {
    id: "lighthouse",
    name: "Clifftop lighthouse",
    fileName: "A004_C008.mov",
    image: lighthouse,
    durationFrames: 7 * frameRate,
  },
  {
    id: "puffins",
    name: "Atlantic puffins",
    fileName: "A004_C014.mov",
    image: puffins,
    durationFrames: 12 * frameRate,
  },
  {
    id: "lagoon",
    name: "Drifting icebergs",
    fileName: "A005_C002.mov",
    image: lagoon,
    durationFrames: 9 * frameRate,
  },
  {
    id: "horses",
    name: "Icelandic horses",
    fileName: "A005_C007.mov",
    image: horses,
    durationFrames: 11 * frameRate,
  },
  {
    id: "switchbacks",
    name: "Mountain switchbacks",
    fileName: "A005_C016.mov",
    image: switchbacks,
    durationFrames: 6 * frameRate,
  },
];

const sources = [
  {
    id: "all",
    label: "All footage",
    icon: Film,
    shots: mediaClips.map((clip) => clip.id),
  },
  {
    id: "cloud",
    label: "Cloud drive",
    icon: Cloud,
    shots: ["lighthouse", "puffins", "lagoon", "horses"],
  },
  {
    id: "field",
    label: "Field drive",
    icon: HardDrive,
    shots: ["highlands", "road", "falls", "bridge"],
  },
  {
    id: "travel",
    label: "Travel drive",
    icon: HardDrive,
    shots: ["coast", "glacier", "church", "switchbacks"],
  },
];

const projectFiles = [
  {
    id: "road-trip",
    label: "On the road",
    shots: ["road", "bridge", "switchbacks"],
  },
  {
    id: "coast",
    label: "Coastal views",
    shots: ["coast", "lighthouse", "puffins"],
  },
  { id: "waterfalls", label: "Waterfalls", shots: ["falls"] },
  { id: "glaciers", label: "Glaciers", shots: ["glacier", "lagoon"] },
  {
    id: "roadside",
    label: "Roadside stops",
    shots: ["church", "lighthouse", "falls"],
  },
  {
    id: "mountains",
    label: "Mountain passes",
    shots: ["highlands", "switchbacks"],
  },
  { id: "farms", label: "Rural life", shots: ["church", "horses"] },
];

export const mediaGroups = [
  { label: "Library", bins: sources },
  {
    label: "Project files",
    bins: projectFiles.map((bin) => ({ ...bin, icon: Folder })),
  },
];
