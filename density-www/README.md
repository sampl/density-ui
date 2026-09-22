# Density website

The user-facing marketing website and documentation for Density, a design system for data-dense user interfaces.

It is not the internal component-preview dashboard.

## Local preview

Run `pnpm start` from this package to preview the site locally.

## Site structure

- Uses Astro site

- Website-only UI pieces such as CTA blocks, breadcrumbs, and example cards live in `src/components/website`.

- The shared navigation and footer wordmark renders through `Logo.astro`, which defaults to a plain Impact text wordmark.
- Two other renderings are available via the `LOGO_VARIANT` const flag in `Logo.astro:
  - A static SVG mark.
  - An animated pixel-tile version (a React SVG that builds the all-caps Density name from reusable 10×10 pixel glyph data, replaying a randomized tile appearance on hover or keyboard focus) that lives in `PixelLogo.tsx`.

- Mobile site navigation uses a hamburger popover with large, left-aligned primary website links and generous tap targets.

- This package overrides the repo root `@/*` alias so Astro, TypeScript, and IDEs resolve imports from `density-www/src`.

## Pages

- **Homepage** (`/`) has a non-interactive stock trading example that links to its detail page. The homepage uses large application demos without debug or light/dark toggles.
- **Contact** (`/contact/`) is the contact page.
- **Pricing** (`/pricing/`) has Open source, Startup, and Enterprise tiers kept in sync with the Density presentations, plus an FAQ section built with `FaqAccordion` (`src/components/website/FaqAccordion.tsx`), a marketing-styled accordion built directly on `@base-ui/react` rather than the `density-base-ui` package's dense-UI `Accordion`.
- **Examples** (`/examples/`) lists compact IDE, trading terminal, AI chat, and metrics dashboard patterns. The index uses large application demos without debug or light/dark toggles.
- **Documentation** (`/docs/`) has Introduction, Tools, Foundations, Components, and Advanced navigation, including a mobile current-page drawer with text filtering and a Cmd/Ctrl-K title-and-summary search palette from the shared header. Docs pages use link cards with optional embedded media, subtitles, body text, and icons for component previews and introduction links; previous/next navigation uses compact chevron links.
- **Introduction** (`/docs/`) is the documentation landing page and explains how Density’s CSS core, React components, and AI tools work together.
- **Blog** (`/blog/`) contains draft and published long-form posts about dense user-interface design.
- **Installation** (`/docs/introduction/installation/`) documents installation.
- **Configuration** (`/docs/introduction/configuration/`) explains scoped Density CSS property customization, links to the complete `theme.css` reference, and shows how to build custom components with the attribute API.
- **Foundations** (`/docs/foundations/`) documents React component size, color, and emphasis props.
- **Advanced** (`/docs/advanced/`, Beta) documents Density CSS attributes for color, depth, border, radius, shadow, emphasis, size, typography, clickable and typable field states, and contextual reveal behavior.
- **Components** (`/docs/components/`) is the component catalog. `componentIndex.json` determines its built membership, order, display names, categories, aliases, and documentation routes; it also supplies the authoritative membership and display names for the internal `density-base-ui` preview. That preview presents an alphabetical component list with dedicated component pages. MDX contributes each card's description and preview context. Its gallery uses the otherwise-empty table-of-contents space for three cards per row on wide desktop screens.
- **Tools** (`/docs/tools/`) lists [Agents.md](/docs/tools/agents/), [Code review](/docs/tools/code-review/), [Coverage](/docs/tools/coverage/), [Linting](/docs/tools/code-checks/), [llms.txt](/docs/tools/llms-txt/), [MCP server](/docs/tools/mcp-server/), [Skills](/docs/tools/agent-skills/), [Tests](/docs/tools/tests/), and [Visual debug mode](/docs/tools/debugger/) in alphabetical order. Agents.md, Code review, Coverage, llms.txt, MCP server, Skills, and Tests titles and navigation entries carry a coming soon badge.

## Examples and previews

- Example components live in `src/components/examples`, split into `styles` for raw Density CSS style demos and `components` for `density-base-ui` component docs.
- Component demos live in a kebab-case folder named for their documented component, while reusable chart data lives in `components/charts`.
- Examples use `View` directly for left-aligned columns and centered wrapping rows; specialized layouts stay local to the example.
- The Introduction uses focused, stacked component examples: equivalent toolbars across the size scale, simple form groups across emphasis levels, and semantic-color toolbars for normal, destructive, warning, and success states.
- A final mixed component group conveys the breadth of the library, followed by a dense table-and-chart visualization.
- Full app examples live in the sibling `density-examples` package and are imported by the site.

- `density-www` is the public documentation surface.
- For an internal, exhaustive preview while changing `density-base-ui`, run `pnpm preview` in that package; its Vite source is isolated in `density-base-ui/preview/`.
- It provides a dedicated page for every built component, lists them alphabetically, offers a Cmd/Ctrl-K Command palette for jumping between them, and shows their representative finite variations.
- `density-examples` and the `density-base-ui` preview are internal development dashboards, not public destinations.

- Full app examples can be marked as secret in the examples registry.
- Secret examples stay out of public navigation, the carousel, the examples index, and generated detail routes unless the local show-secret constant is forced on for review.

- Full app examples use the public `density-base-ui` chart, timeline, content, badge, and label components so their data displays, activity streams, rich text previews, and status labels share the same responsive, accessible, theme-aware behavior as component documentation.
- Use `Label` for app UI text, `Stat` for numeric values, and `Content` for long-form copy.

- Shared example previews can optionally set a minimum content width.
- Demos use the available width at or above that minimum and uniformly scale down below it, with pointer interactions controlled per preview.
- Non-interactive previews that link to an example detail page dim on hover and show a centered eye-icon Preview link.
- Component docs automatically use a full-width, generously padded neutral `data-dn-depth="2"` surface; examples no longer add an extra `Panel` around their component.
- The component catalog uses the same surface in a compact centered layout.
- Non-doc previews opt out with `showSurface={false}`.
- The wrapper also owns thumbnail clipping; example index cards now show the full scaled demo rather than a cropped thumbnail.
- Docs examples and individual example pages include debug and light/dark toggles; the debug control turns Density CSS diagnostics on for the page, while the color control affects only its preview.
- Docs examples keep their natural size.

## Component documentation

- Individual component pages put the page title and summary above a Docs/API tab strip.
- Docs is the default panel and contains all examples and h2 sections; API contains only the props table without a heading.
- All 65 component API tabs render generated `density-base-ui/component-api` metadata through `ComponentApiTable`, rather than hand-authored tables.
- The page table of contents lists Docs h2s only.

- Component docs begin with the idiomatic simplest controlled example for the component.
- Each Density-owned prop then has its own focused example that shows every supported finite variation with literal JSX so examples remain easy to copy.
- Avoid mapping static prop-option arrays; write their literal component lists instead.
- Do not combine multiple props into generic Options examples; split those demos into named prop sections instead.
- Inherited native and Base UI props are documented as passthrough APIs rather than exhaustively demonstrated.
- Base UI component examples use the public single-component API only, with props such as `items`, `trigger`, `title`, `subtitle`, `children`, and `actions` instead of compound parts.
- Keep Views around component examples minimal: omit default props so the layout container does not distract from the showcased component.

- Input-like component examples use local React state and the public controlled APIs so every demo remains interactive and easy to copy.

- Overlay docs use an explicit consumer-owned React element trigger in every example.
- Triggers may be styled locally; Density overlay components never demonstrate or imply generated trigger markup.

- A custom trigger component must forward its ref and every received prop to its interactive DOM root, because Base UI supplies accessibility and interaction props through render composition.
- Use a literal DOM element when forwarding is not required.

Component documentation and catalog display names use the exported PascalCase identifier, never a spaced or humanized title.

Indicators provide decorative dot or swatch markers for compact status UI. Legends use those markers with concise series labels and optional secondary values for charts.

- Component examples should keep default form controls minimal, use clear interaction targets for context menus, and separate alternative orientations or variations vertically.
- Progress demos use partial determinate values with a single indeterminate example; depth surfaces provide both background and readable default text color.
- Chart demos use deterministic generated data, with generators kept beside their examples so the data remains reproducible.

- Style and Panel docs describe Density size and emphasis scopes: ancestor `data-dn-size` and `data-dn-emphasis` values apply to size-aware components and clickable or typable descendants in the same light DOM, while explicit child attributes override the scope.
- Ghost-secondary and ghost-tertiary keep ghost-primary clickable treatment while using secondary and tertiary foreground colors.
- Docs must call out that React portals and Shadow DOM form scope boundaries and show explicit override examples.

- Documentation code samples import raw example sources into the Astro `CodeBlock` component; do not use raw Markdown fenced code blocks.
- This keeps syntax highlighting, condensed overflow expansion, and copy behavior consistent with the rest of the docs.

## Documentation navigation

- The docs use an Astro content collection in `src/content/docs`.
- Docs pages render through a catch-all route with a persistent side nav for Introduction, Tools, Foundations, Components, Advanced, and their child pages.
- Docs may mark an entry as `comingSoon` to show a compact "Soon" badge in navigation and the full "Coming soon" badge beside a docs-page title.
- Desktop docs nav stays sticky with the page content, and the docs layout drops secondary table-of-contents navigation before the main content gets squeezed on narrower screens.
- The shared header search uses the same built navigation entries with their content-collection titles, descriptions, URLs, sections, and optional component-index aliases; aliases affect matching only, so results continue to display their documentation title and summary.
- `src/data/componentIndex.json` is the authoritative component navigation source: it records built Density docs, planned components, optional aliases, and equivalent official external documentation URLs.
- Both desktop and mobile docs navigation show only built entries, alphabetized by their documentation title.
- A comparison or backlog presentation is intentionally deferred until there is a dedicated docs experience for it.

- Docs are a subsection of the Density website, not a standalone documentation app.
- Keep docs inside the existing site shell so global navigation, light/dark handling, and page categories keep matching the rest of the website.
- Libraries like Starlight may be useful for individual documentation features, but should not own the overall docs routing, nav shell, theme controls, or sidebar model unless the whole site is intentionally redesigned around them.

- The root comparison page is generated from its own Design System Index.
- It is intentionally separate from the Component Index: comparison systems describe complete product offerings, while the Component Index tracks implementation-level component libraries and documentation coverage.
- It compares Density, MUI X, MUI, Ant Design, shadcn/ui, and Vanilla across design fit, data-heavy support, style-library support, cost, and updates.

## Blog

- Blog posts are Astro content-collection MDX entries.
- Set `draft: true` to keep a post out of the index and generated post pages; published posts show metadata, author, and the shared docs table of contents.

## React and deployment guardrails

- `density-www`, `@astrojs/react`, and linked React packages such as `density-base-ui` must stay on the same React and React DOM major version.
- A React 18 site rendering a linked Base UI package resolved against React 19 caused invalid hook call errors such as `Cannot read properties of null (reading 'useRef')`.

Keep the React SSR guardrails in `astro.config.mjs`:

- Keep Vite `resolve.dedupe` for `react` and `react-dom`.
- Keep linked ESM UI packages in `ssr.noExternal` so Vite can apply React dedupe during dev SSR.
- Do not add CommonJS shims such as `use-sync-external-store` to `ssr.noExternal`; Vite will inline them as ESM and fail with `module is not defined`.

- If invalid hook calls return, check `pnpm why react --filter density-www` and React version resolution before adding more packages to `ssr.noExternal`.

- The standalone Density UI repository owns this site. Configure Cloudflare Pages to build it from the `density-www` workspace root.

## Style

- The site should reflect our audience: technical.
- Docs should feel compact and readable, with smaller normal text, dense sidebar navigation, left-aligned tables separated by subtle horizontal rows, syntax-highlighted code blocks, and copy buttons for code examples.

- Global website styles are split by responsibility.
- `src/styles/tokens.css` owns site variables, `src/styles/reset.css` owns minimal browser-wide defaults, and `src/styles/classes.css` owns reusable website classes.
- Reusable global classes use the `density-www-` prefix.
- Bare element typography should stay out of global CSS; use explicit heading, body, or local scoped classes instead.

Visual inspiration:

- Better Auth

## Linting

Example code linting rejects hard-coded colors and font sizes so demos keep using Density tokens. Component demos also reject named custom style-object definitions; use `View`, component props, and composable Density attributes for supported layout and presentation. Literal local style props remain available for specialized geometry that Density does not model. Style demos and other website code can still use local site styling.

## Tests and checks

- `pnpm test` runs the website's data, documentation-search, pixel-logo, and lint-configuration tests with Vitest.
- `pnpm check` separately validates component documentation, interactive example wrappers, legacy Density attributes, and website interactions.

---

## TODO

### Public beta

General site

- Add a new tab to the component docs. It should be called source and inside should be the same text for all components: “Create your own component based on ComponentName” then “1. Make sure _Density CSS_ is installed” and then a code block with how to set it up, and then “2. copy and paste the following code into your editor” Then underneath that, show a code block with the source of the component. In order to make sure that each component is copyable, we need to make sure that each component file doesn’t import anything besides density CSS. We will probably need to write tests to ensure that this is true and make sure that no component uses any dependencies or utility components. We will also need to create a property for code box called locked that will only be unlocked in the future when people sign in. All of the source files should be locked for now. Added to do to the Reid me for later too allow subscribed users to access all source code blocks.

Intro docs

- Document "emphasis" as the visual emphasis of the content, rather than the emphasis of the background, which is depth
- Content (children) vs appearance (density-core) vs behavior (components)
- Don’t reinvent the wheel - we don’t need a library to use margins or flexbox, especially with AI agents. Density only handles the things that need consistency enforced. Regular old html, css, and tailwind still work too.
- Composability - lots of React.Nodes for mixing and matching. Checkboxes in lists without exploding

Style docs

- Show more options for button grouping - two buttons, a select and a button, a text button and an icon, etc
- Units, grid, and spacing - how?

Component docs

- Create a separate demo example for every component that is named specifically for the index preview on the components index. These examples should be expressive versions of how to use a component. The first example on each component page should be another unique type of example called basic example, which shows The simplest, if not most idiomatic version of the component. For example, on the accordion component, the index preview component should show Chevrons, but the basic example should not. The example for the input on the index should show a label but the first basic example should not. Etc.
- Build a component comparison/backlog docs experience from the planned entries and external references in the component index.
- Prevent the browser from zooming in slightly on mobile when focusing on the input for the documentation navigation filter. What’s the best way to do that?
- Add an icon next to all the results in the drawer when browsing documentation on mobile. The icon should match the type of page it is. for example, a component should get the same icon as the component header on the desktop version, and a tool page should get the same component as the tools header on the desktop.
- “Copy markdown” button on every documentation page. Copy the title, prose, headings, lists, links, and code examples as Markdown—not frontmatter or raw MDX—and translate `CodeBlock` raw-source imports and interactive wrappers without losing examples. Define readable Markdown fallbacks for cards, catalogs, and configuration tables; handle unsupported future MDX explicitly; add focused interaction and conversion checks alongside the existing documentation interaction tests.
- Replace the metadata search with Pagefind when full docs-body search, a build-time static index, and stronger relevance at larger scale are worth the added build work.
- Use collapsible tree for docs sidebar
- Add a key to the component index called “related components” and add an array of component IDs. then in the component docs pages, underneath the title and description but above the headings, add a related components section with an eyebrow header and badges for each related component when the user clicks a badge, it should link to the component page.

Component API tab

- Remove the “attribute” column from props tables in component pages? Or at least link to the attribute in the styles section.
- Restore the Source column to component API tables when the table has room to present it clearly.

Component examples

- Chart examples with multiple charts should not be in a grid. Set the height of each individual chart to be small and put them in a standard View
- In button group, buttons or elements with emphasis=outline should have negative 1px gap, but others should have positive 1px gap.
- Evaluate whether Panel and View should combine, and whether View, Toolbar, and ListItem should share `children`, `childrenStart`, and `childrenEnd` slots.

Interactive wrapper

- The interactive example wrapper should take an option to use the density Fade component on one or more edges of the embedded thumbnail
- MAYBE: Update the toolbar on the interactive wrapper astro component. It should show the name of the example in the upper left using the eyebrow global style. On the right it should show a three dot menu. Use base UY to show a drop-down when the three dots are clicked and inside show options for D bug and Light dark toggle. For these options show not just the icon, but also words to describe the action
  Help me update my Interactive example wrapper. I want to be able to pass some property that sets min width for my content. Add or update a code comment at the top of the file that specifies how it works for future agents, and write tests for each of the following cases:
  - Render full example at 1400px - content should widen to fill the screen without scaling
  - Render full example at 500px - content should be virtually 1200 px and scale down to fit in the parent
  - Render cropped example at 1400px - content should
    Please also add a “fade” option that adds fade components matching the background of the. The fade should take a cardinal directions array listing the places to fade, ie “[north]”, “[west, east, south]”

Tool docs

-

Pricing page

-

Comparison pages

- Add individual comparison pages for each design system

Private pages

- Create a private a page to test all the Astro components, charts, etc

Debug

- Create a developer-only mode using platform that allows me to turn on/off secret features. Make showing secret examples one of the secret features.

Linting

- make sure every option of every prop has an example in the component examples.
- Write linting that warns when full app examples duplicate Density component or presentation styles.
- Add an automated documentation check that compares every component's Density-owned public props with its focused examples and verifies that finite prop options are represented.
- Write a script that ensures SeparatorExample doesn’t include inline styles; use View for this instead
- Migrate the remaining named custom style objects in component examples to Density layout and presentation APIs where possible
- Lint and warn on all custom styles in full-app examples, add todo to remove them all eventually and be strict

More

- Organize pages under docs > styles by presentation instead of data-dn tag?
- Wrap examples with native windows etc and fade the edges so they seem more real
- More homepage copy
  - Show an example on each main section
  - List the remaining examples in their own section with a "see more" button
- Website dark mode
- Link to TOS, privacy etc
- Add more examples
- Consider moving examples into an Astro content collection when examples need richer written guidance or categories
- Pricing - Add "Full test suite" for pro tier

Examples

- For full page examples, add a property for “compare to” and list common things in this category. List them on the example index for SEO.

Compare page

- Show comparison of design systems on large chart. Each row should be a feature and each column a competitor. Add colored icons for whether they support each feature with tooltips for each icon with notes/details. Also add “Density vs Tailwind” etc pages for each item. Things to compare...

  - CSS-only configuration
  - Based on robust headless lib (reshaped no, shad yes)
  - Number of components (calculate via component index)
  - On-site support available (everyone else no, density yes)
  - Supports multiple headless libraries

Themes

- Add themes to the examples. Show different default themes for different examples. let users use a dropdown on the toolbar of the interactive example wrapper to temporarily change the theme.

### Launch

Final logo

- Barle - [https://www.myfonts.com/products/regular-barle-596110]
- [https://creativemarket.com/GodControl/292247921-Corbusier-Sans-Serif-Typeface]
- [https://www.etsy.com/listing/849896741/fonts-bold-fonts-italic-fonts-sans-fonts]
- [https://creativemarket.com/DrewMelton/1138394-Stuffed-Crust]

- Compare pages: vs other design systems, vs DESIGN.md etc
- Final QA

### Later

- Add an “open in new tab” button to the top bar. Maybe we have to get these as separate Astro routes first. Would be cool to demo it big though, with cmd+k etc
- Use Density for the website itself, for ex the docs components should be a tree
- Import and show changelog on website
- Revisit iframe-isolated previews when the wrapper has an explicit height policy or prop; current direct previews naturally hug each component’s rendered height.
- Add a separate notion of a "Guide", a longer-form documentation separate from the API. This could also be "Patterns" etc. These will also include written UX design guidelines, and may be teasers for upsell and only available to paid users. Examples may be: list/detail/preview views, query builder, workflows
- Revisit broken Fade documentation examples.
- Buy density.systems
- Theme builder UI on the site
- Pay gate more examples?
- Show number of tests for each component on upsell
