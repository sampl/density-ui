# Density examples

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- Full app examples for Density.
- These examples are React components that show how `density-ui/react` works in realistic product surfaces such as IDEs, trading terminals, chat apps, dashboards, and editors.
- The shared example descriptions can include an ordered list of comparable products for the website's individual example pages.
- Each example defines one built-in palette. Previews start with this appearance, and the page hosting a preview can override it.
- Density Modern defaults to Dark for the IDE, database administration, Kanban board, Design editor, and Trading terminal; Light for the employee directory, company wiki, AI chat, and content dashboard.
- Audio workstation (DAW) opens in [DRAFT] Sculpted dark. The theme picker can override its appearance for the current preview.

## Local preview

- Run `pnpm --dir previews/examples dev` from the repository root to browse every example at `http://localhost:5174`. The preview dev and build commands prepare the compiled root Density package first; restart standalone previews after library changes rather than adding source aliases.
- Run `pnpm dev` from the repository root to start all module previews together, with automatic shared-package rebuilds. See `../README.md` for URLs and rebuild behavior.
- This internal development dashboard is for checking complete product examples only, not individual component changes or styles.
- At widths of 1300px and above, choose an example from the sidebar. Below 1300px, the example picker is the first toolbar control. Both controls share the selected example and group examples under the same Public and Secret headings.
- Link directly with `?example=<example-id>`, such as `?example=agriculture-planting` or `?example=mars-rover`. Both controls update the URL while preserving other query parameters and the fragment; refreshing and browser Back/Forward retain the URL's selection. Missing or unknown IDs show the first example. Secret examples support these internal links and remain excluded from the public website.
- The Example preview toolbar groups example selection and frame controls on the left. Theme and Debug sit on the right. The palette picker groups Light then Dark, retaining theme family order within each group. The toolbar, sidebar, and frame controls use Density Modern and follow the operating system appearance. Selecting a palette changes only the preview frame. Opening a different example loads its default palette, including when using the browser's Back and Forward buttons. Debug enables Density’s visual diagnostics across the preview page.
- Draft themes are marked [DRAFT] and appear in this development picker only on localhost or loopback addresses. Explicit defaults still render elsewhere, including Audio workstation’s Sculpted dark, and visitors can switch to a published palette. Website pickers omit drafts on every host.
- The top bar’s zoom dropdown changes the example’s layout width and zoom together so it fills the same preview width. For example, 50% gives the app twice the layout width. Resizable examples also keep the same displayed height.
- The preview opens at 66% zoom with a fitted 16:9 frame. Drag its right or bottom edge or its corner to change the dimensions, or use the keyboard on a resize handle. Switching examples keeps the current zoom and frame dimensions. Reset appears beside the zoom dropdown after changing zoom or resizing and restores the starting fit and 66% zoom. The preview scrolls when the frame exceeds the available space.

## Architecture

