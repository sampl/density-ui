# Density website

- [Density UI](../README.md).

- The user-facing marketing website and documentation for Density, a design system for data-dense user interfaces.

- It is not the internal component-preview dashboard.

## Local preview

- Run `pnpm start` from this package to preview the site at `http://localhost:7210`.
- Its dev/build commands prepare the compiled root Density package first; restart a standalone preview after library changes.
- The website consumes public package exports rather than a library source alias.
- Run `pnpm dev` from the repository root to start the website and all internal module previews together, with automatic shared-package rebuilds.
- See `../README.md` for URLs and rebuild behavior.

## Site structure

- Uses Astro site

- Website-only UI pieces such as CTA blocks, breadcrumbs, and example cards live in `src/components/website`.

### Visual system

- The site follows the Density UI marketing design: a near-black page (`#0a0a0a`) in dark mode and an almost-white page in light mode, hairline borders, square corners, and full-bleed section backgrounds.
- All colors are CSS variables in `src/styles/tokens.css`; dark mode overrides them under `html[data-site-color-mode="dark"]`.
- Inter is the body and heading face, loaded from Google Fonts in `SiteLayout`.
- Marketing mono text (eyebrows and captions via `.www-eyebrow` and `.www-caption`, the marquee, stats values, and the Alpha label) uses Departure Mono through `--font-mono-display`, bundled locally from `src/assets/fonts/departure-mono` with its OFL license.
- It is a pixel font, so those sizes stay at multiples of 11px.
- Code blocks and docs code keep JetBrains Mono (`--font-mono`), also from Google Fonts.
- Display headings (`.www-heading-display`, and the hero via `.www-heading-gradient`) use tight tracking and a subtle top-to-bottom gradient fill: white to light gray in dark mode, near-black to dark gray in light mode.
- Page and section headings stay solid.
- Buttons are square. `.www-button` is the primary action (white in dark mode, black in light mode), `.www-button-secondary` is gray, and `.www-button-tertiary` is outlined on the page background. `.www-button-small` and `.www-button-large` set the 36px and 46px heights.
- Adjacent buttons in `.www-actions` join with no gap.
- `Section` takes a `background`: `plain`, `lighter`, `black`, `dots`, `brushed`, `glow`, `grid` (fades out toward the bottom), or `rules`. `rules` draws the former inset vertical rules and full-width horizontal rules and should be used sparingly; `showRules` is equivalent.
- Sections have no background or rules by default.
- The deprecated `surface="gray"` maps to `lighter`.
- A full call to action uses a centered heading, paragraph, and joined primary and tertiary buttons on the glow background.
- A minor call to action uses a smaller heading and keeps the compact layout used on the examples index.
- A featured call to action is a bordered card that fills its content area, with a "Custom support" eyebrow, left-aligned heading, subtitle, and primary action. A Density design editor screenshot with muted colors and a dark overlay forms its background; the card stays dark in both site appearances.
- `FeatureBlock` owns its full-bleed section.
- Its `layout` places the heading above, at the start, at the end, or centered over its content.
- Content is either a `Showcase` (a live `example` or a screenshot `image`) or any slotted content, such as the featured component grid or install block.
- `Showcase` frames a live example or image. `tilt` (`flat`, `subtle`, `strong`) leans it toward the copy with an extruded edge; tilted examples are inert and tilted images load eagerly. `bleed="side"` runs it past the screen edge away from the copy, and `fade="edge"` fades it toward that edge.
- Both flatten into the content width below 900px.
- Other marketing blocks: `LinkGrid` (hairline grid of linked cells, each with a title, optional caption tag, and optional description), `FeaturedComponentGrid` (a LinkGrid of built components with category tags and doc descriptions from the component index), `InstallBlock` (copyable code pane beside numbered steps and an optional command; not used on any page yet), `Stats` (large monospaced values with their labels underneath, such as "85 Components"; whole-number values count up from about half the first time the stats scroll into view, unless reduced motion is on, while assistive technology reads only the final value), `Testimonials` (quote cards), and `Marquee` (a scrolling mono strip with a transparent background, so it takes on whatever it sits on, that pauses on hover and becomes a hand-scrolled strip with reduced motion).
- Testimonials and FeaturedComponentGrid are not used on any page yet.
- Marketing comparisons use `ComparisonImages` for square-cornered screenshot pairs with product names and a centered versus badge, and `ComparisonTable` for descriptive rows with a highlighted product column and optional text links.
- Both components have working previews on `/components/` and adapt to narrow screens without widening the page.

- The navigation and footer use the same DINish Black wordmark, outlined as SVG paths in `logo-wordmark.svg`, with a plain mono Alpha label.
- The header wordmark is slightly smaller.
- Three other renderings are available via the `LOGO_VARIANT` const flag in `Logo.astro`:
  - The same wordmark as live DINish text.
  - A static SVG mark.
  - An animated pixel-tile version (a React SVG that builds the all-caps Density name from reusable 10×10 pixel glyph data, replaying a randomized tile appearance on hover or keyboard focus) that lives in `PixelLogo.tsx`.

