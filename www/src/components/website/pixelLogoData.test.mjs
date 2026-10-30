import assert from "node:assert/strict";
import { test } from "vitest";

import {
  PIXEL_GLYPH_HEIGHT,
  PIXEL_LOGO_TILES,
  PIXEL_LOGO_WIDTH,
  PIXEL_LOGO_WORD,
  createPixelLogoTiles,
  shouldAnimatePixelLogo,
  shouldPlayInitialPixelLogoAnimation,
} from "./pixelLogoData.mjs";

test("builds a tile layout for the Density wordmark", () => {
  assert.equal(PIXEL_LOGO_WORD, "DENSITY");
  assert.equal(PIXEL_LOGO_WIDTH, 76);
  assert.ok(PIXEL_LOGO_TILES.length > 0);
  assert.ok(PIXEL_LOGO_TILES.every((tile) => tile.row < PIXEL_GLYPH_HEIGHT));
  assert.deepEqual(
    [...PIXEL_LOGO_TILES.map((tile) => tile.animationOrder)].sort(
      (first, second) => first - second,
    ),
    Array.from({ length: PIXEL_LOGO_TILES.length }, (_, index) => index),
  );
});

test("keeps the shuffled tile order stable for a repeatable server render", () => {
  assert.deepEqual(createPixelLogoTiles(), PIXEL_LOGO_TILES);
});

test("only animates after an initial session check or interaction", () => {
  assert.equal(shouldAnimatePixelLogo({ hasInteracted: false }), false);
  assert.equal(shouldAnimatePixelLogo({ hasInteracted: true }), true);
});

test("only plays the initial animation once per session", () => {
  assert.equal(
    shouldPlayInitialPixelLogoAnimation({
      animateOnLoad: true,
      hasAnimatedThisSession: false,
      prefersReducedMotion: false,
    }),
    true,
  );
  assert.equal(
    shouldPlayInitialPixelLogoAnimation({
      animateOnLoad: true,
      hasAnimatedThisSession: true,
      prefersReducedMotion: false,
    }),
    false,
  );
  assert.equal(
    shouldPlayInitialPixelLogoAnimation({
      animateOnLoad: true,
      hasAnimatedThisSession: false,
      prefersReducedMotion: true,
    }),
    false,
  );
});
