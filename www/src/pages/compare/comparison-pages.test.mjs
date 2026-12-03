import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("marketing comparisons render their authored Markdown through the shared layout", () => {
  const route = read("./[...slug].astro");
  expect(route).toContain(
    'comparisonPaths(await getCollection("comparisons"))',
  );
  expect(route).toContain("await render(entry)");
  expect(route).toContain(
    "<ComparisonLayout entry={entry}><Content /></ComparisonLayout>",
  );
  const layout = read("../../layouts/ComparisonLayout.astro");
  expect(layout).toMatch(
    /<h1[\s\S]*<ComparisonImages[\s\S]*<ComparisonTable[\s\S]*<Prose><slot \/><\/Prose>/,
  );
  expect(layout).not.toMatch(/<select|Different starting points|A closer look/);
  expect(layout).toContain('highlightedColumn="density"');
});

test("comparison content remains separate from the design system registry", () => {
  const config = read("../../content.config.ts");
  expect(config).toContain('base: "./src/content/comparisons"');
  expect(config).toContain("comparisonSchema(image())");
  for (const path of [
    "../../content.config.ts",
    "../../utils/comparisons.ts",
    "./[...slug].astro",
    "../../layouts/ComparisonLayout.astro",
  ]) {
    expect(read(path)).not.toContain("designSystemIndex");
  }
});

test("comparison pages show the interactive trading terminal before the closing CTA", () => {
  const layout = read("../../layouts/ComparisonLayout.astro");
  expect(layout).toMatch(
    /<FeatureBlock[\s\S]*heading="See Density in action"[\s\S]*<InteractiveExampleWrapper[\s\S]*<ExampleRenderer id=\{showcaseId\} hydrate \/>[\s\S]*<\/FeatureBlock>[\s\S]*<CTA/,
  );
  expect(layout).toContain('const showcaseId = "stock-trading-tool"');
  expect(layout).toContain("minimumRenderedWidth={tradingPreviewMinimumWidth}");
  expect(layout).toContain("inspectHref={`/examples/${showcaseId}/inspect/`}");
  expect(layout).toContain("hideInspectToggle");
});

test("the website catalog includes both comparison components and the footer omits drafts", () => {
  const catalog = read("../components.astro");
  expect(catalog).toContain("<ComparisonImages");
  expect(catalog).toContain("<ComparisonTable");
  const footer = read("../../components/website/SiteFooter.astro");
  expect(footer).toContain(
    'getCollection("comparisons", ({ data }) => !data.draft)',
  );
  expect(footer).toContain("href={`/compare/${comparison.id}/`}");
});