- Each example has its own folder in `src/apps/` containing its component, styles, app-specific helpers, tests, assets, and README. Shared helpers and styles stay directly in `src/apps/`; shared assets stay in `src/assets/`. The shared catalog lives in `src/`. The development browser, frame, styles, and their tests live in `../previews/examples/` and consume this package through its public exports.
- The website theme gallery loads app components through a dedicated public entry point. When an example becomes public, include it there so it can render in the gallery.
- Build full app examples as static UI showcases. Prioritize visual fidelity and illustrate workflows with realistic sample data and fixed application state. Preview browser controls can manage their own state.
- Keep normal Density component interaction feedback, including built-in animations. Show controls such as toggles with fixed controlled values. Use local state when the example demonstrates a complete interaction such as saving or canceling a row edit. Keep changes in the current preview session.
- Resizable panes are an exception. Drag a rail or focus it and use the arrow keys. Home and End move it to either limit. Each example remembers its pane sizes in the current browser across example switches and reloads. The layout fits saved sizes to the available space.
- Examples use public `density-ui/react` components and Density tokens so their data displays, activity streams, rich text previews, and status labels share the same responsive, accessible, theme-aware behavior as the component documentation.
- Use List for groups of row actions, links, and static items. The chat sidebar, settings categories, saved queries, and design pages support arrow navigation. Setup progress stays a static ordered list, and the IDE’s staging controls stay in the Tab order.
- Import bundled images with `?url` so they resolve to URL strings in both the Vite preview and the Astro website.
- File and folder artwork is shared by the IDE and file browser through one filename-based renderer. Existing assets remain in `src/assets/ide/`; recognized code extensions and special folder names retain their artwork, while other files use the generic document icon and other folders use the base folder icon. File rows, favorites, breadcrumbs, tabs, and previews keep their own icon sizes.
- Avatar samples share a fixed pool of 20 Unsplash portraits. The [portrait catalog](src/examplePortraits.ts) records the photographer and original photo page for each image. Use small thumbnails in rows and modestly larger versions in profiles, retaining initials as the fallback. Fictional employees can reuse the pool while keeping their assigned portrait stable. Human avatars across the examples use this catalog; pet portraits remain separate, and workspace initials and unassigned placeholders retain their original meaning.
- Use `Text` for app UI text, `Stat` for numeric presentation, and `Content` for long-form copy.
- All examples use React presentation props instead of authored Density CSS attributes. Native semantic elements and unsupported presentation keep custom styles, including responsive grid tracks and inline text layouts.
- Use Density components and React props for supported layout, alignment, and spacing. Keep custom styles only where an equivalent is unavailable; the example READMEs and shared TODO inventory below track those remaining instances. The development browser uses Density attributes to scope the preview’s concrete theme.
- Put static custom styles in one sibling stylesheet per app and import it from the example. Keep rules used by multiple apps in shared stylesheets and preview shell styles with the preview.
- Keep values computed from example data or interaction state in the example. Use local CSS custom properties when they let the stylesheet define how those values are applied.
- Use View's column count for grids with a fixed number of equal tracks. Use row and column track lists for pane layouts that combine content-sized tracks with tracks that fill the available space. Keep styles for app-specific tracks and breakpoint overrides. Omit an item's zero minimum size when its parent tracks already allow it to shrink at every width.
- Use automatic width when the parent layout should size a View around its content. Set full height for a View that should fill a bounded parent. Use flex growth from content size when the pane should keep that size as its starting point.
- Use View's overflow props to clip a pane or let it scroll with native browser scrollbars. Use ScrollArea for custom scrollbars and edge fades.
- Use Zoom for map and canvas magnification, keeping any CanvasOverlay around the control and managing zoom bounds in the example.
- Use flex View for bars with content at the edges. Centered bars use a grid View with a content-sized middle track and matching outer tracks. The examples share the track alignment and compact spacing in their app stylesheet.
- AI Chat and Web Browser use button Tabs with pill rounding and equal widths capped at 11rem.
- Rely on Density's reset, component sizing, inherited foregrounds, and layout defaults instead of repeating those styles in examples. Keep the custom dimensions and spacing needed by each application surface.
- Use one app root. Use Window when the example includes window chrome, as in the desktop browser and IDE, and View for an in-browser app, as in Stock Trading and Employee Directory. Keep inner layout, surface, and scroll containers where the app needs them.
- Paint each app root at depth 0. Use negative depths for inset surfaces and positive depths for raised surfaces within the example.
- The host sets the outer aspect ratio. The app fills a bounded frame when the host provides one and can grow with its content in an unbounded layout. Responsive layouts use the available example width, and media inside an app can keep its own aspect ratio.
- Status bar icons and labels inherit their parent panel's tertiary emphasis.

- Keep this package focused on full app examples.
- Use `pnpm --dir previews/components dev` from the root for the preferred internal gallery of Base UI component changes and finite prop/state variations; its Vite source is isolated in `previews/components/`.
- Its alphabetical component pages and Cmd/Ctrl-K Command palette make it the quickest way to inspect a component.
- `www` is the user-facing marketing and documentation site; its focused component and style examples support public documentation rather than replacing the internal gallery.

## Examples

- Secret examples remain available internally and outside public preview bundles.

