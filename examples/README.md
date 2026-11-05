# Density examples

- Full app examples for Density.
- These examples are React components that show how `density-ui/react` works in realistic product surfaces such as IDEs, trading terminals, chat apps, dashboards, and editors.
- The shared example descriptions can include an ordered list of comparable products for the website's individual example pages.

## Local preview

- Run `pnpm start` from this package to browse every example on its own dev site. The dev and build commands prepare the compiled root Density package first; rebuild it after library changes rather than adding source aliases.
- This internal development dashboard is for checking complete product examples only, not individual component changes or styles.
- At widths of 1300px and above, choose an example from the sidebar. Below 1300px, use the top-bar example picker. Both controls share the selected example and group examples under the same Public and Secret headings.
- Dark mode and Theme apply to the selected preview. Debug mode enables Density’s visual diagnostics across the preview page.
- The preview wraps the selected example's natural dimensions with 2rem of padding on every side. Examples retain their own aspect ratios and fill the available width; the page scrolls when needed.

## Architecture

- Build full app examples as static UI showcases. Prioritize visual fidelity and illustrate workflows with realistic sample data and fixed application state. Preview browser controls can manage their own state.
- Keep normal Density component interaction feedback, including built-in animations. Show controls such as toggles with fixed controlled values. Use local state when the example demonstrates a complete interaction such as saving or canceling a row edit. Keep changes in the current preview session.
- Examples use public `density-ui/react` components and Density tokens so their data displays, activity streams, rich text previews, and status labels share the same responsive, accessible, theme-aware behavior as the component documentation.
- Use `Text` for app UI text, `Stat` for numeric presentation, and `Content` for long-form copy.
- All examples use React presentation props instead of authored Density CSS attributes. Native semantic elements and unsupported presentation keep custom styles, including grid layouts on panels and inline text layouts.
- Use Density components and React props for supported layout, alignment, and spacing. Keep custom styles only where an equivalent is unavailable; the TODO inventory below tracks those remaining instances. The development browser uses Density attributes to scope the preview’s theme and color mode.
- Rely on Density's reset, component sizing, inherited foregrounds, and layout defaults instead of repeating those styles in examples. Keep the custom dimensions and spacing needed by each application surface.
- Every example uses a bordered, padding-free parent panel, with nested panels defining its application surfaces and bounded scrolling for navigation areas, lists, and transcripts.
- Status bar icons and labels inherit their parent panel's `ghost-tertiary` color.

- Keep this package focused on full app examples.
- Use `pnpm --dir preview dev` from the root for the preferred internal gallery of Base UI component changes and finite prop/state variations; its Vite source is isolated in `preview/`.
- Its alphabetical component pages and Cmd/Ctrl-K Command palette make it the quickest way to inspect a component.
- `www` is the user-facing marketing and documentation site; its focused component and style examples support public documentation rather than replacing the internal gallery.

## Examples

- **Map explorer** (secret). A static Google Maps-inspired layout with docked saved places, a fictional waterfront street map, and floating search, layers, location, compass, scale, zoom, and 3D controls.
  - The sidebar has underlined Saved and Recent tabs, a plus button for a new route, and a timeline of nine saved places with a name, category, details, and a status badge.
  - Density theme colors distinguish land, water, streets, buildings, parks, and place markers. The selected route uses the theme's map location color.
  - Rectangular piers extend from the water into the land, with the shoreline covering their inner ends.
  - The layer picker sits at the upper left, search at the upper right, and the transparent scale at the lower left. A padded toolbar at the bottom center groups the pointer, grab, and pen tools.
  - At the lower right, the compass sits above the current-location button, zoom controls, and 3D button. A vertical slider with a uniform rail sits between the zoom-in and zoom-out buttons. The map uses a large, pulsing location dot with a wide accuracy area. The button uses a smaller, steady dot. Both use the standard location-dot color.
