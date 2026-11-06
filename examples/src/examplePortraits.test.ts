import { describe, expect, it } from "vitest";
import { examplePortraits } from "./examplePortraits";

describe("Shared example portraits", () => {
  it("keeps thumbnails and larger profiles on the same credited fixed photo", () => {
    expect(examplePortraits.length).toBeGreaterThanOrEqual(20);
    const rejectedImages = [
      "photo-1534528741775-53994a69daeb",
      "photo-1507003211169-0a1dd7228f2d",
      "photo-1500648767791-00dcc994a43e",
      "photo-1540316264016-aeb7538f4d6f",
      "photo-1560250097-0b93528c311a",
      "photo-1642243947382-524cecf14085",
      "photo-1494790108377-be9c29b29330",
    ];
    const sources = new Set<string>();
    for (const portrait of examplePortraits) {
      const thumbnail = new URL(portrait.src);
      const profile = new URL(portrait.profileSrc);
      const source = new URL(portrait.source);
      expect(thumbnail.host).toBe("images.unsplash.com");
      expect(
        rejectedImages.some((image) => thumbnail.pathname.includes(image)),
      ).toBe(false);
      expect(profile.host).toBe(thumbnail.host);
      expect(profile.pathname).toBe(thumbnail.pathname);
      expect(thumbnail.searchParams.get("w")).toBe("96");
      expect(thumbnail.searchParams.get("h")).toBe("96");
      expect(profile.searchParams.get("w")).toBe("256");
      expect(profile.searchParams.get("h")).toBe("256");
      expect(source.host).toBe("unsplash.com");
      expect(source.pathname.startsWith("/photos/")).toBe(true);
      expect(portrait.photographer.length).toBeGreaterThan(0);
      expect(sources.has(source.href)).toBe(false);
      sources.add(source.href);
    }
  });
});