- [Document editor](src/apps/document-editor/README.md).
- [File browser](src/apps/file-browser/README.md).
- [Election night](src/apps/election-night/README.md).
- [Language learning](src/apps/protolang/README.md) (secret).
- [Employee directory](src/apps/employee-directory/README.md).
- [Transit operations](src/apps/transit-operations/README.md).
- [Mars rover](src/apps/mars-rover/README.md).
- [Planting console](src/apps/agriculture-planting/README.md).
- [Map explorer](src/apps/map-explorer/README.md) (secret).
- [Design editor](src/apps/design-editor/README.md).
- [AI chat](src/apps/ai-chat-app/README.md).
- [Content dashboard](src/apps/content-dashboard-cms/README.md).
- [DAW](src/apps/digital-audio-workstation/README.md).
- [Company wiki](src/apps/company-wiki/README.md).
- [Database administration](src/apps/database-administration/README.md).
- [IDE](src/apps/code-editor-ide/README.md).
- [Kanban board](src/apps/kanban-board/README.md).
- [Home automation](src/apps/home-automation/README.md).
- [Metrics dashboard](src/apps/metrics-dashboard/README.md).
- [Onboarding wizard](src/apps/onboarding-wizard/README.md) (secret).
- [SaaS login](src/apps/saas-login/README.md) (secret).
- [Settings page](src/apps/settings-page/README.md) (secret).
- [Stock trading](src/apps/stock-trading-tool/README.md).
- [Video editor](src/apps/video-editor/README.md).
- [Web browser](src/apps/web-browser/README.md).

## Charts

- Chart data is deterministic synthetic data generated by `pnpm generate:chart-data`.
- The generator uses stable seeds and writes committed JSON data files, so docs, tests, and every local run render the same values without browser-time random generation.

- The generation script pre-generates 240-point primary series for Aster Labs price and volume, requests, and P95 latency, plus a unique 24-point sparkline for every Trading watch-list ticker.
- Scientific chart data is generated by the same script.
- Run the command after changing generator behavior or its source parameters, then commit the refreshed JSON.
- Builds and example runs consume the committed files; they do not regenerate them.

- The full-size area, bar, and histogram charts opt into their component entrance animations so the examples demonstrate the chart motion APIs without animating repeated ticker sparklines.

## Code checks

`pnpm test` runs every Examples test with Vitest. `pnpm check` runs the package type check and linting separately from the test suite.

- Catalog and rendered-markup tests import examples through Vitest’s module pipeline without starting a separate Vite server.
- `pnpm lint` imports the public Density CSS and Base UI lint plugins.
- CheckboxCards and RadioCards reject statically visible interactive item content as a lint error. Review custom component internals and imported or dynamic content separately.
- When an example needs a style that Density cannot express, raise the proposed exception or shared component change with the project owner. Leave the warning visible until the owner approves an exception.
- Density lint checks flag literal colors and font sizes in inline styles and example stylesheets. Stylesheets can use local custom properties for runtime values. Base UI warns about uncontrolled interactive props. Regression tests prevent authored Density CSS attributes in the examples while allowing components to emit them internally.

- Examples also add warning-only checks that keep these full product surfaces from recreating the design system:
  - Avoid custom style objects, raw JSX style props, direct DOM style writes, and custom CSS blocks. The checks cover example entry files and helpers in JavaScript and TypeScript, including JSX and TSX, and their stylesheets. The development browser and frame live in the separate preview package; tests are outside these example-specific checks.
  - Use `View` instead of layout HTML elements (`div`, `section`, `main`, `header`, `footer`, `article`, `aside`, and `nav`).
- Start with a public Density API. If a reusable need has no equivalent, discuss a component or presentation option with the project owner. The shared resize helper owns example pane sizing and persistence. Any raw styling it needs follows the same exception rules.
- Suppress only explicitly approved exceptions. Scope the lint comment to the reported line and explain the example-specific need in your own words.
- Existing examples remain in scope so warnings show where Density component or presentation APIs could replace custom styling.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **AI chat and web browser**. Shared tab strip insets and tint.

- **Map explorer and design editor**. Shell grids, bounded canvas dimensions, map marker positioning, design frame placement, and schematic scene geometry.
