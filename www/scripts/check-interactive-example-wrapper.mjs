import { readFile } from "node:fs/promises";
const packageDirectoryUrl = new URL("..", import.meta.url);

const readPackageFile = (relativePath) =>
  readFile(new URL(relativePath, packageDirectoryUrl), "utf8");

const expectMatch = (source, pattern, description) => {
  if (!pattern.test(source)) {
    throw new Error(
      `InteractiveExampleWrapper contract failed: ${description}`,
    );
  }
};

const expectNoMatch = (source, pattern, description) => {
  if (pattern.test(source)) {
    throw new Error(
      `InteractiveExampleWrapper contract failed: ${description}`,
    );
  }
};

const [wrapper, siteLayout, appearance] = await Promise.all([
  readPackageFile("src/components/InteractiveExampleWrapper.astro"),
  readPackageFile("src/layouts/SiteLayout.astro"),
  readPackageFile("src/components/previewAppearance.ts"),
]);
const consumers = await Promise.all(
  [
    "src/components/website/CardLink.astro",
    "src/pages/index.astro",
    "src/pages/examples/[id].astro",
    "src/content/docs/introduction/whats-in-the-box.mdx",
    "src/components/website/ThemeShowcase.astro",
  ].map(readPackageFile),
);

expectMatch(
  wrapper,
  /minimumContentWidth\?: number/,
  "exposes a minimumContentWidth API",
);
expectMatch(
  wrapper,
  /allowThemePicker\?: boolean[\s\S]*allowThemePicker = false/,
  "keeps the theme picker opt-in",
);
expectMatch(
  wrapper,
  /import \{ densityThemes, getDensityThemePickerThemes \} from "density-ui\/theme"/,
  "imports the public Density theme metadata",
);
expectMatch(
  siteLayout,
  /import "density-ui\/core\.css";\s*import "density-ui\/themes\.css"/,
  "loads Core before the built-in theme styles through the site layout",
);
expectMatch(
  wrapper,
  /const pickerThemes = getDensityThemePickerThemes\(""\);[\s\S]*allowThemePicker && \([\s\S]*<DropdownMenu label="Theme">[\s\S]*role="group"[\s\S]*pickerThemes\.filter[\s\S]*data-dn-theme-picker/,
  "renders a theme picker from the exported theme list only when requested",
);
expectMatch(
  wrapper,
  /const themeId = theme \?\? "density-modern-dark";[\s\S]*data-dn-theme-preview[\s\S]*data-dn-theme=\{themeId\}/,
  "defaults previews to Modern dark while preserving explicit palettes on the preview root",
);
expectNoMatch(
  wrapper,
  /data-dn-color-mode|allowToggleColorMode/,
  "selects concrete palettes without a separate mode API",
);
expectMatch(
  wrapper,
  /initializePreviewAppearance\(shell\)/,
  "initializes scoped appearance controls",
);
expectMatch(
  appearance,
  /preview\.dataset\.dnTheme = themeId[\s\S]*setPreviewTheme\(preview, option\.dataset\.dnThemePicker!\)/,
  "updates only the owning preview root when its theme changes",
);
expectNoMatch(
  wrapper,
  /innerWidth|thumbnailScale|padding\?: boolean/,
  "removes legacy preview APIs",
);
expectMatch(
  wrapper,
  /Math\.min\(\s*1,\s*Math\.max\(availableWidth, minimumRenderedWidth\) \/ minimumContentWidth,/,
  "caps scaling at the responsive layout size and honors the optional floor",
);
expectMatch(
  wrapper,
  /minimumRenderedWidth\?: number[\s\S]*Number\(wrapper\.dataset\.exampleMinimumRenderedWidth\) \|\| 0[\s\S]*\.component-example-preview-cropped\s*\{\s*overflow: clip/,
  "enables clipping only when a minimum rendered width is provided",
);
expectMatch(
  wrapper,
  /width: max\(100%, var\(--example-minimum-content-width\)\)/,
  "uses available width above the minimum",
);
expectMatch(
  wrapper,
  /visibility: hidden[\s\S]*data-example-scaled-ready="true"/,
  "hides scaled content until its reserved size is measured",
);
expectMatch(
  wrapper,
  /data-dn-depth=\{showSurface \? "0" : undefined\}/,
  "uses the neutral Density depth for component-doc surfaces",
);
expectMatch(
  wrapper,
  /padding: clamp\(24px, 5vw, 48px\)/,
  "gives component-doc surfaces generous padding",
);
expectMatch(
  wrapper,
  /\.component-example-preview > :global\(\*\)\s*\{[^}]*min-width: 0/,
  "lets preview flex children shrink around horizontally scrollable content",
);
expectMatch(
  wrapper,
  /presentation\?: "default" \| "thumbnail" \| "catalog"/,
  "supports the catalog presentation",
);
expectMatch(
  wrapper,
  /\.component-example-preview-catalog[\s\S]*place-items: center/,
  "centers compact catalog previews",
);
expectMatch(
  wrapper,
  /previewHref\?: string[\s\S]*<Eye[\s\S]*<span>Preview<\/span>/,
  "offers an accessible eye-icon Preview link for linked inert previews",
);
expectMatch(
  wrapper,
  /\.component-example-preview-link\s*\{[^}]*background: color-mix\(in srgb, var\(--site-default-text\) 80%, transparent\);/,
  "keeps the preview overlay dark in either site mode",
);

const [cardLink, homepage, detailPage, introduction, showcase] = consumers;

for (const consumer of [cardLink, homepage, detailPage, showcase]) {
  expectMatch(
    consumer,
    /minimumContentWidth=\{1200\}/,
    "uses the shared virtual content minimum for full-app showcases",
  );
}
for (const consumer of [cardLink, detailPage]) {
  expectNoMatch(
    consumer,
    /minimumRenderedWidth=/,
    "preserves fit-to-width sizing on example cards and detail pages",
  );
}
for (const consumer of [homepage, showcase]) {
  expectMatch(
    consumer,
    /Width = 720;[\s\S]*minimumRenderedWidth=\{/,
    "opts the homepage hero and comparison into a 720px rendered minimum",
  );
  expectMatch(
    consumer,
    /grid-template-columns:[^;]*minmax\(0, 1fr\)[^;]*;[\s\S]*\binline-size: 100%;(?=[^}]*\bmin-inline-size: 0;)/,
    "keeps the responsive preview grid and frame from widening the page",
  );
}

for (const themeId of ["density-modern-dark", "density-acid-dark"]) {
  expectMatch(
    showcase,
    new RegExp(
      `<InteractiveExampleWrapper\\b[^>]*disableInteractions[^>]*theme="${themeId}"[^>]*>\\s*<ExampleRenderer id="code-editor-ide"\\s*/>`,
    ),
    `renders a noninteractive static IDE in ${themeId} dark for the comparison`,
  );
}
expectMatch(
  homepage,
  /<ThemeShowcase\b[^>]*>\s*<a\b[^>]*slot="action"[^>]*href="\/themes\/"[^>]*>\s*Explore all themes\s*<\/a>/,
  "links to the themes gallery from the homepage comparison",
);

const fullAppPreview =
  /<InteractiveExampleWrapper\b[^>]*>\s*<ExampleRenderer\b/;
expectMatch(
  detailPage,
  /<InteractiveExampleWrapper\b[^>]*\bframe="fixed"[^>]*>\s*<ExampleRenderer\b/,
  "uses a fixed frame for every full-app detail page",
);
expectMatch(
  detailPage,
  /class="example-detail-page" style="--www-example-aspect-ratio: 16 \/ 9;"[\s\S]*\.example-detail-page[^{}]*\.component-example-preview-fixed[^{}]*\{[^}]*aspect-ratio: var\(--www-example-aspect-ratio\);/,
  "sets the same site-owned ratio on the detail frame and its virtual canvas",
);
expectMatch(introduction, fullAppPreview, "includes the full-app docs embed");
expectNoMatch(
  introduction.match(fullAppPreview)?.[0] ?? "",
  /\b(?:minimumContentWidth|frame)=/,
  "lets the full-app docs embed use available width and content height",
);
expectMatch(
  homepage,
  /frame="fixed"[\s\S]*\.homepage-example\s*\{[^}]*aspect-ratio:/,
  "sets the hero frame ratio in site CSS",
);
expectMatch(homepage, fullAppPreview, "includes the homepage full-app demo");
expectMatch(
  homepage,
  /inspectHref=\{`\/examples\/\$\{showcaseId\}\/inspect\/`\}\s+hideInspectToggle/,
  "enables inspection on the homepage showcase without adding a toggle",
);
expectNoMatch(
  homepage.match(fullAppPreview)?.[0] ?? "",
  /\b(?:disableInteractions|previewHref)\b/,
  "keeps the homepage demo interactive and clear of the preview overlay",
);
expectMatch(
  homepage,
  /<TryMeArrow label="see it in action" targetId="homepage-example" \/>\s*<div\s+id="homepage-example"\s+class="homepage-example"/,
  "links the lowercase callout to the homepage demo below it",
);
expectMatch(
  homepage,
  /const exampleLinks = examples\.map\(\(example\) => \(\{\s*title: example\.title,\s*description: example\.summary,\s*href: `\/examples\/\$\{example\.id\}\/`,\s*\}\)\);[\s\S]*<LinkGrid items=\{exampleLinks\} \/>/,
  "links every public example with its summary on the homepage",
);
expectMatch(
  cardLink,
  /frame="fixed"[\s\S]*\.example-card-media\s*\{[^}]*aspect-ratio:/,
  "sets the thumbnail ratio in the card host for all full-app cards",
);
expectNoMatch(
  wrapper,
  /\.component-example-preview-thumbnail\s*\{[^}]*aspect-ratio:/,
  "leaves ownership of the thumbnail frame ratio to the card",
);
expectMatch(
  wrapper,
  /\.component-example-preview-fixed \.component-example-scaler\s*\{[^}]*aspect-ratio: var\(--www-example-aspect-ratio\)/,
  "sizes scaled apps to the aspect ratio inherited from the host",
);
expectNoMatch(
  wrapper,
  /responsiveFrame|@container example-frame/,
  "leaves full-app reflow breakpoints to the examples",
);

expectNoMatch(
  `${cardLink}\n${homepage}`,
  /allowThemePicker/,
  "keeps cards and the hero preview free of the standard theme picker",
);
expectMatch(
  detailPage,
  /allowThemePicker/,
  "enables the theme picker for full example detail pages",
);
