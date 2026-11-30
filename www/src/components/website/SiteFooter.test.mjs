import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const footer = readFileSync(
  new URL("./SiteFooter.astro", import.meta.url),
  "utf8",
);

test("the footer links to every public example and theme in its catalog order", () => {
  const examplesNav = footer.match(
    /<nav[^>]*aria-label="Examples">[\s\S]*?<\/nav>/,
  )?.[0];
  const themesNav = footer.match(
    /<nav[^>]*aria-label="Themes">[\s\S]*?<\/nav>/,
  )?.[0];

  expect(footer).toContain('import { examples } from "@/examples";');
  expect(footer).toContain(
    'import { getDensityThemePickerThemes } from "density-ui/theme";',
  );
  expect(footer).toContain(
    'const pickerThemes = getDensityThemePickerThemes("");',
  );
  expect(footer).not.toContain("initializeThemeLinks");
  expect(examplesNav).toMatch(
    /examples\.map\(\(example\) => \(\s*<a href=\{`\/examples\/\$\{example\.id\}\/`\}>\{example\.title\}<\/a>/,
  );
  expect(examplesNav).toContain(
    '<a class="footer-all-link" href="/examples/">See all examples</a>',
  );
  expect(themesNav).toContain("pickerThemes.map((theme)");
  expect(themesNav).toMatch(
    /<a data-theme-gallery-link=\{theme\.id\} href=\{themeHref\(theme\.id\)\}>\s*\{theme\.name\}\s*<\/a>/,
  );
});

test("each footer catalog spans a row and lets CSS balance its own columns", () => {
  for (const label of ["Examples", "Themes"]) {
    expect(footer).toContain(
      `<nav class="footer-nav-column footer-catalog" aria-label="${label}">`,
    );
  }
  expect(footer).toMatch(/\.footer-catalog\s*\{[^}]*grid-column: 1 \/ -1;/);
  expect(footer).toMatch(
    /\.footer-catalog-links\s*\{[^}]*column-width: var\(--footer-column-width\);[^}]*column-count: 3;[^}]*column-gap: var\(--footer-column-gap\);[^}]*column-fill: balance;/,
  );
  expect(footer).toContain(
    'class="footer-catalog-links footer-examples-links"',
  );
  expect(footer).toMatch(
    /\.footer-examples-links\s*\{[^}]*column-count: var\(--footer-example-columns\);/,
  );
  expect(footer).toMatch(
    /\.footer-catalog-links a\s*\{[^}]*display: block;[^}]*break-inside: avoid;/,
  );
});

test("Docs and Product share the responsive width and gap of the Examples columns", () => {
  expect(footer).toMatch(
    /\.footer-link-columns\s*\{[^}]*--footer-column-width: 11rem;[^}]*--footer-example-columns: 4;[^}]*grid-template-columns:\s*repeat\(auto-fill,[^)]+\(--footer-track-width\)[^;]+;[^}]*column-gap: var\(--footer-column-gap\);/,
  );
});

test("footer navigation uses the text tiers for labels, links and interaction", () => {
  expect(footer).toMatch(
    /\.footer-nav-column h2,\s*\.footer-nav-column \.footer-all-link\s*\{[^}]*color: var\(--dn-color-text-tertiary,/,
  );
  expect(footer).toMatch(
    /\.footer-nav-column a\s*\{[^}]*color: var\(--dn-color-text-secondary,/,
  );
  expect(footer).toMatch(
    /\.footer-nav-column a:is\(:hover, :focus-visible\)\s*\{[^}]*color: var\(--dn-color-text,/,
  );
});