- The site header stays at the top while scrolling on every screen size, over a gradient whose blur also fades out progressively, so there is no hard edge. The fade extends 30% below the header without changing its height or blocking page interactions.
- The wordmark sits at the start, primary links in the middle (one shared pill background slides behind the hovered or focused link and rests on the current section, fading out on pages outside the nav sections; it jumps instead of sliding with reduced motion), and an icon-only search button, a GitHub link to `sampl/density-ui`, and a primary "Join the waitlist" button to Contact at the end.
- The header GitHub icon, footer GitHub link, and theme CSS source caption are commented out until launch.
- Other sticky elements offset themselves by `--site-header-height`.
- The search button opens the documentation search palette.
- Its tooltip shows the Command-K shortcut on Mac and Ctrl-K elsewhere.
- The palette uses Density elevation and fades and scales in and out.
- Below 960px the primary links move into the hamburger menu beside search and GitHub; below 480px the header hides the waitlist button.
- The menu uses large, left-aligned primary website links and generous tap targets.
- The primary navigation links to Docs, Examples, Themes, Blog, and Pricing in that order.
- It highlights the current section on desktop and mobile, including when viewing a detail page.

- The footer puts the wordmark and tagline at the start of its top row and the appearance controls at the end.
- Generous responsive space above the whole footer separates its marquee from page content; short pages still keep the footer at the bottom of the viewport.
- The footer fills the screen width with side padding. Product, Docs, Components, Examples, Themes, and Compare to follow as six equal columns, becoming two rows of three at 900px and three rows of two at 420px.
- Components, Examples, and Themes each list their first five entries, then a "See all components…", "See all examples…", or "See all themes…" link.
- Product includes the social profile links, which open in new tabs.
- Compare to lists published marketing comparison pages by competitor name.
- Footer themes put dark palettes before light palettes, preserving catalog order within each group before selecting the first five.
- Footer navigation headings and links to full catalogs use tertiary text (`--subtle`).
- Item links use secondary text (`--muted`).
- All navigation links use primary text on hover or keyboard focus.
- The footer starts with a marquee linking every built component name to its docs page, with a middle dot between items, and ends with a centered copyright line in the body font.
- The marquee pauses on hover or keyboard focus; its duplicate copy is hidden from assistive technology and the tab order.
- The appearance picker is a website-only control (plain buttons, not a Density component) with monitor, moon, and sun icons for System, Dark, and Light.
- The choices are joined square buttons; the selected one uses the primary button style.
- The site defaults to Dark until a visitor picks another option.
- System follows changes to the device appearance.
- The browser remembers the choice across pages and reloads.
- An early bootstrap maps the preference to Modern light or dark on the site shell before its children render; body-level portals retain the library default.

- This package overrides the repo root `@/*` alias so Astro, TypeScript, and IDEs resolve imports from `www/src`.

## Pages

