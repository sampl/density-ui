import { readdir, readFile } from "node:fs/promises";

const packageDirectoryUrl = new URL("..", import.meta.url);

const readPackageFile = (relativePath) =>
  readFile(new URL(relativePath, packageDirectoryUrl), "utf8");

const expectMatch = (source, pattern, description) => {
  if (!pattern.test(source)) {
    throw new Error(`Website interaction contract failed: ${description}`);
  }
};

const expectNoMatch = (source, pattern, description) => {
  if (pattern.test(source)) {
    throw new Error(`Website interaction contract failed: ${description}`);
  }
};

const [
  codeBlock,
  contentConfig,
  docsMobileNav,
  docsSearchPalette,
  docsSearchPaletteStyles,
  docsSearch,
  docsNavigation,
  docsContent,
  comingSoonBadge,
  comingSoonPill,
  docsSidebar,
  docsLayout,
  sideNavLayout,
  homepage,
  pagination,
  paginationLink,
  toolsIndex,
  agents,
  agentSkills,
  debuggerPage,
  lintingPage,
  mcpServer,
  codeReview,
  coverage,
  siteNav,
  siteFooter,
  advancedIndex,
] = await Promise.all([
  readPackageFile("src/components/CodeBlock.astro"),
  readPackageFile("src/content.config.ts"),
  readPackageFile("src/components/website/DocsMobileNav.tsx"),
  readPackageFile("src/components/website/DocsSearchPalette.tsx"),
  readPackageFile("src/components/website/DocsSearchPalette.css"),
  readPackageFile("src/utils/docsSearch.ts"),
  readPackageFile("src/utils/docsNavigation.ts"),
  readPackageFile("src/components/docs/DocsContent.astro"),
  readPackageFile("src/components/docs/ComingSoonBadge.astro"),
  readPackageFile("src/components/website/ComingSoonPill.tsx"),
  readPackageFile("src/components/docs/DocsSidebar.astro"),
  readPackageFile("src/layouts/DocsLayout.astro"),
  readPackageFile("src/layouts/SideNavLayout.astro"),
  readPackageFile("src/pages/index.astro"),
  readPackageFile("src/components/docs/DocsPagination.astro"),
  readPackageFile("src/components/docs/DocsPaginationLink.astro"),
  readPackageFile("src/content/docs/tools/index.mdx"),
  readPackageFile("src/content/docs/tools/agents.mdx"),
  readPackageFile("src/content/docs/tools/agent-skills.mdx"),
  readPackageFile("src/content/docs/tools/debugger.mdx"),
  readPackageFile("src/content/docs/tools/code-checks.mdx"),
  readPackageFile("src/content/docs/tools/mcp-server.mdx"),
  readPackageFile("src/content/docs/tools/code-review.mdx"),
  readPackageFile("src/content/docs/tools/coverage.mdx"),
  readPackageFile("src/components/website/SiteNav.astro"),
  readPackageFile("src/components/website/SiteFooter.astro"),
  readPackageFile("src/content/docs/advanced/index.mdx"),
]);

const advancedDocsDirectoryUrl = new URL(
  "src/content/docs/advanced/",
  packageDirectoryUrl,
);
const advancedDocFileNames = (await readdir(advancedDocsDirectoryUrl)).filter(
  (fileName) => fileName.endsWith(".mdx"),
);

expectMatch(
  codeBlock,
  /maxHeight\?: number[\s\S]*maxHeight = 280/,
  "CodeBlock defaults its optional maximum height to 280px",
);
expectMatch(
  codeBlock,
  /codeElement\.scrollHeight > maxHeight[\s\S]*is-condensed/,
  "CodeBlock condenses only overflowing code",
);
expectMatch(
  codeBlock,
  /removeAttribute\("data-code-block-max-height"\)/,
  "CodeBlock removes its maximum-height attribute when expanded",
);
expectMatch(
  codeBlock,
  /filter: blur\(4px\)[\s\S]*opacity: 0/,
  "CodeBlock animates icon visibility with blur and opacity",
);
expectMatch(
  siteNav,
  /mobile-site-nav__link\) \{[\s\S]*display: flex;[\s\S]*justify-content: flex-start;[\s\S]*min-height: 56px;[\s\S]*padding: 0 20px;[\s\S]*font-size: var\(--text-size-body\);/,
  "mobile website links are large, left-aligned tap targets",
);
expectMatch(
  siteNav,
  /mobile-site-nav__popover\) \{[\s\S]*min-width: 260px;[\s\S]*padding: 8px;/,
  "mobile website navigation popover gives its larger links ample room",
);
expectMatch(
  siteNav,
  /const primaryNavigationItems = \[[^\]]*\{ title: "Examples", href: "\/examples\/" \},\s*\{ title: "Themes", href: "\/themes\/" \}/,
  "primary navigation puts Themes immediately after Examples",
);
expectMatch(
  siteNav,
  /const primaryNavigationItems = \[[^\]]*\{ title: "Blog", href: "\/blog\/" \},\s*\{ title: "Pricing", href: "\/pricing\/" \}/,
  "primary navigation links to Blog before Pricing",
);
expectNoMatch(
  siteNav,
  /href: "\/contact\//,
  "primary navigation excludes Contact",
);
expectMatch(
  siteFooter,
  /<h2[^>]*>Product<\/h2>[^<]*<a href="\/pricing\/">Pricing<\/a>\s*<a href="\/contact\/">Contact<\/a>\s*<a href="\/blog\/">Blog<\/a>/,
  "the Product section of the footer links to Pricing, Contact, and Blog",
);
expectNoMatch(
  siteFooter,
  /href="\/compare-design-systems\//,
  "the footer does not expose the comparison route",
);
expectMatch(
  pagination,
  /DocsPaginationLink[\s\S]*border-top: 1px solid var\(--border\)/,
  "docs pagination uses the dedicated link component in a horizontal row",
);
expectMatch(
  paginationLink,
  /ChevronLeft[\s\S]*ChevronRight/,
  "docs pagination links use directional chevrons",
);

