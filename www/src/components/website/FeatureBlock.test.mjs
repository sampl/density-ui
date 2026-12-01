import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const feature = readFileSync(
  new URL("./FeatureBlock.astro", import.meta.url),
  "utf8",
);
const showcase = readFileSync(
  new URL("./Showcase.astro", import.meta.url),
  "utf8",
);
const section = readFileSync(
  new URL("./Section.astro", import.meta.url),
  "utf8",
);

test("feature blocks own a full-bleed section with a selectable background", () => {
  expect(feature).toMatch(
    /<Section[\s\S]*?width="wide"[\s\S]*?padding="large"[\s\S]*?background=\{background\}/,
  );
  for (const background of [
    "plain",
    "lighter",
    "black",
    "dots",
    "brushed",
    "glow",
    "grid",
    "rules",
  ]) {
    expect(section).toContain(`| "${background}"`);
  }
});

test("side layouts lean the media toward the copy and bleed it away from the copy", () => {
  expect(feature).toMatch(
    /const toward = layout === "heading-start" \? "start" : layout === "heading-end" \? "end" : "up";/,
  );
  expect(feature).toMatch(
    /const side = layout === "heading-end" \? "start" : "end";/,
  );
  expect(feature).toMatch(/bleed=\{sideLayout \? bleed : "none"\}/);
});

test("showcases accept either a live example or an image", () => {
  expect(showcase).toMatch(
    /\{ example: ExampleId; image\?: never; imageAlt\?: never \}/,
  );
  expect(showcase).toMatch(
    /\{ image: ImageMetadata; imageAlt: string; example\?: never \}/,
  );
  expect(showcase).toContain(
    "<ExampleRenderer id={example} hydrate={interactive} />",
  );
});

test("tilted live examples are inert", () => {
  expect(showcase).toContain('const interactive = tilt === "flat";');
  expect(showcase).toContain("inert={!interactive}");
});

test("bleeding and fading showcases flatten into the content width on narrow screens", () => {
  expect(showcase).toMatch(
    /@media \(max-width: 899px\)[\s\S]*?\[data-showcase-bleed="side"\]\[data-showcase-side\]\s*\{\s*margin-inline: 0;[\s\S]*?\[data-showcase-fade="edge"\]\[data-showcase-side\]\s*\{[^}]*mask-image: none;/,
  );
});