- **Homepage** (`/`) opens with the Hero on the grid background (a centered, upright "see it in action" link in the small monospace eyebrow style, with a straight down arrow that bobs on hover and scrolls to the example below): the headline on the left, the introduction, joined actions, and "Works with" with the agent logos centered under the actions on the right, and a live Trading terminal with an always-on loupe.
- Two feature blocks (dots, then plain) alternate copy and app screenshots that bleed off the screen edge and fade toward it.
- The design editor screenshot uses its dark theme in both website appearances.
- A Components section (lighter, hidden for now in a comment in `index.astro`) with a "Browse components ↗" link shows build-time stats: built components, published themes, color tokens in the theme catalog, and test cases counted across the repository's test files (`src/utils/repoStats.ts`).
- The theme comparison (dots) with its subtext and Explore all themes link, a link grid of every public example with its summary and a "See all examples ↗" link, an install section (lighter, hidden for now in a comment in `index.astro`) whose "Install Density" button links to Contact, and the closing call to action (glow) follow.
- **Website components** (`/components/`) shows working previews of Astro components used by the website, including every section background, button variant, and size, the wordmark, marketing sections with each FeatureBlock layout and Showcase tilt, bleed, and fade option, the newer marketing blocks, shared typography, and docs controls.
- Open it by direct URL.
- The site omits it from navigation and the sitemap and asks search engines to skip indexing it.
- **Comparisons** (`/compare/mantine/`, `/compare/mui-x/`) put a title and introduction above paired product screenshots and a table highlighting Density.
- Comparison pages show the homepage's interactive Trading terminal under "See Density in action", followed by the same full-size call to action as the homepage.
- License and pricing links and example links appear in their own comparison table rows.
- Marketing comparisons are independent Markdown or MDX entries with competitor details, accessible screenshots, descriptive table rows, and optional authored copy below the table.
- They do not use the Design System Index or Component Index; marketing copy can address the specific comparison without changing those registries.
- Set `draft: true` to exclude an entry from generated pages and the Compare to footer links.
- Competitor screenshots come from the official [Mantine homepage](https://mantine.dev/) and MUI's [Data Grid and sparkline example](https://mui.com/blog/mui-x-end-v6-features/); the MUI image is an example from that article, not a claim about the current release's appearance.
- Original image sources: [Mantine](https://mantine.dev/_next/static/media/new.087_kask-27-k.webp) and [MUI X](https://mui.com/static/blog/mui-x-end-v6-features/sparkline-datagrid.png).
- **Contact** (`/contact/`) centers its heading, body, and email action in a narrow column with generous responsive padding above and below.
- **Pricing** (`/pricing/`) uses the standard wide content sections for its centered heading, Open source, Pro, and Enterprise tiers, shared features, featured call to action for hands-on design support from Density's creator, FAQ, and closing call to action (Join the waitlist, See examples). The FAQ and call-to-action copy keep narrower reading widths.
- Open source comes first, then Pro and Enterprise. All three tier cards share one row from tablet widths and stack individually on small screens. Each card presents its name and description above its price and action; buttons align across each desktop row.
- Open source is Free and links to installation docs through "Install now". Pro is $199/year per seat, with 199 larger than the currency and billing text and the dollar sign aligned at the top, and links to Contact through "Get Pro".
- Open source permits non-commercial, open source projects; Pro includes a commercial license and uses the primary action style.
- Enterprise is for larger teams who need custom implementations and/or 10+ seats. It shows "Custom" in the same large price style as "Free" and links to Contact through a secondary "Contact" button.
- An "All plans include..." block below the tiers lists 80+ React components, 20+ example apps, Density core CSS, code linting, agent skills, and debug tools with their icons. Its custom label sits to the left of the feature grid on wide screens and centers above it on smaller screens. Feature text and icons use secondary color. It has its own website component preview.
- The featured call to action follows the shared features and links to Product Design for Startups with "Learn more".
- The pricing FAQ explains that the commercial license has no restrictions except reselling Density as a design system.
- The FAQ is built with `FaqAccordion` (`src/components/website/FaqAccordion.tsx`), a marketing-styled accordion built directly on `@base-ui/react` rather than the `density-ui/react` package's dense-UI `Accordion`.
- **Examples** (`/examples/`) lists compact IDE, trading terminal, AI chat, metrics dashboard, and Kanban board patterns.
- The index uses large application demos without debug or light/dark toggles.
- **Themes** (`/themes/`) opens directly on the theme picker and example preview, without a large page heading, in Density Modern dark.
- The theme list shows dark themes, then light themes, as one unlabeled list of pill-shaped options with no gaps; an option shows a background and border only when selected or hovered.
- The theme picker sits beside the preview on wide screens and scrolls horizontally above it on mobile.
- The footer opens the gallery with the linked theme selected.
- Previous theme URLs redirect to the gallery and preserve their chosen example.
- **Documentation** (`/docs/`) has Welcome, Tools, Components, and Advanced navigation, including a mobile current-page button that opens a side drawer with the same sidebar content (no filter; search lives in the site header) and a Cmd/Ctrl-K title-and-summary search palette from the shared header.
- Docs pages use link cards with optional embedded media, subtitles, body text, and icons for component previews and introduction links; previous/next navigation uses compact chevron links.
- **Introduction** (`/docs/`) is a short documentation landing page with links to What's in the box, Key concepts, Installation, and Configuration, in that order.
- **What's in the box** (`/docs/introduction/whats-in-the-box/`) explains the component library, AI tooling, advanced Density core, and full app examples, with a link to the examples gallery and an embedded Trading terminal.
- **Key concepts** (`/docs/introduction/key-concepts/`) introduces visual hierarchy and covers emphasis and depth together under Visual emphasis.
- It then shows size, clipping, color, data visualization, visual debug mode, property inheritance, and other common props.
- **Blog** (`/blog/`) contains draft and published long-form posts about dense user-interface design.
- The primary navigation links to Blog before Pricing.
- Every post requires an `image` (a local screenshot in `src/assets`) and `imageAlt` in its frontmatter; the index shows each post with that screenshot above its date, title, subtitle, and Read post link.
- The index labels itself with a small "Blog" heading only.
- **Installation** (`/docs/introduction/installation/`) walks users through downloading a verified GitHub Actions artifact, installing it, and checking their setup.
- **Configuration** (`/docs/introduction/configuration/`) explains scoped Density CSS property customization, links to the complete theme reference, and covers explicit built-in theme loading and complete-theme validation.
- Configuration documents the required neutral item fill for avatars, neutral badges, keyboard shortcuts, and default indicators, separately from container surfaces and depth.
- Interactive documentation examples use one palette picker, grouped Dark then Light, with ten public palettes on every host, including localhost.
- Every light palette except Density Modern light, plus Studio and Sculpted, stays hidden using draft visibility.
- Studio light, Studio, and Sculpted retain their [DRAFT] name markers.
- Drafts stay available as explicit defaults and direct theme URLs, but website pickers and footer links always omit them.
- An explicit hidden default retains its name without becoming a selectable choice.
- Documentation previews start in Density Modern unless they supply an explicit palette.
- Each preview keeps its selection independently.
- **Core CSS** (`/docs/advanced/`, Beta) shows how to build custom components with the attribute API and documents Density CSS attributes for color, depth, border, radius, shadow, emphasis, size, typography, clickable and typable field states, and contextual reveal behavior.
- **All components** (`/docs/components/`) lists built components alphabetically by display name, with compact, non-interactive previews that fit on mobile.
- The component index supplies membership, names, categories, aliases, and routes for the public catalog, as well as membership and names for the internal preview.
- Component docs provide card descriptions.
- The catalog uses the table-of-contents space for three cards per row on wide desktop screens.
- The **Tools** navigation category lists [Agents.md](/docs/tools/agents/), [Code review](/docs/tools/code-review/), [Coverage](/docs/tools/coverage/), [Linting](/docs/tools/code-checks/), [llms.txt](/docs/tools/llms-txt/), [MCP server](/docs/tools/mcp-server/), [Skills](/docs/tools/agent-skills/), and [Visual debug mode](/docs/tools/debugger/) in alphabetical order.
- Coverage and MCP server titles and navigation entries carry a coming soon badge.
- **Agents.md** and **Code review** provide copyable instructions for using the Density skill during UI edits and running its QA flow during review.
- **Skills** (`/docs/tools/agent-skills/`) documents direct installation from GitHub and the bundled copy.
- Every docs page shows a shared pill-shaped private-alpha notice below its category and page heading, before the body, with a subtle alert icon; the whole notice links to Contact.
- The notice and optional hero eyebrow share the website Alert background, pill radius, and border; the notice keeps body typography.

## Examples and previews

- Example list rows, including More examples on detail pages, use generated 1200×675 PNGs from `public/example-previews/`. They retain linked hover and keyboard-focus previews without mounting live example apps.
- Detail and inspection pages remain interactive and use the example's default palette.
- Each public example has a standalone preview that fills the browser viewport with the interactive app, using its default palette with debug off.
- The overflow menu in the example detail, theme gallery, and Trading terminal docs toolbars opens the displayed example in a new tab.
- Standalone previews request no indexing and stay out of the sitemap.
- Generate screenshots with `pnpm generate:example-previews` from the repository root; selected IDs and `--check` are supported. See `../previews/examples/README.md` for the workflow.
- Refresh screenshots frequently after visual changes; regeneration is not required after every edit. Secret screenshots stay outside website assets.

- The Components index uses compact, inert previews sized for its cards.
- Individual component pages use their own examples and Related previews.
- The Key concepts color demo compares the default, five named hues, and three status aliases in one table.
- Each row uses the same color for its swatch, avatar ring, badge, text, and chart.
- The Key concepts clipping table uses the same long label to compare wrapping, a hard edge, ellipsis, horizontal scrolling with a fade, and clipping with a fade.
- A second clipped preview uses a three-dot Read more button to reveal the full label.
- Table and DataTable document row activation and pointer hover.
- DataTable also documents controlled selection, raw-value sorting, automatic and explicit page sizing, internal and surrounding-container scrolling, semantic colors, custom row actions, and loading, empty, and error states.
- View documents explicit loading, empty, and error props; ErrorState and EmptyState are also standalone components with caller-owned actions.

- Button compares all nine appearance and emphasis combinations and explains when tertiary uses secondary styling.
- The internal Button preview also repeats the table for disabled and selected buttons.
- The Button docs also compare selected and unselected states in each combination using ToggleGroup.
- Toggle compares the shared appearances and emphasis tiers.
- Button and Select document `showChevron` with visible and hidden examples; their defaults are `false` and `true`, respectively.
- Breadcrumb documents text emphasis and decorative leading icons.

- Window documentation compares macOS and Windows controls, controlled maximize/restore, custom headers, centered toolbar slots, body padding, border, and depth.
- OS controls belong to Window rather than a standalone component.

- Example components live in `src/components/examples`, split into `styles` for raw Density CSS style demos and `components` for `density-ui/react` component docs.
- Component demos live in a kebab-case folder named for their documented component, while reusable chart data lives in `components/charts`.
- DropdownMenu documents actions, native links, nested menus, trigger and item icons, semantic colors, and placement.
- Its rows share visual conventions and slot names with ContextMenu and Command.
- List documents static rows, actions, links, keyboard navigation, and separate controls that can reveal on focus.
- The former ListItem docs URL redirects to List.
- Badge docs compare leading, trailing, both, and no icons in one example, with a separate accessible icon-only example.
- The internal preview also shows these patterns.
- Slot icons scale with the badge; a single slot without main content becomes circular unless dismissal is enabled.
- Avatar docs compare shared Density ring colors at a size that shows the gap between the avatar and the ring.
- Avatar docs also show upper-left and lower-right corner content, including status dots and icons, plus company logo images.
- DatePicker and TimePicker document native browser selection with controlled date and time strings, bounds, and shared field styling.
- ColorPicker documents native swatch selection, adjoining hex entry, normalization, and unfinished text drafts.
- Each picker compares appearance and emphasis.
- Checkbox, CheckboxGroup, RadioGroup, CheckboxCards, and RadioCards document wrapping subtitles below the main option text with smaller, lower-contrast styling.
- CheckboxCards and RadioCards document built-in titles and subtitles, custom content, optional indicators, row counts, gap, depth, size, and field wrappers.
- Their default indicators are hidden; the standard CheckboxGroup and RadioGroup pages link to these separate card components.
- Card examples use mutually exclusive built-in title/subtitle and custom content modes.
- Custom content includes icons and supplies its own layout and text styling so it is visibly distinct from the built-in treatment.
- CheckboxCards custom content places large icons above the text.
- Marquee documents continuous horizontal motion, speed in pixels per second, hover and focus pausing, and stationary horizontal scrolling for reduced motion.
- The internal preview compares slow, fast, and stopped speeds.
- ScrollArea orientation examples show optional short surface fades at overflowing edges.
- Each fade disappears at its endpoint, and its depth matches the surrounding preview surface.
- Zoom documents vertical and horizontal controls, an optional slider, and independently disabled buttons at the zoom limits.
- Canvas opens with a layer selector at the upper left and grouped zoom controls at the lower right of a dotted surface.
- Its overlay demo shows a button at all nine positions.
- CameraPreview documents inline captions, opt-in hover zoom, and caption slots for caller-owned status or actions.
- It appears in the component catalog and the internal preview.
- Examples use `View` for layout and surfaces.
- View docs cover equal grid columns, mixed tracks for centered bars, edge-aligned groups, automatic width, themed surfaces, scrolling, and a composed Close control.
- Key concepts uses focused examples of visual hierarchy, data visualization, inherited size and emphasis, semantic color, and seven signed depth levels.
- The visual debug mode example shows a heading and a test button.
- The property inheritance section compares the same Text, Button, and Toggle in three labeled emphasis scopes and lists example values for each property.
- The Other common props table links to component docs for rounding, spacing, borders, orientation, and start and end content.
- What's in the box keeps the component example, mixed component group, and custom CSS composition example, and embeds the responsive Trading terminal with debug and theme controls.
- Full app examples live in the sibling `examples` package and are imported by the site.
- The examples index and More examples lists share one example per row: a preview on the left and the name, description, and available comparison products in a right column occupying about 40% of the row.
- Each row has a top border, aligns its copy with the preview top, and uses the shared monospace eyebrow style for comparison products.
- Rows stack preview above copy on narrow screens and share responsive spacing. The homepage keeps its compact linked example cells.

- `www` is the public documentation surface.
- For an internal, exhaustive preview while changing `density-ui/react`, run `pnpm --dir previews/components dev` from the root; its Vite source is isolated in `previews/components/`.
- It provides a dedicated page for every built component, lists them alphabetically, and shows their representative finite variations.
- Open the Command palette from the preview header search button or with Cmd/Ctrl-K to jump between components.
- Accordion, Heading, Alert, Toast, and List slot examples show the same trailing content with and without leading icons, in both the gallery and copyable documentation examples.
- `examples` and the `density-ui/react` preview are internal development dashboards, not public destinations.

- Full app examples can be marked as secret in the examples registry.
- Public examples include the audio workstation (DAW), document editor, file browser, design editor, web browser, Browser DevTools, database administration, content dashboard, home automation, company wiki, Planting console, Mars rover, and Transit operations.
- Secret examples stay out of public navigation, the carousel, the examples index, and generated example routes and appear in the internal examples browser’s Secret group.

- Full app examples use the public `density-ui/react` chart, timeline, content, badge, and text components so their data displays, activity streams, rich text previews, and status labels share the same responsive, accessible, theme-aware behavior as component documentation.
- Use `Text` for app UI text, `Stat` for numeric values, and `Content` for long-form copy.
- Text and Stat offer opt-in animation with replay controls in their component docs; standalone animation components are not part of the catalog.
- Animation replay buttons fit their labels, with a large gap separating them from the animated content.

- Shared example previews can optionally set a minimum content width.
- Demos with a minimum content width scale down uniformly below it.
- Pointer interactions are controlled per preview.
- Full-app detail pages use a 16:9 frame and scale the complete app to fit on narrow screens, using the same minimum layout width as the homepage and cards.
- The Trading terminal docs embed grows with its content.
- On example detail pages, the toolbar, interactive app, and caption sit directly on the page background, with no surface or borders around them.
- The title, example, and More examples sections have no borders.
- Below each example caption, the same Previous and Next links as the docs follow the public alphabetical example order before More examples. The first and last examples omit the unavailable direction.
- Spacing around the headings sits within their sections, and content aligns through all three sections.
- Full-app example rows place static previews and copy directly on the page background.
- Each complete row is one link to the example detail page, including its image, copy, and whitespace.
- Hover underlines the title, and keyboard focus outlines the row. Screenshots remain unobscured.
- Component docs use a full-width, generously padded neutral `data-dn-depth="0"` surface without an extra layout surface around each component.
- The component catalog uses the same surface in a compact centered layout.
- Non-doc previews opt out with `showSurface={false}`.
- The homepage showcase and example cards own their 16:9 frames.
- Every full-app showcase fills its virtual frame before scaling, so the site can size and clip the display independently.
- Docs examples and individual example pages offer Debug mode in the overflow menu. It turns Density CSS diagnostics on for the page.
- Full-app example detail pages also offer Zoom in the overflow menu. It starts off.
- The circular loupe follows the pointer and shows a separately rendered, enlarged view of the example in its original state.
- Cards, detail pages, and standard full-app embeds open in each example’s default palette.
- Browser DevTools and Trading terminal open in Density Modern dark.
- Website appearance settings leave the previews in their own themes.
- Detail page controls override the preview for the current visit.
- The homepage theme slider shows the same IDE in Density Modern on the left and Acid on the right.
- It starts halfway across the frame.
- Hovering with a mouse or pen moves the divider directly; touch drags the scrubber, and the keyboard steps it.
- The reveal, divider, and scrubber stop together 26px from either edge, keeping the scrubber and its focus ring inside the frame.
- Both layers stay inert during comparison.
- The hero terminal and comparison scale down to a 720px rendered width.
- At narrower sizes the left edge stays visible and the right edge is clipped.
- Other example previews continue to fit their containers.
- The theme gallery previews any public example and opens with Trading terminal by default.
- Theme and example selections are shareable in the URL.
- Hovering over a theme previews it temporarily.
- Clicking a theme selects it.
- A caption below the preview opens the displayed theme's CSS source on GitHub in a new tab.
- Gallery selections use concrete palette IDs in the URL, with Modern dark as the default.
- Hovering temporarily previews another palette; selecting it commits the URL.
- The theme gallery’s hover loupe magnifies the selected example in its current theme and appearance.
- Preview controls remain interactive.
- Preview toolbar controls share a consistent height and have square corners.
- The Theme menu groups palettes by appearance, shows a check beside the selected theme, and affects only its preview.
- The square three-dot button opens the overflow menu and sits to the left of Theme when both are shown. Both menus support keyboard navigation and return focus to their trigger when dismissed with Escape.
- Individual example pages have a primary “Copy code” link with a copy icon in the toolbar.
- It currently opens Contact.
- Individual example descriptions use standard muted body text. Comparable product names stay in the monospace eyebrow style below the description, prefixed with “Compare to:”.
- The names come from the shared example descriptions and render in the initial HTML on detail pages and example list rows. Examples without comparison products omit this line.
- The Planting console detail page identifies its generated stills and credits the rear camera photo with source and license links.
- The Mars rover detail page credits its five archived images and links to their sources.
- Component docs examples keep their natural size.
- Preview content can shrink to its mobile container; wide tables scroll within the example instead of widening the page.
- Shared previews form a boundary for article styling: headings, links, lists, and tables inside a preview keep Density presentation while theme and size contexts still inherit.

## Component documentation

- Individual component pages put the page title and summary above Docs/API tabs, followed by a Related tab when useful relationships exist.
- Docs is the default panel and contains all examples and h2 sections; API contains only the props table without a heading.
- Component API tabs render generated `density-ui/react/component-api` metadata through `ComponentApiTable`.
- Metadata stays behind this separate public entrypoint so ordinary component imports do not load documentation assets.
- See also closes each component's Docs tab with linked comparison bullets from packaged component metadata.
- The Related tab shows the same components in authored order using the catalog's non-interactive preview cards and relationship descriptions.
- Both are hidden when no useful relationships exist.
- Relationships are authored separately in each direction and link only to components with documentation pages; the website resolves their routes without duplicating the copy.
- The page table of contents lists Docs h2s only.

- Component docs begin with the idiomatic simplest controlled example for the component.
- Each Density-owned prop then has its own focused example that shows every supported finite variation with literal JSX so examples remain easy to copy.
- Avoid mapping static prop-option arrays; write their literal component lists instead.
- Do not combine multiple props into generic Options examples; split those demos into named prop sections instead.
- Inherited native and Base UI props are documented as passthrough APIs rather than exhaustively demonstrated.
- Base UI component examples use the public single-component API only, with props such as `items`, `trigger`, `title`, `subtitle`, `children`, and `actions` instead of compound parts.
- Keep Views around component examples minimal: omit default props so the layout container does not distract from the showcased component.

- Field size examples cover the full size scale, inherited text/select/switch controls, and explicit child overrides; labels and supporting text keep their smaller hierarchy.
- Field documentation compares control-side and label-side hints, plus start- and end-aligned controls, in horizontal settings rows; errors remain below the control.

- Input-like component examples use local React state and the public controlled APIs so every demo remains interactive and easy to copy.
- Table and DataTable demonstrate top, middle, and bottom cell alignment beside multiline details. Table defaults to top; DataTable preserves its existing header alignment and centered body content when the option is omitted.

- InfoHover and Close use fixed low trigger padding.
- InfoHover docs use its built-in circled information trigger.
- Tooltip mode opens on hover or focus; popover mode opens on activation.
- Other overlay docs use an explicit consumer-owned React element trigger in every example.
- Ruler docs use focused examples for orientation, scale, tick spacing, offset, cursor tracking, and all seven depth surfaces.
- The internal gallery keeps the composed document canvas example.
- KeyboardShortcut docs cover individual keys and full shortcuts in one box, Mac and Windows modifiers, automatic platform detection, size, and emphasis.
- Triggers may be styled locally; Density overlay components never demonstrate or imply generated trigger markup.

- A custom trigger component must forward its ref and every received prop to its interactive DOM root, because Base UI supplies accessibility and interaction props through render composition.
- Use a literal DOM element when forwarding is not required.

- Component documentation and catalog display names use the exported PascalCase identifier, never a spaced or humanized title.

- Indicators provide decorative dot or swatch markers for compact status UI.
- Legends use those markers with concise series labels and optional secondary values for charts.

- Component examples should keep default form controls minimal, use clear interaction targets for context menus, and separate alternative orientations or variations vertically.
- Progress demos use partial determinate values with a single indeterminate example; depth surfaces provide both background and readable default text color.
- Progress, Slider, both meters, and Spinner share item-colored tracks and foreground emphasis for active fills, arcs, and slider thumbs.
- Emphasis follows its surrounding scope and defaults to primary; explicit meter colors remain intact.
- MeterLinear and MeterRadial document measurements separately from task Progress.
- MeterLinear examples show how fixed color thresholds reveal more of each band as the reading rises.
- MeterRadial and Avatar document matching physical sizes from 8px through 44px. Radial size captions stay outside the rings; larger center-content examples set their diameter explicitly.
- Progress, Slider, and both meters document independent 2px, 4px, and 6px thicknesses, defaulting to 2px. Tiny radial strokes cap at one quarter of the diameter to keep the center open.
- Examples cover horizontal and vertical bars, equal blocks, rings and partial arcs, optional value text, and overflow.
- Radial examples use Stat for custom numeric center content and a vertical Legend for stacked quantities.
- Scalar color examples use the theme’s chart palette.
- Stacked sections have small visual gaps.
- Partial arcs use a sweep angle and a symmetric bottom opening.
- Callers connect legends as accessible descriptions; neither meter generates a legend.
- Chart demos use deterministic generated data, with generators kept beside their examples so the data remains reproducible.
- Heatmap documentation uses a seven-row study grid for the default, color, and size examples and one row for the spark example.
- Both use fourteen columns.

- View examples distinguish grid track distribution from item alignment and show explicit scroll axes independently of layout direction.
- Style and View docs describe Density size and emphasis scopes: ancestor `data-dn-size` and `data-dn-emphasis` values apply to size-aware components and clickable or typable descendants in the same light DOM, while explicit child attributes override the scope.
- Ghost controls use a local appearance and inherit emphasis unless they set their own tier.
- Docs must call out that React portals and Shadow DOM form scope boundaries and show explicit override examples.

- Documentation code samples import raw example sources into the Astro `CodeBlock` component; do not use raw Markdown fenced code blocks.
- This keeps syntax highlighting, condensed overflow expansion, and copy behavior consistent with the rest of the docs.

## Documentation navigation

- The docs use an Astro content collection in `src/content/docs`.
- The website build generates `dist/llms.txt` and a Markdown reference beside each published component page.
- From the repo root, run `pnpm --dir www build`, then `pnpm --dir www exec astro preview` and open `/llms.txt` on the preview server.
- Docs pages render through a catch-all route with plain category headings styled as eyebrows for Welcome, Tools, Components, and Advanced.
- Introduction is the first Welcome child, All components is the first Components child, and Core CSS is the Advanced child. Their existing URLs stay unchanged.
- Tools has no index page; its former URL redirects to Skills.
- The shared docs and blog table of contents shows section links without a visible Contents label.
- Former Foundations URLs redirect to Key concepts and its Size, Color, and Visual emphasis sections using static HTML redirects.
- Docs may mark an entry as `comingSoon` to show a compact "Soon" badge in navigation and the full "Coming soon" badge beside a docs-page title.
- Page headings and sidebar links reuse the same status badge, with body typography and normal letter spacing independent of surrounding headings.
- Desktop docs nav stays sticky with the page content, and the docs layout drops secondary table-of-contents navigation before the main content gets squeezed on narrower screens.
- The docs sidebar and mobile drawer lists have no extra padding above or below their links.
- The shared header search uses the same built navigation entries with their content-collection titles, descriptions, URLs, sections, and optional component-index aliases; aliases affect matching only, so results continue to display their documentation title and summary.
- `src/data/componentIndex.json` is the authoritative component navigation source: it records built Density docs, planned components, optional aliases, and equivalent official external documentation URLs.
- Both desktop and mobile component navigation show only built entries, alphabetized by their documentation title.
- A comparison or backlog presentation is intentionally deferred until there is a dedicated docs experience for it.

- Docs are a subsection of the Density website, not a standalone documentation app.
- Keep docs inside the existing site shell so global navigation, light/dark handling, and page categories keep matching the rest of the website.
- Libraries like Starlight may be useful for individual documentation features, but should not own the overall docs routing, nav shell, theme controls, or sidebar model unless the whole site is intentionally redesigned around them.

- The root comparison page is generated from its own Design System Index.
- It is intentionally separate from the Component Index: comparison systems describe complete product offerings, while the Component Index tracks implementation-level component libraries and documentation coverage.
- It compares Density, MUI X, MUI, Ant Design, shadcn/ui, and Vanilla across design fit, data-heavy support, style-library support, cost, and updates.

## Blog

- The blog index and posts use the same framed section as other public pages, with a narrower reading column inside.
- The blog index centers its images, copy, and heading in a column capped at 720px, with responsive side gutters.
- Blog posts are Astro content-collection MDX entries.
- Their table of contents is visible on desktop and hidden on mobile.
- Set `draft: true` to keep a post out of the index and generated post pages.
- Published posts show metadata, author, and the shared docs table of contents.
- The footer’s Product section links to the blog index and Contact.
- Consulting links on blog and example pages open the Product Design for Startups services page in a new tab.

## React and deployment guardrails

- `www`, `@astrojs/react`, and linked React packages such as `density-ui/react` must stay on the same React and React DOM major version.
- Rendering a linked Base UI package resolved against a different React major can cause invalid hook call errors such as `Cannot read properties of null (reading 'useRef')`.

Keep the React SSR guardrails in `astro.config.mjs`:

- Keep Vite `resolve.dedupe` for `react` and `react-dom`.
- Keep linked ESM UI packages in `ssr.noExternal` so Vite can apply React dedupe during dev SSR.
- Do not add CommonJS shims such as `use-sync-external-store` to `ssr.noExternal`; Vite will inline them as ESM and fail with `module is not defined`.

- If invalid hook calls return, check `pnpm why react --filter density-website` and React version resolution before adding more packages to `ssr.noExternal`.

- The standalone Density UI repository owns this site.
- Configure Cloudflare Pages to build it from the `www` workspace root.

## Style

- The site should reflect our audience: technical.
- Docs should feel compact and readable, with smaller normal text, dense sidebar navigation, left-aligned tables separated by subtle horizontal rows, syntax-highlighted code blocks, and copy buttons for code examples.

- Global website styles are split by responsibility.
- `src/styles/tokens.css` owns site variables, `src/styles/reset.css` owns minimal browser-wide defaults, and `src/styles/classes.css` owns reusable website classes.
- Reusable global classes use the `www-` prefix.
- Bare element typography should stay out of global CSS; use explicit heading, body, or local scoped classes instead.
- Website headings and body text use the Inter and system font stack through separate tokens.
- Only the logo uses locally hosted [DINish v4.007](https://github.com/playbeing/dinish/releases/tag/v4.007).
- Article typography uses native CSS `@scope`, ending at shared preview boundaries.
- Inline docs and blog text links inherit the surrounding color with dotted underlines and use primary text color on hover or keyboard focus; keyboard focus also keeps a visible outline.
- Browsers must support `@scope`; there is no legacy fallback.

Visual inspiration:

- Better Auth

## Linting

- CheckboxCards and RadioCards examples reject statically visible interactive item content as a lint error.
- Review custom component internals and imported or dynamic content separately.

- Example code linting rejects hard-coded colors and font sizes so demos keep using Density tokens.
- Component demos also reject named custom style-object definitions; use `View`, component props, and composable Density attributes for supported layout and presentation.
- Literal local style props remain available for specialized geometry that Density does not model.
- Style demos and other website code can still use local site styling.

## Tests and checks

- `pnpm test` runs the website's data, documentation-search, pixel-logo, and lint-configuration tests with Vitest.
- `pnpm check` separately validates component documentation, interactive example wrappers, legacy Density attributes, and website interactions.
- With the website running at its local preview URL, run `node scripts/check-theme-first-paint.mjs` from this package to check early browser frames, delayed hydration, saved and system preferences, blocked storage, and independent preview palettes.

## Repository development

- The public website includes a theme gallery that previews each built-in theme with any public app example.
- Cloudflare publishes the documentation website on merges to `main`; GitHub Actions does not manage that deployment.

## TODO

### Later

- Replace the featured call to action's Density screenshot with a screenshot of a YouTube video playing, with muted colors, once the video is selected.

### Website component catalog omissions

- `SiteLayout` owns the full site shell and renders around the catalog.
- `SiteFooter` appears as the shared footer below the catalog.
- `SiteNav` appears as the shared header above the catalog.
- `SiteNavButton` appears in the shared header navigation.
- `SideNavLayout` arranges a full page around navigation and article content.
- `DocsLayout` owns the full documentation page shell.
- `BlogPostLayout` owns the full post layout and metadata.
- `DocsSidebar` depends on the documentation collection and current route.
- `DocsContent` passes authored documentation to the page renderer.
- `Prose` applies styles to long-form content.
- `ExampleRenderer` dispatches examples and runs inside the live previews.
- `ComponentGrid` showcases Density UI package components in the package documentation.
- `ComponentApiTable` renders Density UI package API metadata.
