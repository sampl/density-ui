# Density examples

- [Density UI](../README.md).

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- Full app examples for Density.
- These examples are React components that show how `density-ui/react` works in realistic product surfaces such as IDEs, trading terminals, chat apps, dashboards, and editors.
- The shared example descriptions can include an ordered list of comparable products for the website's individual example pages.
- Every example defaults to a built-in dark palette; Acid is available only as a picker choice.
- Previews start with this appearance, and the page hosting a preview can override it.
- Examples retain their palette families where a dark appearance is available; Settings and Mars rover use Density Modern.
- Audio workstation (DAW) opens in Dracula dark.
- The theme picker can override its appearance for the current preview.

## Local preview

- Run `pnpm --dir previews/examples dev` from the repository root to browse every example at `http://localhost:5174`.
- The preview dev and build commands prepare the compiled root Density package first; restart standalone previews after library changes rather than adding source aliases.
- Run `pnpm dev` from the repository root to start all module previews together, with automatic shared-package rebuilds.
- See `../README.md` for URLs and rebuild behavior.
- [Example preview](../previews/examples/README.md).

## Architecture

- Each example has its own folder in `src/apps/` containing its component, styles, app-specific helpers, tests, assets, and README.
- Shared helpers and styles stay directly in `src/apps/`; shared assets stay in `src/assets/`.
- The shared catalog lives in `src/`.
- The development browser, frame, styles, and their tests live in `../previews/examples/` and consume this package through its public exports.
- The website theme gallery loads app components through a dedicated public entry point.
- When an example becomes public, include it there so it can render in the gallery.
- Build full app examples as static UI showcases.
- Prioritize visual fidelity and illustrate workflows with realistic sample data and fixed application state.
- Preview browser controls can manage their own state.
- Keep normal Density component interaction feedback, including built-in animations.
- Show controls such as toggles with fixed controlled values.
- Use local state when the example demonstrates a complete interaction such as saving or canceling a row edit.
- Keep changes in the current preview session.
- Resizable panes are an exception.
- Drag a rail or focus it and use the arrow keys.
- Focused resize rails use a stronger themed border line instead of an accent outline, including during pointer drags; high contrast mode uses the system highlight color.
- Home and End move it to either limit.
- Each example remembers its pane sizes in the current browser across example switches and reloads.
- The layout fits saved sizes to the available space.
- Examples use public `density-ui/react` components and Density tokens so their data displays, activity streams, rich text previews, and status labels share the same responsive, accessible, theme-aware behavior as the component documentation.
- Use List for groups of row actions, links, and static items.
- The chat sidebar, settings categories, saved queries, and design pages support arrow navigation.
- Setup progress stays a static ordered list, and the IDE’s staging controls stay in the Tab order.
- Import bundled images with `?url` so they resolve to URL strings in both the Vite preview and the Astro website.
- File and folder artwork is shared by the IDE and file browser through one filename-based renderer.
- Existing assets remain in `src/assets/ide/`; recognized code extensions and special folder names retain their artwork, while other files use the generic document icon and other folders use the base folder icon.
- File rows, favorites, breadcrumbs, tabs, and previews keep their own icon sizes.
- Avatar samples share a fixed pool of 20 Unsplash portraits.
- The [portrait catalog](src/examplePortraits.ts) records the photographer and original photo page for each image.
- Use small thumbnails in rows and modestly larger versions in profiles, retaining initials as the fallback.
- Fictional employees can reuse the pool while keeping their assigned portrait stable.
- Human avatars across the examples use this catalog; pet portraits remain separate, and workspace initials and unassigned placeholders retain their original meaning.
- Use `Text` for app UI text, `Stat` for numeric presentation, and `Content` for long-form copy.
- Examples use React presentation props by default. The video editor demonstrates Density Core attributes on its editor-local components.
- Native semantic elements and unsupported presentation keep custom styles, including responsive grid tracks and inline text layouts.
- Use Density components and React props for supported layout, alignment, and spacing.
- Keep custom styles only where an equivalent is unavailable; the example READMEs and shared TODO inventory below track those remaining instances.
- The development browser uses Density attributes to scope the preview’s concrete theme.
- Put static custom styles in one sibling stylesheet per app and import it from the example.
- Keep rules used by multiple apps in shared stylesheets and preview shell styles with the preview.
- Keep values computed from example data or interaction state in the example.
- Use local CSS custom properties when they let the stylesheet define how those values are applied.
- Use View's column count for grids with a fixed number of equal tracks.
- Use row and column track lists for pane layouts that combine content-sized tracks with tracks that fill the available space.
- Keep styles for app-specific tracks and breakpoint overrides.
- Omit an item's zero minimum size when its parent tracks already allow it to shrink at every width.
- Use automatic width when the parent layout should size a View around its content.
- Set full height for a View that should fill a bounded parent.
- Use flex growth from content size when the pane should keep that size as its starting point.
- Use View's overflow props to clip a pane or let it scroll with native browser scrollbars.
- Use ScrollArea for custom scrollbars and edge fades.
- Use Zoom for map and canvas magnification, keeping any CanvasOverlay around the control and managing zoom bounds in the example.
- Use flex View for bars with content at the edges.
- Use Window’s header slots for centered window toolbars. In the DAW and video editor, the center group shifts only to avoid overlap. When space runs out, the toolbar scrolls while the window buttons stay fixed.
- Other centered bars use a grid View with a content-sized middle track and matching outer tracks.
- The examples share the track alignment and compact spacing in their app stylesheet.
- IDE uses the compact 12px radial context meter; AI Chat keeps its existing 20px context ring.
- AI Chat and Web Browser use button Tabs with pill rounding. AI Chat keeps content-width tabs; Web Browser uses equal widths capped at 11rem.
- Tabs keep normal padding inside each control without adding an outer list inset. Existing chrome supplies surrounding spacing; add a padded group only where button tabs would meet a pane or overlay edge.
- Rely on Density's reset, component sizing, inherited foregrounds, and layout defaults instead of repeating those styles in examples.
- Keep the custom dimensions and spacing needed by each application surface.
- Use one app root.
- Use Window when the example includes window chrome, as in the desktop browser and IDE, and View for an in-browser app, as in Stock Trading and Employee Directory.
- Keep inner layout, surface, and scroll containers where the app needs them.
- Paint each app root at depth 0, except the Web Browser window, which uses recessed chrome at depth −1.
- Use negative depths for inset surfaces and positive depths for raised surfaces within the example.
- The host sets the outer aspect ratio.
- The app fills a bounded frame when the host provides one and can grow with its content in an unbounded layout.
- Responsive layouts use the available example width, and media inside an app can keep its own aspect ratio.
- Status bar icons and labels inherit their parent panel's tertiary emphasis.