- **Design editor**: A static Figma-inspired workspace with full-width sidebar panels separated by dividers. The file name and draft status share a left edge beside the Studio logo. Pages, Layers, and Assets each have a scroll area. Every page has a dot, with a quieter color for inactive pages. Pages has search and add controls, Layers has collapse and add controls, and its tree branches use frame, image, and folder icons. Sample layers have trailing lock buttons. Assets lists illustration parts without subtitles. The inspector pairs a small photo avatar with Share and Publish above position, layout and resizing, appearance, fill, stroke, effects, and export. Fill and stroke show a visibility control, color swatch and value, and a remove action. The stroke width uses a number field set to 1 with a px suffix. Position, dimensions, and opacity place their labels beside the controls. Export shows two PNG presets with format and scale dropdowns and a remove action for each. Position and dimensions show px after the number, and opacity shows % after the number. Resizing shows icon toggles with Fixed size selected. A single labeled frame on the dotted canvas shows a layered alpine illustration with the mountain ridge reflected in the lake. The canvas keeps its frame inset and the workspace stacks on narrow previews.

- **AI chat**: Searchable workspace navigation, a long scrolling transcript, fading overlaid composer, and a static notebook preview under a rounded document tab and new-tab button. An icon in the chat header shows where to share the conversation. Density spacing separates the search field and each chat group; labels and rows within a group remain contiguous. Composer controls start with attachment, then environment, branch, and model pickers, wrapping as space narrows. Environment defaults to Local and can switch to Cloud with a matching icon; this selection is local preview state without execution or persistence. All three pickers use ghost-tertiary emphasis, and the model list represents public offerings from Anthropic, OpenAI, and Google.
- **Content dashboard**: An editorial CMS with matching search and add controls, a spaced article list, and independently scrolling editor and preview bodies below fixed headers. The central form uses medium-sized text fields.
- **DAW**: An audio workstation with transport controls, tracks, effects chain, and a full-width technical session status bar.
- **Company wiki**: A static company handbook with a sidebar toggle and unread notifications in the sidebar header. The sidebar shows two favorite pages above a nested page tree, with matching emoji icons for pages in both sections. Tree rows omit chevron space, so their emoji align by depth. The account footer shows an avatar, Calendar, Help, and Settings. The page toolbar shows breadcrumbs, recent edit status, and illustrative Edit, Share, Favorite, and More actions. The onboarding guide scrolls below the toolbar inside a 16:9 desktop frame. On narrow previews, the sidebar stacks above the article.
- **Database administration**: A database workspace with an independently scrolling schema tree, saved queries with activity dots, and compact query rows with decorative grab handles and nested AND conditions. The icon rail spans the full height. To its right, the breadcrumb bar runs above the workspace and shows fixed workspace, database, and environment selectors with icons in the triggers and menus and an account avatar at the far right. The Customers panel fits its ten sample rows and centered pagination, and the query builder fills the remaining height. The Row panel edits the selected sample customer locally. Its padded fields scroll above the bottom action row. Save updates the table, and Cancel restores the last saved values.
- **IDE**: A code workspace with independently scrolling files, changes, and commit-history accordion sections, editor tabs, terminal, and agent chat. The editor tabs scroll horizontally while their actions stay fixed on the right. The agent transcript has internal padding and independent scrolling above its composer, which pairs a ghost-tertiary model picker with a primary send button. Terminal action icons use ghost-secondary emphasis. Live collab and Connect sit at the right of the status bar beside notifications.
- **Kanban board** (secret): A static engineering workspace with spaced sidebar groups and 43 issues from four sample projects. The cycle and issue summary badges sit below the title, with Share, Export, and More actions on the right. A rounded toolbar illustrates project, issue type, priority, and assignee filters using ghost-secondary selects. Four workflow columns show issue counts and scroll their card stacks independently. Cards show monospaced issue IDs, priority, assignees, discussion counts, and story points. Column footers total issues and points.
- **Home automation**: A 16:9 smart home overview with sidebar categories, hourly indoor and outdoor climate and energy trends, and eight favorite lights with fixed switch states.
  - The Rooms floor plan and simulated occupants share a fixed, enlarged scene that keeps its proportions and crops at the canvas edges. The rooms use the same surface color as the other widgets. The zoom buttons are illustrative.
  - Now playing gives the photographic album cover available height while keeping the fixed playback and volume controls beside it.
  - Weather anchors the temperature forecast and hourly precipitation bars at the bottom of the card.
  - The status bar starts with the system status badge and ends with gray CPU, memory, and network sparklines.
  <!-- cspell:ignore Aiony Haust Jurica Koletić -->
  - Floor plan portraits from Unsplash by [Aiony Haust](https://unsplash.com/photos/woman-wearing-black-crew-neck-shirt-3TLl_97HNJo), [Joseph Gonzalez](https://unsplash.com/photos/man-wearing-white-v-neck-shirt-iFgRcqHznqg), [Jurica Koletić](https://unsplash.com/photos/man-wearing-henley-top-portrait-7YVZYZeITc8), and [Victor G](https://unsplash.com/photos/golden-retriever-x5oPmHmY3kQ).
- **Metrics dashboard**: Icon-led operational navigation, time-range controls, compact request and latency distribution charts, a P95 latency comparison by service, a segmented network utilization dial, stacked disk storage with a matching chart-color legend, alerts, and service health.
- **Onboarding wizard** (secret): A workspace setup screen with a borderless branded top bar, account avatar, subdued copyright footer, and a wide rounded depth 1 panel against a depth 2 page. A sidebar shows two completed steps and two upcoming steps around the current third step.
  - Seven medium CheckboxCards options use custom content with large icons above explicitly styled workspace goals and hidden indicators. Goals toggle independently using local preview state, starting with Manage projects and Share knowledge selected. Previous and Next remain illustrative.
  - Choices fill two columns. On narrow previews, the steps stack above the form and the choices switch to one column.
- **SaaS login** (secret). A split screen for the fictional Northstar workspace. The login pane places the compass logo above a centered email and password form with a two-column social sign-in grid, a full-width single sign-on button, account links, and a legal footer. Generous spacing separates the sign-in sections. A separate depth 2 pane shows an activity chart and centered, fixed pagination directly on the surface. The panes stack on narrow previews.
- **Settings page** (secret): A static SaaS settings surface with a vertically centered Settings heading and back arrow, a larger illustrative search with secondary emphasis, and General, Members, Notifications, Security, and Billing sidebar categories with larger navigation controls. A centered, width-limited General section shows profile, workspace, language, time zone, and notification preferences, grouped into Profile, Workspace, and Preferences surfaces at depth 2 against a depth 1 main background, creating slightly lighter sections in dark mode. The cards omit section titles and descriptions, keeping only the General introduction. Generous spacing separates the cards, and spaced horizontal separators divide the rows inside each card; each setting uses a horizontal Field with its label and optional hint on the left and a content-sized, end-aligned control on the right; text inputs and selects use secondary emphasis; controls are illustrative, with no navigation, editing, saving, or persistence.
- **Stock trading**: A looping stock ticker above the toolbar shows the watch list’s fictional symbols, prices, and signed changes at 40 pixels per second, pausing on hover or keyboard focus. Reduced motion shows a stationary, horizontally scrollable strip. A two-column trading terminal with a padded, scrolling watch list table for symbols, companies, prices, deterministic sparklines, and signed percentage changes. Aster Labs price and volume charts sit above an order ticket with side-by-side date and quantity fields and a market news card. Both widgets use the same border, and the ticket extends to the status bar. Narrow previews stack the workspace columns, and the two widgets stack when space is tighter.
- **Video editor**: A media browser with folders and type controls, asset grid, preview transport, and editing timeline.
- **Web browser**: A static macOS browser window with rounded tabs, a close button on the active tab, a new-tab button beside the tabs, a profile avatar at the right edge, navigation controls, a centered address bar with a width limit, and a right-aligned group for Pin, Plugins, Meter, and the browser menu. At narrow widths, the address bar sits on its own row. The new tab page opens with a centered heading and search field and separates favorites and recent pages with generous spacing. Favorites show GitHub, Gmail, AP News, and NYC 311 with their official favicons. Recent pages show a title in secondary text, a site icon, and the visit time.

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

- `pnpm lint` imports the public Density CSS and Base UI lint plugins.
- CheckboxCards and RadioCards reject statically visible interactive item content as a lint error. Review custom component internals and imported or dynamic content separately.
- Examples should pass the public Density linters and related checks. If an example can’t pass a check, discuss it with the project owner before proceeding. Agree on an explicit exception, a fix using existing Density components, or an extension to Density that supports the example’s use case.
- Density CSS rejects literal color and text-size tokens, while Base UI warns about uncontrolled interactive props. Regression tests prevent authored Density CSS attributes in the examples while allowing components to emit them internally.

- Examples also add warning-only checks that keep these full product surfaces from recreating the design system:
  - Do not define custom style objects or pass raw `style` props.
  - Use `Panel` instead of layout HTML elements (`div`, `section`, `main`, `header`, `footer`, `article`, `aside`, and `nav`).
- Existing examples are intentionally included so the warnings show where they still need Density component or presentation APIs.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Map explorer and design editor**. Shell grids, bounded canvas dimensions, map marker positioning, design frame placement, and schematic scene geometry.

- **AI chat**: Shell columns, aspect ratio, and horizontal overflow; sidebar sizing and layering; navigation flex fill and shrink limits; sidebar divider color and chat-item indentation; chat and notebook pane grids, sizing, scrolling, and notebook border; notebook copy spacing; message viewport sizing and centered transcript spacing; composer overlay positioning, fade size, centered width, and padding; inline picker-label display.
- **Content dashboard**: Shell dimensions and overflow; workspace columns; toolbar and sidebar borders; article-sidebar sizing and header padding; search-field fill and sizing; article-list alignment and shrink limit; editor scroll bounds and header spacing; action columns and auto margin; form padding; textarea heights and resize behavior; file-input font and color; preview-pane dimensions and scroll bounds, header padding and border, article alignment and padding, and image crop, dimensions, and border.
- **DAW**: Shell rows and dimensions; workspace columns and overflow; track-list alignment and shrink limit; track-row columns, height, padding, and borders; track-identity shrink limit; timeline dimensions; clip-lane height, padding, and border; clip widths, padding, display, and custom colors; mixer columns and dimensions; channel alignment, padding, and borders; meter dimensions, dynamic fill heights, and colors; effects-panel columns and shrink limit; effects-header alignment; effects-stack columns and shrink limit; effect-card shrink limit; status-cluster content width and shrink limit.
- **Company wiki**. Frame ratio, responsive workspace tracks, scroll bounds, dividers, sidebar action grouping and notification dot positioning, and article insets, icon sizing, and spacing.
- **Database administration**: Shell rows, aspect ratio, minimum height, and clipping; top bar divider, overflow, and breadcrumb spacing; workspace columns and overflow; global-navigation border; sidebar rows, dimensions, and clipping; schema-tree padding; main-area surface and rows; query-panel clipping and vertical padding; query-builder rows and height; query-body vertical padding; query-row surfaces, borders, radius, columns, and padding; nested-condition guides and spacing; saved-query activity colors; results-panel sizing and clipping; results-header border and padding; customer table scrolling and single-line cells; pagination width; inspector grid, dimensions, clipping, and form scrolling.
- **IDE**: Shell rows, aspect ratio, dimensions, and clipping; toolbar border, project-button margin, and search sizing; workspace columns and overflow; sidebar rows and dimensions; navigation border and footer alignment; accordion padding and dynamic label padding; file-row alignment; editor rows and dimensions; tab-bar columns and border, and action flex sizing and padding; editor and terminal text typography, foreground, spacing, and line height; scroll-panel and viewport bounds; code-line columns and width; line-number spacing, color, alignment, and selection behavior; terminal rows, toolbar columns, padding, border, and action sizing; syntax, prompt, flag, and success colors; agent-pane rows and dimensions, header and composer borders, transcript scrolling.
- **Kanban board**: Sidebar width and border, board tracks and insets, scroll bounds, rounding, and compact icon sizing.
- **Metrics dashboard**: Shell rows, aspect ratio, dimensions, and clipping; toolbar border; control columns and right padding; workspace scrolling; main rows and dimensions; six-column metric layout; chart-grid rows, columns, dimensions, and shrink limits; left-chart placement and bounds, content alignment and shrink limit; resource-metric and alert-card placement and bounds; chart dimensions; alert-indicator foreground colors selected from severity.
- **SaaS login**. Responsive columns and insets, content widths, form and preview spacing, social sign-in columns, and pagination alignment.
- **Settings page**: Shell dimensions, horizontal overflow, content width, card spacing, and token-based section rounding and insets.
- **Onboarding wizard**: Shell height, panel columns and rounding, responsive insets, static step row styling, and checkbox card icon placement.
- **Stock trading**: Shell aspect ratio and dimensions, responsive workspace and widget grids, watch list scroll bounds and active row styling, sparkline width, chart sizing and header alignment, news clipping and fade positioning, and equal order action columns.
- **Video editor**: Media-button adjacent-depth context; preview-video width and aspect ratio; timeline-clip duration-weighted widths and categorical background colors. Existing comments explain why these instances require custom styles.
