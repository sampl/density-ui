import { describe, expect, it } from "vitest";
import {
  activeShot,
  formatTimecode,
  frameRate,
  playheadFrame,
  sequenceDurationFrames,
  shotAtFrame,
  shots,
} from "./editSequence";

describe("South coast", () => {
  it("opens on the road shot at the displayed timecode", () => {
    expect(formatTimecode(playheadFrame)).toBe("00:00:14:08");
    expect(shotAtFrame(playheadFrame)).toBe(activeShot);
    expect(activeShot.id).toBe("road");
  });

  it("switches the viewer on the first frame of each cut", () => {
    for (const shot of shots) {
      expect(shotAtFrame(shot.startFrame)).toBe(shot);
      expect(shotAtFrame(shot.startFrame + shot.durationFrames - 1)).toBe(shot);
    }
    expect(sequenceDurationFrames).toBe(36 * frameRate);
    expect(shotAtFrame(sequenceDurationFrames)).toBe(shots.at(-1));
  });

  it("rolls the frame counter over at 24 fps", () => {
    expect(formatTimecode(60 * frameRate - 1)).toBe("00:00:59:23");
    expect(formatTimecode(60 * frameRate)).toBe("00:01:00:00");
  });
});
