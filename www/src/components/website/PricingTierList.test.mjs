import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const pricing = readFileSync(
  new URL("./PricingTierList.astro", import.meta.url),
  "utf8",
);

test("Open source is the first tier and each tier presents its summary, features, and action in reading order", () => {
  expect(pricing).toMatch(/const tiers = \[\s*\{\s*id: "open-source"/);
  expect(pricing).toMatch(
    /<article[^>]*>\s*<header>\s*<h2[^>]*>\{tier\.name\}<\/h2>\s*<p[^>]*>\{tier\.description\}<\/p>\s*<\/header>\s*<ul[^>]*>[\s\S]*?<\/ul>\s*<a[\s\S]*?href="\/contact\/"[\s\S]*?\{tier\.cta\}/,
  );
});

test("each tier stacks on small screens and has three columns on wider screens", () => {
  expect(pricing).toMatch(
    /\.pricing-tier \{[^}]*grid-template-columns: minmax\(0, 1fr\);/,
  );
  expect(pricing).toMatch(
    /@media \(min-width: \d+px\) \{\s*\.pricing-tier \{[^}]*grid-template-columns: minmax\(0, 1fr\) minmax\(0, 1fr\) minmax\(0, 14rem\);/,
  );
});

test("paid tiers summarize inherited features before listing their additions", () => {
  const featuresFor = (id) => {
    const tier = pricing.match(
      new RegExp(`id: "${id}"[\\s\\S]*?features: \\[([^\\]]*)\\]`),
    );
    return Array.from(tier[1].matchAll(/"([^"]+)"/g), ([, feature]) => feature);
  };

  expect(pricing).toMatch(/id: "pro",\s*name: "Pro"/);
  expect(featuresFor("pro")).toEqual([
    "Everything in open source",
    "Commercial use",
  ]);
  expect(featuresFor("enterprise")).toEqual([
    "Everything in commercial",
    "Full UX design",
    "Custom components",
    "Custom navigation",
    "On-site training",
    "Pairing with engineers",
  ]);
  expect(pricing).not.toMatch(/>\s*Plus\s*</);
});

test("the paid tiers use the primary action style", () => {
  expect(pricing).toMatch(
    /"www-button",\s*tier\.id === "open-source" && "www-button-secondary"/,
  );
});
