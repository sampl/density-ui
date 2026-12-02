import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const notice = read("./PrivateBetaNotice.astro");
const layout = read("../../layouts/DocsLayout.astro");
const heading = read("./DocsPageHeading.astro");
const docsContent = read("./DocsContent.astro");
const docsRoute = read("../../pages/docs/[...slug].astro");
const homepage = read("../../pages/index.astro");
const alert = read("../website/Alert.astro");

test("the whole beta notice links to Contact with an alert icon and concise copy", () => {
  expect(notice).toContain('<Alert href="/contact/">');
  expect(notice).toContain('aria-hidden="true"><TriangleAlert');
  expect(notice).toContain('style={{ color: "var(--subtle)" }}');
  expect(notice).toContain("Density is in private alpha");
  expect(notice).not.toContain("Contact me");
  expect(alert).toContain('const Element = href ? "a" : "div";');
  expect(alert).toMatch(/border-radius: 999px/);
  expect(notice).toMatch(/\.notice-icon\s*\{[^}]*color: var\(--subtle\);/);
  expect(alert).toMatch(/:focus-visible/);
});

test("docs notices follow the shared heading before article content", () => {
  expect(layout).not.toContain("PrivateBetaNotice");
  expect(heading.match(/<PrivateBetaNotice \/>/g)).toHaveLength(1);
  expect(heading.indexOf("</h1>")).toBeLessThan(
    heading.indexOf("<PrivateBetaNotice />"),
  );
  expect(docsRoute).toContain("components={{ h1: DocsPageHeading }}");
  expect(docsContent).toContain('<DocsPageHeading class="docs-page-title">');
  expect(docsContent.indexOf("</DocsPageHeading>")).toBeLessThan(
    docsContent.indexOf("<slot />"),
  );
  expect(notice).toContain("data-prose-exclude");
  expect(layout).toContain(
    "showTitle={!headings.some((heading) => heading.depth === 1)}",
  );
  expect(docsContent).toContain("(pageStatusLabel || showTitle)");
  for (const path of ["introduction/installation", "tools/agent-skills"]) {
    expect(read(`../../content/docs/${path}.mdx`)).not.toContain(
      "PrivateBetaNotice",
    );
  }
});

test("the homepage keeps its logos without a private alpha notice", () => {
  expect(homepage).not.toContain("PrivateBetaNotice");
  expect(homepage).not.toContain("homepage-beta");
  const hero = read("../website/Hero.astro");
  expect(hero).toContain("showWorksWith = true");
  expect(hero).toContain('<Alert compact class="www-eyebrow">');
});

test("compact alerts preserve the hero eyebrow's caption sizing and subtle color", () => {
  expect(alert).toMatch(
    /\.website-alert--compact\s*\{[^}]*color: var\(--subtle\);[^}]*font-size: var\(--text-size-caption\);[^}]*line-height: 1\.5;/,
  );
});

test("the beta banner shares the pill surface while retaining body typography", () => {
  const base = alert.slice(
    alert.indexOf("  .website-alert {"),
    alert.indexOf("  a.website-alert:hover"),
  );
  expect(base).toContain("border-radius: 999px;");
  expect(base).toContain("border: 1px solid var(--border-strong);");
  expect(base).toContain(
    "background: color-mix(in srgb, var(--text) 4%, transparent);",
  );
  expect(base).toContain("font-size: var(--text-size-md);");
  expect(base).not.toContain("text-transform");
  expect(base).not.toContain("font-family");
});