expectMatch(
  docsSidebar,
  /side-nav-child-title[\s\S]*doc\.data\.comingSoon[\s\S]*<ComingSoonBadge \/>/,
  "desktop docs navigation keeps compact coming-soon badges beside their labels",
);
expectMatch(
  contentConfig,
  /comingSoon: z\.boolean\(\)\.optional\(\)/,
  "docs content supports a coming-soon marker",
);
expectMatch(
  contentConfig,
  /beta: z\.boolean\(\)\.optional\(\)/,
  "docs content supports a beta marker",
);
expectMatch(
  docsNavigation,
  /isComingSoon: doc\.data\.comingSoon \?\? false/,
  "mobile docs navigation propagates the coming-soon marker",
);
expectMatch(
  docsNavigation,
  /id: "introduction"[\s\S]*id: "tools"[\s\S]*id: "components"[\s\S]*id: "advanced"/,
  "docs navigation lists introduction, tools, components, and advanced in order",
);
expectNoMatch(
  docsNavigation,
  /foundations/i,
  "Foundations has moved into Introduction key concepts",
);
expectMatch(
  docsSidebar,
  /group\.topLevel\.data\.beta[\s\S]*ComingSoonBadge label="Beta"/,
  "desktop docs navigation marks the advanced group as beta",
);
expectMatch(
  docsLayout,
  /<DocsMobileNav currentPageTitle=\{entry\.data\.title\} client:load>\s*<DocsSidebar currentDoc=\{entry\} groups=\{navigationGroups\} \/>\s*<\/DocsMobileNav>/,
  "mobile docs navigation uses the shared sidebar with its badges",
);
expectMatch(
  advancedIndex,
  /beta: true/,
  "advanced docs landing page is marked beta",
);
expectMatch(
  docsContent,
  /entry\.data\.beta[\s\S]*"Beta"/,
  "docs page headers render beta labels",
);
if (
  advancedDocFileNames.length !== 1 ||
  advancedDocFileNames[0] !== "index.mdx"
) {
  throw new Error(
    "Website interaction contract failed: Advanced has one reference page",
  );
}
expectMatch(
  docsNavigation,
  /const toolDocs = orderedDocs[\s\S]*\.filter\([\s\S]*doc\.id\.startsWith\("tools\/"\)[\s\S]*\.sort\(\(firstDoc, secondDoc\) =>\s*firstDoc\.data\.title\.localeCompare\(secondDoc\.data\.title\),\s*\)/,
  "tools navigation entries are alphabetized by title",
);
expectMatch(
  docsMobileNav,
  /<Dialog\.Popup[\s\S]*<nav[\s\S]*className="docs-mobile-nav__sidebar"[\s\S]*>\s*\{children\}\s*<\/nav>/,
  "mobile docs navigation renders the supplied sidebar inside its drawer",
);
expectMatch(
  docsSearchPalette,
  /@base-ui\/react\/dialog[\s\S]*Dialog\.Root[\s\S]*Dialog\.Popup/,
  "docs search uses the site-owned Base UI dialog primitive",
);
expectMatch(
  docsSearchPalette,
  /<Dialog\.Popup\b[^>]*\bdata-dn-shadow="3xl"/,
  "docs search popup uses Density elevation styling",
);
expectNoMatch(
  docsSearchPaletteStyles,
  /\.docs-search-palette__popup\s*\{[^}]*\bbox-shadow\s*:/,
  "docs search popup does not override Density elevation styling",
);
expectMatch(
  docsSearchPalette,
  /metaKey \|\| event\.ctrlKey[\s\S]*event\.key\.toLowerCase\(\) === "k"/,
  "docs search opens with Cmd/Ctrl-K",
);
expectMatch(
  docsSearch,
  /description: doc\.data\.description[\s\S]*href: docsHref\(doc\)[\s\S]*section: getDocsSection\(doc\)/,
  "docs search index uses collection titles, summaries, and shared docs URLs",
);
expectMatch(
  sideNavLayout,
  /side-nav-child-link[\s\S]*justify-content: flex-start;[\s\S]*gap: 4px;/,
  "desktop coming-soon badges stay inline with their labels",
);
expectMatch(
  docsContent,
  /entry\.data\.comingSoon[\s\S]*"Coming soon"[\s\S]*entry\.data\.beta[\s\S]*"Beta"[\s\S]*<h1 class="docs-page-title">[\s\S]*entry\.data\.title[\s\S]*<ComingSoonBadge label=\{pageStatusLabel\} \/>/,
  "status-marked docs render their standard title and badge from frontmatter",
);
expectMatch(
  comingSoonBadge,
  /label\?: string;[\s\S]*const \{ label = "Soon" \} = Astro\.props;[\s\S]*<span class="docs-coming-soon-pill">\{label\}<\/span>[\s\S]*<style>[\s\S]*\.docs-coming-soon-pill/,
  "shared Astro coming-soon badge owns its styling and accepts header labels",
);
expectMatch(
  comingSoonBadge,
  /font-weight: 400;/,
  "Astro status pills do not inherit heading font weight",
);
expectMatch(
  comingSoonPill,
  /fontWeight: 400,/,
  "React status pills do not inherit link font weight",
);
expectMatch(
  docsSidebar,
  /Settings2[\s\S]*advanced: Settings2/,
  "advanced docs navigation uses the settings-2 icon",
);
expectNoMatch(
  docsSidebar,
  /Show Advanced pages/,
  "advanced docs navigation does not show an empty child-page disclosure",
);
expectMatch(
  sideNavLayout,
  /docs-coming-soon-pill[\s\S]*flex: 0 0 auto;/,
  "docs navigation keeps custom coming-soon pills from shrinking",
);
expectMatch(
  sideNavLayout,
  /:global\(:is\(\.side-nav-sidebar, \.docs-mobile-nav__sidebar\)\) :global\(\.side-nav-child-link\)\s*\{[^}]*display: flex;[^}]*align-items: center;[^}]*justify-content: flex-start;[^}]*gap: 4px;/,
  "mobile and desktop documentation links share inline badge layout",
);

