import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const features = readFileSync(
  new URL("./PricingFeatures.astro", import.meta.url),
  "utf8",
);
const pricing = readFileSync(
  new URL("../../pages/pricing.astro", import.meta.url),
  "utf8",
);
const catalog = readFileSync(
  new URL("../../pages/components.astro", import.meta.url),
  "utf8",
);

test("all plans list the six visible shared product features once, with decorative icons", () => {
  expect(features).toContain("All plans include...");
  expect(
    Array.from(features.matchAll(/label: "([^"]+)"/g), ([, label]) => label),
  ).toEqual([
    "80+ React components",
    "20+ example apps",
    "Density core CSS",
    "Code linting",
    "Agent skills",
    "Debug tools",
  ]);
  expect(features).toContain("<ul");
  expect(features).toContain('aria-hidden="true"');
  expect(features).not.toMatch(
    /Adoption tracking|No commercial use|Everything in open source|Licensed for commercial use/,
  );
});

test("shared features follow the tiers before custom support and have a standalone catalog preview", () => {
  expect(pricing).toMatch(
    /<PricingTierList \/>\s*<PricingFeatures \/>[\s\S]*?<FeaturedCTA/,
  );
  expect(catalog).toMatch(/>Pricing features<\/h3>\s*<PricingFeatures \/>/);
});

test("the custom feature block centers its label when stacked and puts it beside secondary feature text on wide screens", () => {
  expect(features).not.toContain("www-heading-2");
  expect(features).toMatch(
    /\.pricing-features-heading \{[^}]*text-align: center;/,
  );
  expect(features).toMatch(
    /@media \(min-width: 900px\) \{\s*\.pricing-features \{[^}]*grid-template-columns: minmax\(0, 1fr\) minmax\(0, 3fr\);[\s\S]*?\.pricing-features-heading \{[^}]*text-align: left;/,
  );
  expect(features).toMatch(/\.feature-list li \{[^}]*color: var\(--muted\);/);
  expect(features).toMatch(
    /\.feature-list li :global\(svg\) \{[^}]*color: var\(--muted\);/,
  );
});