- Keep this package focused on full app examples.
- Use `pnpm --dir previews/components dev` from the root for the preferred internal gallery of Base UI component changes and finite prop/state variations; its Vite source is isolated in `previews/components/`.
- Its alphabetical component pages and Cmd/Ctrl-K Command palette make it the quickest way to inspect a component.
- `www` is the user-facing marketing and documentation site; its focused component and style examples support public documentation rather than replacing the internal gallery.

## Examples

- Secret examples remain available internally and outside public preview bundles.

- [Document editor](src/apps/document-editor/README.md).
- [File browser](src/apps/file-browser/README.md).
- [Election night](src/apps/election-night/README.md) (secret).
- [Language learning](src/apps/protolang/README.md) (secret).
- [Employee directory](src/apps/employee-directory/README.md) (secret).
- [Transit operations](src/apps/transit-operations/README.md).
- [Mars rover](src/apps/mars-rover/README.md).
- [Planting console](src/apps/agriculture-planting/README.md).
- [Map explorer](src/apps/map-explorer/README.md) (secret).
- [Precipitation dashboard](src/apps/precipitation-dashboard/README.md) (secret). A political base map, recent precipitation, and a five-day forecast for Atlanta.
- [Design editor](src/apps/design-editor/README.md).
- [AI chat](src/apps/ai-chat-app/README.md).
- [Content dashboard](src/apps/content-dashboard-cms/README.md) (secret).
- [DAW](src/apps/digital-audio-workstation/README.md). A simulated recording session with a timeline, mixer and track effects.
- [Company wiki](src/apps/company-wiki/README.md).
- [Database administration](src/apps/database-administration/README.md).
- [IDE](src/apps/code-editor-ide/README.md).
- [Kanban board](src/apps/kanban-board/README.md).
- [Home automation](src/apps/home-automation/README.md) (secret).
- [Metrics dashboard](src/apps/metrics-dashboard/README.md).
- [Onboarding wizard](src/apps/onboarding-wizard/README.md) (secret).
- [SaaS login](src/apps/saas-login/README.md) (secret).
- [Settings page](src/apps/settings-page/README.md) (secret).
- [Stock trading](src/apps/stock-trading-tool/README.md).
- [Video editor](src/apps/video-editor/README.md). An Iceland road-trip edit with a media bin, program monitor, and timeline.
- [Web browser](src/apps/web-browser/README.md).
- [Browser DevTools](src/apps/browser-devtools/README.md). A standalone developer tools workspace with an interactive Elements panel and static console drawer.

