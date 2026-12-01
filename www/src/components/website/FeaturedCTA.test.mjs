import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const featured = readFileSync(
  new URL("./FeaturedCTA.astro", import.meta.url),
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

test("featured CTA is a distinct support card with left-aligned copy and an action", () => {
  expect(featured).toMatch(/<section class="featured-cta">/);
  expect(featured).toContain(
    'class="featured-cta-eyebrow www-eyebrow">Custom support</p>',
  );
  expect(featured).toContain('<h2 class="www-heading-display">{heading}</h2>');
  expect(featured).toMatch(/\.featured-cta \{[^}]*border: 1px solid/);
  expect(featured).toMatch(/\.featured-cta-copy \{[^}]*text-align: left;/);
  expect(featured).toContain("{subtext}");
  expect(featured).toMatch(
    /<a[^>]*href=\{actionHref\}[^>]*>\{actionLabel\}<\/a>/,
  );
});

test("the card uses a decorative Density screenshot with muted colors and a contrast overlay", () => {
  expect(featured).toContain(
    'import designEditorDark from "@/assets/design-editor-dark.png"',
  );
  expect(featured).toMatch(
    /<Image[\s\S]*?src=\{designEditorDark\}[\s\S]*?alt=""/,
  );
  expect(featured).toMatch(/filter: grayscale\([^)]+\) brightness\([^)]+\)/);
  expect(featured).toContain(".featured-cta::before");
  expect(featured).toContain("linear-gradient(");
});

test("pricing offers creator support after its tiers and before its FAQ", () => {
  expect(pricing).toMatch(
    /<PricingTierList \/>[\s\S]*?<FeaturedCTA[\s\S]*?<PricingFaq hideHeading \/>/,
  );
  expect(pricing).toContain(
    'heading="Get hands-on design support from the creator of Density UI"',
  );
  expect(pricing).toContain(
    'subtext="Are you setting your team up with AI? Looking for expert help? I’ll enable your whole team to use AI design for less than the cost of a full-time designer."',
  );
  expect(pricing).toContain('actionLabel="Learn more"');
  expect(pricing).toContain(
    'actionHref="https://productdesignforstartups.com"',
  );
});

test("the website component catalog previews Featured CTA", () => {
  expect(catalog).toContain(">Featured CTA</h3>");
  expect(catalog).toContain("<FeaturedCTA");
});
