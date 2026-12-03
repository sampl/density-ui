import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const pricing = readFileSync(
  new URL("./PricingTierList.astro", import.meta.url),
  "utf8",
);

test("Open source is the first tier and each tier presents its summary before its price and action", () => {
  expect(pricing).toMatch(/const tiers = \[\s*\{\s*id: "open-source"/);
  expect(pricing).toMatch(
    /<article[^>]*>\s*<header>\s*<h2[^>]*>\{tier\.name\}<\/h2>\s*<p[^>]*>\{tier\.description\}<\/p>\s*<\/header>\s*<div class="tier-action">[\s\S]*?<p class="tier-price">[\s\S]*?<\/p>[\s\S]*?<a[\s\S]*?href=\{tier\.href\}[\s\S]*?\{tier\.cta\}/,
  );
});

test("three tier cards share a row from tablet widths and stack on small screens", () => {
  expect(pricing).toMatch(
    /\.pricing-tiers \{[^}]*grid-template-columns: minmax\(0, 1fr\);/,
  );
  expect(pricing).toMatch(
    /@media \(min-width: 760px\) \{\s*\.pricing-tiers \{[^}]*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/,
  );
  expect(pricing).not.toContain("repeat(2,");
  expect(pricing).toMatch(/\.pricing-tier \{[^}]*min-width: 0;/);
  expect(pricing).toMatch(/\.tier-price \{[^}]*flex-wrap: wrap;/);
  expect(pricing).toMatch(
    /\.pricing-tier \{[^}]*display: flex;[^}]*flex-direction: column;/,
  );
  expect(pricing).toMatch(/\.tier-action \{[^}]*margin-block-start: auto;/);
});

test("tier descriptions explain licensing without repeated feature lists", () => {
  expect(pricing).toMatch(/id: "pro",\s*name: "Pro"/);
  expect(pricing).toContain(
    "Density is free for non-commercial, open source projects. Not for commercial use.",
  );
  expect(pricing).toContain(
    "For startups ready to scale a complex UI with agents. Includes a commercial license.",
  );
  expect(pricing).not.toContain("features:");
  expect(pricing).not.toContain("<ul");
  expect(pricing).not.toMatch(/>\s*Plus\s*</);
});

test("only Pro uses the primary action style", () => {
  expect(pricing).toMatch(
    /"www-button",\s*tier\.id !== "pro" && "www-button-secondary"/,
  );
});

test("Enterprise displays Custom above its secondary Contact action", () => {
  expect(pricing).toMatch(
    /id: "enterprise",\s*name: "Enterprise",\s*description:\s*"For larger teams who need custom implementations and\/or 10\+ seats\.",\s*cta: "Contact",\s*href: "\/contact\/",\s*price: "Custom"/,
  );
  expect(pricing).toContain("tier.price !== null && (");
  expect(
    Array.from(pricing.matchAll(/id: "([^"]+)"/g), ([, id]) => id),
  ).toEqual(["open-source", "pro", "enterprise"]);
});

test("Free links to installation and annual per-seat Pro access links to Contact", () => {
  expect(pricing).toMatch(
    /id: "open-source",[\s\S]*?cta: "Install now",\s*href: "\/docs\/introduction\/installation\/",\s*price: "Free"/,
  );
  expect(pricing).toMatch(
    /id: "pro",[\s\S]*?cta: "Get Pro",\s*href: "\/contact\/",\s*price: "199",\s*currency: "\$",\s*billing: "\/year per seat"/,
  );
  expect(pricing).toContain('class="tier-price-amount"');
  expect(pricing).toContain('class="tier-price-currency"');
  expect(pricing).toContain('class="tier-price-billing"');
});

test("the dollar sign aligns at the top of the price", () => {
  expect(pricing).toMatch(
    /\.tier-price-currency \{[^}]*align-self: flex-start;/,
  );
});