## Static previews

- Every example has a generated static screenshot for catalog previews. The public website uses these images in example list rows while detail pages stay interactive.
- Use the screenshot workflow in `../previews/examples/README.md` to refresh all or selected examples. Refresh frequently after visual changes; it is not required after every edit. Secret screenshots stay outside the public website.

## Charts

- Chart data is deterministic synthetic data generated by `pnpm generate:chart-data`.
- The generator uses stable seeds and writes committed JSON data files, so docs, tests, and every local run render the same values without browser-time random generation.

- The generation script pre-generates 240-point primary series for Aster Labs price and volume, requests, and P95 latency, plus a unique 24-point sparkline for every Trading watch-list ticker.
- Scientific chart data is generated by the same script.
- Run the command after changing generator behavior or its source parameters, then commit the refreshed JSON.
- Builds and example runs consume the committed files; they do not regenerate them.

- The full-size area, bar, and histogram charts opt into their component entrance animations so the examples demonstrate the chart motion APIs without animating repeated ticker sparklines.

## Code checks

- `pnpm test` runs every Examples test with Vitest. `pnpm check` runs the package type check and linting separately from the test suite.

- Catalog and rendered-markup tests import examples through Vitest’s module pipeline without starting a separate Vite server.
- `pnpm lint` imports the public Density CSS and Base UI lint plugins.
- `pnpm lint:css` errors on custom CSS blocks and token violations without a scoped exception; `pnpm lint` includes this check.
- `pnpm lint:css:audit` shows all CSS violations as warnings, including explained exceptions. Unexplained and unnecessary suppressions remain errors in both checks.
- CheckboxCards and RadioCards reject statically visible interactive item content as a lint error.
- Review custom component internals and imported or dynamic content separately.
- When an example needs a style that Density cannot express, raise the proposed exception or shared component change with the project owner.
- Leave the lint finding visible until the owner approves an exception.
- Density lint checks flag literal colors and font sizes in inline styles and example stylesheets.
- Stylesheets can use local custom properties for runtime values.
- Base UI warns about uncontrolled interactive props.
- Regression tests check that React component examples use presentation props. The video editor uses the Core CSS API directly.

- Examples also add checks that keep these full product surfaces from recreating the design system. JavaScript and TypeScript checks warn; unsuppressed stylesheet violations error:
  - Avoid custom style objects, raw JSX style props, direct DOM style writes (including custom-property setters), embedded style elements, and custom CSS blocks. The checks cover example entry files and helpers in JavaScript and TypeScript, including JSX and TSX, and their stylesheets. The development browser and frame live in the separate preview package; tests are outside these example-specific checks.
  - Use `View` instead of layout HTML elements (`div`, `section`, `main`, `header`, `footer`, `article`, `aside`, and `nav`).
- Start with a public Density API.
- If a reusable need has no equivalent, discuss a component or presentation option with the project owner.
- The shared resize helper owns example pane sizing and persistence.
- Any raw styling it needs follows the same exception rules.
- Suppress only explicitly approved exceptions.
- Scope the lint comment to the reported line and explain the example-specific need in your own words.
- Authored SVG maps, code-editor syntax, editorial typography, and bounded responsive workspaces keep explained exceptions where Density has no equivalent presentation API.
- Existing examples remain in scope so warnings show where Density component or presentation APIs could replace custom styling.

## Repository development

- Full app examples share a small, fixed Unsplash avatar pool with credited photo sources, small row thumbnails, and larger profile variants.
- Fictional records keep their assigned portrait across sorting and selection; the shared catalog stays in the examples package.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **AI chat and web browser**.
- Shared tab strip insets and tint.

- **Map explorer and design editor**.
- Shell grids, bounded canvas dimensions, map marker positioning, design frame placement, and schematic scene geometry.
