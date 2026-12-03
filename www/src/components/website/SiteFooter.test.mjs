import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const footer = readFileSync(
  new URL("./SiteFooter.astro", import.meta.url),
  "utf8",
);

test("Examples and Themes list their first entries, then link to the full catalog", () => {
  const examplesNav = footer.match(
    /<nav[^>]*aria-label="Examples">[\s\S]*?<\/nav>/,
  )?.[0];
  const themesNav = footer.match(
    /<nav[^>]*aria-label="Themes">[\s\S]*?<\/nav>/,
  )?.[0];

  expect(footer).toContain('import { examples } from "@/examples";');
  expect(footer).toContain(
    'const pickerThemes = getDensityThemePickerThemes("");',
  );
  expect(footer).toContain("const FOOTER_CATALOG_LINK_COUNT = 5;");
  expect(footer).toContain(
    "const footerExamples = examples.slice(0, FOOTER_CATALOG_LINK_COUNT);",
  );
  expect(footer).toMatch(
    /const footerThemes = \[\.\.\.pickerThemes\]\s*\.sort\(\(a, b\) => Number\(a\.colorMode === "light"\) - Number\(b\.colorMode === "light"\)\)\s*\.slice\(0, FOOTER_CATALOG_LINK_COUNT\);/,
  );
  expect(examplesNav).toMatch(
    /footerExamples\.map\(\(example\) => \(\s*<a href=\{`\/examples\/\$\{example\.id\}\/`\}>\{example\.title\}<\/a>/,
  );
  expect(examplesNav).toContain(
    '<a class="footer-all-link" href="/examples/">See all examples…</a>',
  );
  expect(themesNav).toMatch(
    /footerThemes\.map\(\(theme\) => \(\s*<a data-theme-gallery-link=\{theme\.id\} href=\{themeHref\(theme\.id\)\}>\s*\{theme\.name\}\s*<\/a>/,
  );
  expect(themesNav).toContain(
    '<a class="footer-all-link" href="/themes/">See all themes…</a>',
  );
});

test("footer stacks fill the padded width and wrap into balanced rows", () => {
  expect(footer).not.toContain("footer-catalog");
  expect(
    footer.match(/<nav class="footer-nav-column" aria-label=/g),
  ).toHaveLength(6);
  expect(footer).toContain(
    '<Section as="div" padding="footer" class="footer-main">',
  );
  expect(footer).toMatch(
    /\.footer-link-columns\s*\{[^}]*grid-template-columns: repeat\(6, minmax\(0, 1fr\)\);/,
  );
  expect(footer).toMatch(
    /@media \(max-width: 900px\)\s*\{\s*\.footer-link-columns\s*\{\s*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/,
  );
  expect(footer).toMatch(
    /@media \(max-width: 420px\)\s*\{\s*\.footer-link-columns\s*\{\s*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/,
  );
});

test("Components lists its first entries and Product opens social profiles in new tabs", () => {
  expect(footer).toContain(
    "const footerComponents = componentLinks.slice(0, FOOTER_CATALOG_LINK_COUNT);",
  );
  expect(footer).toContain(
    '<a class="footer-all-link" href="/docs/components/">See all components…</a>',
  );
  for (const href of [
    "https://www.linkedin.com/in/sampiercelolla/",
    "https://twitter.com/sampleite",
  ]) {
    expect(footer).toContain(`href: "${href}"`);
  }
  expect(footer).toContain(
    '<a href={href} target="_blank" rel="noopener noreferrer">',
  );
});

test("the GitHub social link stays commented out until launch", () => {
  expect(footer).toContain(
    '// { label: "GitHub", href: "https://github.com/sampl/density-ui" },',
  );
  expect(footer.replace(/\/\/[^\n]*/g, "")).not.toContain('label: "GitHub"');
});

test("footer navigation uses the text tiers for labels, links and interaction", () => {
  expect(footer).toMatch(
    /\.footer-nav-column h2,\s*\.footer-nav-column \.footer-all-link\s*\{[^}]*color: var\(--subtle\);/,
  );
  expect(footer).toMatch(
    /\.footer-nav-column a\s*\{[^}]*color: var\(--muted\);/,
  );
  expect(footer).toMatch(
    /\.footer-nav-column a:is\(:hover, :focus-visible\)\s*\{[^}]*color: var\(--text\);/,
  );
});

test("the footer starts with a marquee linking to every built component", () => {
  expect(footer).toMatch(
    /\.site-footer\s*\{[^}]*margin-top: auto;[^}]*padding-block-start: clamp\(72px, 9vw, 120px\);/,
  );
  expect(footer).toContain(
    'import { getBuiltComponentLinks } from "@/data/componentIndex";',
  );
  expect(footer).toMatch(
    /<footer class="site-footer">\s*<Marquee items=\{componentLinks\} label="Density components" \/>/,
  );
  const marquee = readFileSync(
    new URL("./Marquee.astro", import.meta.url),
    "utf8",
  );
  expect(marquee).toContain(
    '{href ? <a href={href} tabindex="-1">{text}</a> : text}',
  );
});