for (const [title, source] of [
  ["Coverage", coverage],
  ["MCP server", mcpServer],
]) {
  expectMatch(
    source,
    new RegExp(`title: ${title.replace(".", "\\.")}[\\s\\S]*comingSoon: true`),
    `${title} is a coming-soon tools page`,
  );
}

for (const [title, source, prompt] of [
  [
    "Agents.md",
    agents,
    "This repo uses density-ui. Ensure the density-ui skill is installed and use it when editing any UI.",
  ],
  [
    "Code review",
    codeReview,
    "Use the density-ui skill’s QA flow to verify that the UI changes use Density correctly.",
  ],
]) {
  expectNoMatch(source, /^comingSoon: true$/m, `${title} is available`);
  if (!source.includes(`\n# ${title}\n`)) {
    throw new Error(
      `Website interaction contract failed: ${title} has a heading`,
    );
  }
  if (!source.includes(`<CodeBlock\n  lang="plaintext"\n  code="${prompt}"`)) {
    throw new Error(
      `Website interaction contract failed: ${title} provides a copyable prompt`,
    );
  }
}

expectNoMatch(
  agentSkills,
  /^comingSoon: true$/m,
  "Skills is available in private beta",
);

expectMatch(
  debuggerPage,
  /data-dn-debug-mode[\s\S]*toggleAttribute[\s\S]*getDensityDebugMode[\s\S]*setDensityDebugMode[\s\S]*toggleDensityDebugMode/,
  "Visual debug mode documents the attribute and density-react helper functions",
);

expectMatch(
  lintingPage,
  /title: Linting[\s\S]*# Linting/,
  "Linting uses the renamed docs title",
);

expectMatch(
  lintingPage,
  /density-ui\/eslint\/core[\s\S]*density\/no-rogue-inline-style-tokens[\s\S]*density-ui\/stylelint[\s\S]*density\/no-rogue-tokens[\s\S]*density-ui\/eslint\/react[\s\S]*density-react\/no-uncontrolled-component-props/,
  "Linting documents the public Density CSS and Base UI lint plugins",
);

for (const route of [
  "/docs/tools/agents/",
  "/docs/tools/agent-skills/",
  "/docs/tools/debugger/",
  "/docs/tools/code-checks/",
  "/docs/tools/code-review/",
  "/docs/tools/coverage/",
  "/docs/tools/mcp-server/",
]) {
  expectMatch(
    toolsIndex,
    new RegExp(`href="${route}"`),
    `tools index links to ${route}`,
  );
}

expectNoMatch(
  toolsIndex,
  /\/docs\/tools\/tests\//,
  "Tools omits the Tests link",
);
const toolDocFileNames = await readdir(
  new URL("src/content/docs/tools/", packageDirectoryUrl),
);
if (toolDocFileNames.includes("tests.mdx")) {
  throw new Error(
    "Website interaction contract failed: Tools omits the Tests page",
  );
}
