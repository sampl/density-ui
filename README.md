# Density UI

Density provides CSS foundations and controlled React components for data-dense interfaces. One private, versioned `density-ui` archive contains compiled ESM, declarations, CSS, metadata, optional lint plugins, and a consumer skill. Registry publication is not required.

## Install a local snapshot

Sign in to GitHub with read access and download `density-alpha` from the latest successful [default-branch CI run](https://github.com/sampl/density-ui/actions/workflows/ci.yml?query=branch%3Amain+event%3Apush+is%3Asuccess) that has the artifact. Unzip it and follow the [installation guide](https://densityui.com/docs/introduction/installation/) to install the `.tgz` in your project.

React applications declare React and ReactDOM compatible with the package's peer ranges. Import the styles once at the application entry in this order:

```tsx
import "density-ui/core.css";
import "density-ui/themes.css";
import "density-ui/react.css";
import { useState } from "react";
import { Button, Input, View } from "density-ui/react";
import type { DensitySize } from "density-ui/core";

export function Search() {
  const [value, setValue] = useState("");
  return (
    <View>
      <Input value={value} onValueChange={setValue} />
      <Button onClick={() => setValue("")}>Clear</Button>
    </View>
  );
}
```

Core-only applications import `density-ui/core.css`, followed by `density-ui/themes.css` for every built-in theme or a chosen standalone theme. Core JavaScript imports do not load React, component code, browser globals, or lint tools. JavaScript imports never apply the global reset implicitly. Core CSS includes the normalize reset, shared mechanics, and primitives; `density-ui/themes.css` loads all built-in theme definitions separately. React CSS contains component anatomy styles. Check integration with existing global styles, nested theme scopes, and portals; size and emphasis do not inherit across portals.

Native links inside a Density theme or depth scope inherit the surrounding text color and keep their browser underline and focus indicator. Custom link styles can override the inherited color.

## Public modules

Use explicit entrypoints; there is no root component barrel.

- `density-ui/core`: attribute values and types.
- `density-ui/react`: components, props, chart types, and browser-safe helpers.
- `density-ui/react/component-api`: version-matching metadata, annotations, and adapters.
- `density-ui/theme`: concrete theme IDs, palette metadata, exact variable types, and declared contrast relationships.
- `density-ui/themes/density-{theme}.css`: standalone palettes for `modern`, `one-dark`, `solarized`, `gruvbox`, `dracula`, `catppuccin`, `nord`, and `studio`, each with `-light` and `-dark` suffixes; `density-acid-dark.css` supplies Acid dark, `density-redmond-95.css` supplies Redmond 95 light, and `density-sculpted-dark.css` supplies Sculpted dark.
- `density-ui/theme/validate`: non-rendering CSS theme validation; `density-theme-check` exposes the same checks as a CLI.
- `density-ui/core.css` and `density-ui/themes.css`: Core mechanics and all theme definitions. Import both in that order. React CSS is separate.
- `density-ui/eslint/core` and `density-ui/eslint/react`: optional ESLint plugins.
- `density-ui/stylelint`: optional Stylelint plugin.

The React ESLint rule `no-interactive-card-content` rejects nested controls in CheckboxCards and RadioCards item titles, subtitles, and custom content. Enable it as an error in consumer ESLint configurations. It follows inline content and local constants, including import aliases and namespaces. Custom component internals, imported content, and dynamic expressions require caller review.

Tool consumers install the compatible ESLint/Stylelint peer shown in `package.json`; applications do not need them. Metadata and tooling load only through their own entrypoints and can run in Node without a DOM or CSS loader.

- The package ships compiled ESM and declarations; consumers do not compile Density's TypeScript source. Only the explicit public exports are supported, not arbitrary source or distribution paths.
- React and ReactDOM are compatible optional peers and use the consuming application's instance. Base UI, Motion, React Aria Components, TanStack Table, and D3 remain external runtime dependencies. Core-only installation can therefore download React-related dependencies even though importing or bundling core does not use them.
- Build tools stay development-only. D3 declarations belong in consumer dependencies only if the public declaration graph requires them; isolated consumer checks currently pass without separately installing them.

## Theme authoring and validation

- Each theme supplies one complete palette, selected by its concrete theme ID. Modern light is the default when no theme is supplied. Explicit root themes and nested palettes use local tokens, native color schemes, semantic defaults, and shadows independently of stylesheet order. Applications own System, Light, and Dark preferences and map them to concrete IDs. Nested palettes retain inherited text emphasis and resolve its colors locally. Ghost controls and badges also resolve inherited tiers locally; primary controls retain their authored state foregrounds. Plain theme wrappers preserve the surrounding painted surface; an explicit depth selects a surface from the local palette.
- Acid is dark-only and keeps `density-acid-dark`. Its former light variant has been removed; import the dark stylesheet when using Acid.
- Load `themes.css` for all 19 palettes or a matching standalone stylesheet for one palette. Runtime switching needs all selectable palettes loaded before first paint. Static HTML and SSR with server-readable preferences render the concrete ID initially; CSR and browser-only preferences resolve synchronously before the loading shell paints. Hydrated UI adopts that selection. Without scripts, the authored HTML palette remains the fallback; no automatic System resolver is provided.
- Built-in theme metadata includes each theme’s singular `colorMode` (`light` or `dark`). Redmond 95 is light-only: select it with `data-dn-theme="density-redmond-95"`. Its neutral gray surfaces, square corners, gray controls and selection with black text, white fields, navy focus and chart accents, and crisp surface shadows recall Windows 95 within the existing token contract; controls retain Density’s anatomy rather than reproducing beveled edges or historical window chrome.
- Studio light and dark use solid gray surfaces, inset wells, and crisp raised edges. Sculpted dark uses stronger shadows for a more pronounced molded finish. These three themes reserve gradients for filled clickables; Views and fields use solid fills. Filled clickables rise at rest and recess when pressed or selected; fields retain inset edges. Optional image variables still support surface and field gradients in custom themes. Outline and ghost controls retain their existing treatments.
- Studio light, Studio dark, and Sculpted dark are labeled `[DRAFT]`. Website pickers omit drafts on every host. Development preview pickers show them only on `localhost` (including `localhost.`), `127.0.0.1`, or IPv6 loopback `::1`. Explicit theme IDs and application defaults remain usable on every host, including published examples.
- Author complete, independently loadable palettes in CSS. Each theme must provide every required value. Each palette supplies red, yellow, green, blue, and purple hue inputs. Shared rules derive foregrounds, backgrounds, borders, and interaction states from these inputs. Scoped application overrides remain supported by CSS, but partial-override validation is not available yet.
- Density’s `destructive`, `warning`, and `success` colors default to `red`, `yellow`, and `green`, respectively. These defaults resolve against the named hues at the theme boundary. Set `--dn-color-destructive`, `--dn-color-warning`, or `--dn-color-success` in an appearance to override that role. Categorical charts use the named hues in the order blue, purple, green, yellow, and red.
- Enabled ghost, outline, and secondary control foregrounds default to the theme text color. Filled primary controls default to inverted text. Set a foreground explicitly for a state that needs a different color. Redmond 95 uses regular text for its gray primary controls.
- Chart axes, gridlines, and labels default to the strong border, border, and secondary text colors. Negative and positive chart colors default to destructive and success. Set any chart color explicitly to override its default.
- The map compass north marker defaults to red and the location indicator defaults to blue. Density Modern inherits both defaults in light and dark. A theme can override either map color independently.
- Depth selects one of five absolute surfaces from `-2` to `2`, including its color and optional gradient, edge shadows, and outer elevation. Zero paints the base, negative levels are recessed, and positive levels are raised. Themes choose the tones and can reuse colors at the extremes. An unpainted wrapper leaves the surrounding surface visible, and an explicit depth stays the same wherever it is nested. Depth changes appearance without changing layout dimensions. Text emphasis is separate.
- Effect variables are optional and reset at each theme boundary, so existing palettes stay flat and nested palettes do not inherit another theme’s finish. Background images default to `none`; composable shadow lists use `0 0 0 0 transparent` as their neutral value. Use the same transparent-zero value for an unused size shadow when combining it with surface edges; existing size shadows may retain `none` in flat themes. Explicit `data-dn-shadow` replaces the outer elevation while preserving the surface edges; `data-dn-shadow="none"` clears all shadows.
- Each palette supplies an item fill for compact objects and neutral tracks within a surface. Avatars, neutral badges, keyboard shortcuts, default indicators, checkbox boxes, radio circles, and progress, meter, slider, and spinner tracks use this fill; containers and popups retain their surface colors. Item fills differ from the base background and keep the theme text readable. Avatar corner surrounds continue to match the parent depth.
- Density Modern light uses pure white for the base and both raised depths, with slight cool grays for the recessed depths. Raised-depth table stripes use the nearest recessed gray to stay visible. Its dark depths use five distinct shades, from darker recessed surfaces to lighter raised surfaces.
- Each appearance supplies a modal backdrop color with opacity. Dialog, AlertDialog, Drawer, and Command share this color. Density Modern dark uses 55% black. The other built-in appearances use the theme text color at 22% opacity, which is also the fallback when no backdrop color is in scope.
- The dependency-free theme catalog describes nested categories, required and optional inputs, fallback references, literal defaults, generated colors, and known foreground/background relationships. Regenerate its TypeScript declarations with `pnpm generate:theme-types` and its semantic CSS defaults with `pnpm generate:semantic-colors` after catalog changes.
- Authors may reference private helper properties outside the reserved `--dn-*` namespace. Unknown Density properties, assignments to generated colors, and missing required values are errors. When an optional color is omitted and its fallback resolves, the checker warns and identifies the fallback. An explicit `initial` depth stripe selects the fallback.
- The validator supports exact named-theme selectors and root defaults, including root defaults that exclude explicit themes. It does not reproduce arbitrary browser cascade, conditional rules, imports, rendering, or component state behavior. Other modules own rendered accessibility checks.
- Required contrast relationships begin with 4.5:1 for text and 3:1 for focus indicators. The catalog declares permitted combinations and any backdrop needed for transparency. Checks cover solid color relationships and do not certify contrast over gradients; verify the rendered surfaces and control states in the browser.
- The public checker requires the authored theme CSS. The JavaScript API accepts CSS text and returns structured findings, and `density-theme-check theme.css` reads the CSS from a file. Use `--theme <id>`, `--json`, and `--fail-on error|warning|none` to select palettes, output, and failure policy. By default it checks every supplied palette and fails on errors. Reports identify themes without grouping findings by mode.
- Color parsing uses the supported capabilities of the declared resolver, including variable references and alpha colors. Other value kinds receive CSS grammar checks without computing layout or relative units. Context-dependent colors, reference cycles, and unknown compositing backgrounds are reported rather than assumed readable; cycles remain unresolved even when an outer fallback could recover. Support gaps remain tracked below.
- Density Modern uses saturated reds for destructive actions, negative chart values, and red diagnostic and compass accents. Acid dark uses fluorescent palette hues and positive and negative chart accents.
- Acid uses the same proportional UI typeface as Density Modern, retaining monospace for code and explicitly requested mono text. Secondary and outline controls, disabled fills, focus indicators, and subtle shadows use its green palette instead of neutral grays. Supporting text keeps the primary green’s saturation while stepping down in brightness; disabled foregrounds follow the matching text tier.
- The theme test suite audits solid color contrast across all 19 shipped palettes. Striped tables use a readable neighboring surface and can skip repeated colors when a theme reuses a depth fill.

## Agent guidance and updates

The single bundled skill is `node_modules/density-ui/skills/SKILL.md`; its topic resources cover installation, React, core styling, themes, UI review, migration, and updates. Packaging makes it readable but does not register it with an agent automatically.

Each delivery uses a new package version and filename. Copy the new archive into `vendor/`, update the dependency and lockfile, and verify the production build. Remove an unused old archive from the current tree. Roll back the archive, manifest, and lockfile together through Git, then run `pnpm install --frozen-lockfile`. CI needs only the committed files and ordinary third-party registry access.

The package is ESM only. Verified integrations include framework-neutral core, TypeScript React 18.2 and 19.3 with Vite 7, and this repository's Astro documentation. Vite 2.9 cannot resolve private imports in the tested current Base UI dependency graph. Next.js App Router, RSC, CommonJS, and universal SSR are not verified. Consult the installed peer ranges and versioned release report before claiming support for another environment.

## Migrating older checkouts

- Replace `density-ui/all.css` with `density-ui/core.css` followed by `density-ui/themes.css`.

- Add the required `--dn-color-item` fill to custom themes. Choose a neutral color that distinguishes contained items from the base app background and supports the theme text at 4.5:1 contrast.

- Replace a theme family ID plus `data-dn-color-mode` with one concrete ID, such as `density-modern-light` or `density-modern-dark`. Redmond 95 keeps `density-redmond-95`. Match standalone imports to the new IDs and load both palettes before runtime switching. Replace metadata `colorModes` with singular `colorMode`; remove Core mode APIs and validator `mode`/CLI `--mode` usage. Application preference storage and System selection remain application-owned.

- Replace Toolbar with View. Use a horizontal flex layout for edge groups or a three-track grid for centered controls. Keep accessibility roles and labels on the View.

- Remove `--dn-color-primary`, `--dn-color-primary-hover`, and `--dn-color-primary-active` declarations from custom themes. Use the matching normal, hover, or active primary clickable background when custom CSS needs to match a primary control.

- Supply red, yellow, green, blue, and purple hue tokens in each custom theme appearance. Remove palette-specific foreground, background, border, and clickable declarations, and categorical chart slot declarations. Shared styles derive those values from the five hues. Keep a semantic hue declaration when the theme needs an explicit override.

- Replace standalone `MacTrafficLights` with Window’s `osControls="mac"`; choose gray lights with `trafficLightsColor="gray"`. Replace Window’s `dismissable`/`onDismiss` with `osControls` and `onClose`. Window owns OS controls, accepts header content, and applies padding only around its body.

- Replace Table's boolean `cellPadding` with the shared padding scale: `"none"` replaces `false`, and `"md"` replaces `true`. Tree's new `rowPadding` uses the same scale, defaulting to `"md"`; row and cell insets scale with the component size.
- Replace Table's `getRowProps` with `onRowClick` for row activation or `onRowHover` for pointer entry and exit. Place other attributes and handlers on content inside a cell. DataTable supports the same row callbacks.
- Remove `color` from Close calls. Choose the dismiss action's presentation with `appearance` and `emphasis`.
- Replace Pagination's `showNumbers` with `paginationStyle`: use `"numberList"` for numbered buttons, `"textLabel"` for the default page label, or `"dots"` for a window of up to ten page dots. The old prop has been removed.
- Replace Pagination's `showFirstLast` with `arrowStyle`: use `"prevNext"` for the default previous and next buttons, `"prevNextFirstLast"` to include first and last buttons, or `"none"` to hide arrows. The old prop has been removed.
- Replace composed Toggle children in ToggleGroup with items containing a value and label. Use an optional accessible label for icon-only items and group emphasis for shared button styling. Selection values remain arrays.
- Use `title` and optional `subtitle` for List, selection-control, menu, Command, and Combobox items. Rename Timeline item `detail` to `subtitle`, and Alert and Checkbox text children to `title`. Field and group labels remain separate. Card custom content remains mutually exclusive with built-in title and subtitle content.
- Use `textOrientation` to arrange a component’s title pairs vertically by default or horizontally on a shared baseline. Collection orientation and trigger content remain separate.
- Replace `NumberAnimation` with `Stat` using its `value`, `animate`, and `animationKey` props. Replace `TextAnimation` with `Text`, passing its former `text` as children and keeping `animate` and `animationKey`. The standalone components and prop types have been removed. Animation remains off by default and replays on mount or key changes; content updates alone render immediately.
- Replace `Label` with `Text` and rename its associated types to `TextProps`, `TextEmphasis`, and `TextHoverVisibility`. Text keeps the same rendering and props; the old component exports have been removed.
- Replace the side-effect `density-css` import with `density-ui/core.css` followed by `density-ui/themes.css`; React applications also import `density-ui/react.css` explicitly afterward.
- Components and helpers previously imported from `density-base-ui` use `density-ui/react`. Metadata previously exported there or through its component API subpath uses `density-ui/react/component-api` separately.
- Replace `density-css/contract` with `density-ui/core`. Theme metadata and public variable registries use `density-ui/theme`; validation uses `density-ui/theme/validate`. The old `themes`, `variables`, and `theme-check` JavaScript subpaths are removed. Standalone theme CSS keeps its documented subpaths.
- `density-ui/core.css` no longer loads themes. Import `density-ui/themes.css` afterward for all built-in themes, or import a chosen standalone theme.
- The former core ESLint, React ESLint, and CSS Stylelint plugin imports become `density-ui/eslint/core`, `density-ui/eslint/react`, and `density-ui/stylelint` respectively.
- Use one archive dependency and the bundled consumer skill; legacy workspace aliases and shim packages are not retained.

## Repository development

- Use Node.js 24.x and pnpm 9.15.9 for development; the package requires Node.js 22 or newer.
- The repository root owns the one distributable manifest and version. Library implementation lives under `src/core/`, `src/theme/`, and `src/react/`; those modules do not have separate package manifests.
- Core owns component mechanics, layout, internal aliases, and token-usage lint tooling. Theme owns appearance definitions, public metadata, and non-rendering validation. React owns components, charts, private helpers, component API metadata, and React lint tooling. Keep helpers and tooling beside their owning module; source ownership does not make every file public.
- Public entrypoints select supported exports, and library modules use relative internal imports so a clean build never depends on a preexisting distribution.
- Private projects are the [website](www/README.md), [examples](examples/README.md), component gallery at `previews/components/`, Core catalog at `previews/core/`, theme preview at `previews/theme/`, and [evaluations](evals/README.md). The internal development dashboards live in `previews/`, including the example browser at `previews/examples/`. Reusable full app examples stay in `examples/`. The gallery includes flat and grouped Select options, including icons that follow the selected option, plus paired leading-icon examples for Accordion, Heading, Alert, Toast, List, and Select that retain their trailing content.
- `previews/` groups four independent app packages: components, Core, themes, and examples. Each keeps its own development server, commands, and tests; the grouping folder is not a package.
- The public website includes a theme gallery that previews each built-in theme with any public app example.
- The gallery sidebar uses List with native links. Arrow keys move focus between components, and activating a link opens its preview.
- Core owns shared attributes, scoped aliases, layout, and interaction styling; Theme supplies appearance values and React supplies component anatomy. Core's exported row-padding values belong to component geometry and are not a shared Core CSS attribute. Combining clickable and typable attributes is currently unsupported: both primitives exclude that combination.
- The component, Core, examples, and theme previews put the preview name and app-specific controls on the left of a View header. One concrete Theme picker and Debug where available sit on the right. The picker groups Light then Dark and keeps family order within each group. The preview shells follow the OS through an application-owned Modern palette mapping; specimen choices remain concrete IDs.
- The preview shells use Density Modern and follow the OS color preference. The toolbar selectors change the component specimens, Core catalog, selected example, or theme specimen window in their respective apps.
- The Core catalog is a single-page visual API reference with a sidebar outline of section and matrix headings. Native HTML and CSS specimens cover supported Core values, interaction states, inheritance, layouts, title pairs, reveal behavior, and debug mode. React and Density components provide only the surrounding controls; specimen rendering remains independent of them.
- Core clickable matrices compare every color, emphasis, and appearance; typable matrices compare the nine emphasis and appearance combinations with one note that color has no effect. Size has its own comparison section; states stay with each primitive. Ordinary ghost clickables also remain neutral. Fixture CSS supplies geometry separately from the Core behavior under test. Theme selection and Debug affect the catalog without replacing edited fields; token exploration and color editing stay in the theme preview.
- Typography compares font family, size, and emphasis on ordinary text. Dedicated title-pair comparisons show title-only, subtitle-only, and combined content in horizontal and vertical arrangements.
- Core catalog unit tests check specimen coverage and native rendering boundaries. For typable color neutrality in Chromium, run `pnpm build:package`, `pnpm exec playwright install chromium`, then `pnpm check:core:browser`. This isolated CSS check covers all themes, color scopes, emphases, appearances, and field states without an app server.
- The theme preview has a searchable tree of authored and generated theme colors. General comes first and groups shared colors by purpose, including Accent, Border, Surface, Text, Depth, and OS-specific. Color, Clickable, and Typable follow. Clickable and Typable group colors by emphasis and then interaction state. Generated colors link to their source hue. Semantic colors show whether the selected theme supplies an override or uses the default. The preview consumes public package exports like the gallery and examples.
- Filter colors from the Theme preview toolbar to open the branches containing matches. The test interface includes a small Canvas with map indicators and a selectable, sortable service DataTable beneath it. The right specimen column scrolls when its chart, map, and table exceed the available display height.
- The theme specimen compares all five depths and a raised surround with an inset well, transparent nesting, interactive control states, and a nested flat palette. Expand Surface effect variables to inspect the selected theme’s resolved gradients and shadow layers.
- Full app examples share a small, fixed Unsplash avatar pool with credited photo sources, small row thumbnails, and larger profile variants. Fictional records keep their assigned portrait across sorting and selection; the shared catalog stays in the examples package.
- Drag the rail between the sidebar and preview in Component Preview, Core CSS Preview, or Theme Preview, or focus it and use the arrow keys. The panes inside the theme specimen window meet at decorative rails and keep padding inside each pane.
- Sample actions stay fixed; fields and checkboxes keep normal interaction feedback.
- Tabs gallery examples keep selection interactive so the well highlight can slide between tabs. The well defaults to depth `-1` and honors an explicit depth. The Overflow example shows default scrolling in bounded horizontal and vertical tab lists.
- Navigation, Tabs, and Tree show leading icons in a dedicated comparison, with the same trailing icon in both examples. Tree also compares wiki rows with visible and hidden chevrons to show how the leading space changes. Other variants use plain items.
- Badge compares text, leading and trailing icons, and icon-only content. The colored icon row shows filled, outline, and ghost success badges alongside filled gray and red badges. The icon-only row shows circular badges across the full size scale.
- Table gallery examples contain three columns and four body rows. DataTable gallery samples add employee department, location, app count, and invitation status. Switch examples omit visible labels except for one comparison with and without text; every switch retains an accessible name.
- FormActions gallery examples compose primary and secondary buttons, emphasis and status variations, disabled and working actions, and wrapping in a narrow space.
- ResizeRail gallery examples place each rail between bounded adjacent panels so both orientations remain visible in context; the rail remains a decorative affordance.
- Separator gallery examples place each divider between two loading placeholders, arranged along the axis the divider separates.
- ScrollArea gallery examples have a bounded viewport and content that overflows along the demonstrated axes, including horizontal and both-axis scrolling.
- The View gallery uses visible container boundaries and multiple children to show layout differences. Overflow examples extend past the boundary on the demonstrated axes, and sizing comparisons use matching parent dimensions.
- CheckboxCards and RadioCards provide separate selectable-card collections with built-in titles and subtitles or custom content, optional indicators, shared size and depth, and a row count. Cards fill across before continuing down. Their gallery pages show interactive selection, disabled options, and icon-based custom layouts.
- Use CheckboxGroup and RadioGroup for standard controls. Their former `card` option has moved to CheckboxCards and RadioCards; set `showIndicator` to retain the visible control.
- Input, Textarea, ChatInput, Combobox, Field, and Command gallery pages compare prefilled text, placeholder text, and empty entry.
- PreviewCard, Popover, Tooltip, DropdownMenu, Dialog, Drawer, and Command gallery examples use Density buttons as triggers.
- ChatInput gallery examples include a model picker in the footer's leading slot.
- Input and NumberInput gallery examples show content at the start and end of the field. NumberInput supports numeric editing and arrow-key adjustments, with optional display units alongside the value.
- [DatePicker](src/react/components/DatePicker/README.md), [TimePicker](src/react/components/TimePicker/README.md), and [ColorPicker](src/react/components/ColorPicker/README.md) use native browser form controls with shared field styling and controlled string values. Date and time values keep their standard formats without time zone conversion. ColorPicker combines a clickable swatch with hex text entry and reports lowercase six-digit hex colors.
- Input and NumberInput add-ons use the theme’s step-down text color for inherited text and icons, switching to the diagnostic foreground in debug mode.
- Input and NumberInput keep at least two characters of editable width beside their add-ons while shrinking to fit narrow Field columns.
- The gallery toolbar includes a Debug checkbox and a search field that opens the component command menu on click or Enter. Cmd/Ctrl+K also opens the menu. Each gallery page retains its category/component breadcrumb and accessible heading, with a generously spaced separator above the previews.
- The Breadcrumb gallery compares chevron and slash separators. Dialog, AlertDialog, and Drawer previews use skeletons for sample content.
- The Fade gallery compares fade sizes, Tooltip demonstrates hover delay, and Marquee shows spacing between separate items and across repeats.
- Variant headings and value captions use monospace. Compact variant headings occupy a fixed left column beside their examples on desktop and stack above them on mobile.
- Prop variant captions mark known literal defaults from component metadata with an asterisk. Unknown, inherited, and computed defaults remain unmarked.
- The gallery checks example coverage against Density-owned props extracted from the public TypeScript types. Finite values use generated rows. Authored examples show content slots, layout, validation messages, interactive callbacks, and the difference between internal and surrounding-container scrolling in DataTable.
- The DataTable gallery includes nested project rows with controlled expand/collapse and disclosure controls in the name column.
- Keyboard focus uses a one-pixel outline with no offset across shared clickable controls, fields, and selectable cards. Fields preserve their resting border under focus and fade their focus outline in from transparent. Density Modern dark mode uses its tertiary neutral for a subtler focus color; applications can override the theme focus color token.
- Avatar gallery examples compare no initials, one initial, several initials, and a local photo source. Window examples have a useful width that shrinks to their container. The gallery exposes Command backdrop, Spinner emphasis, and Tooltip radius options.
- [Avatar](src/react/components/Avatar/README.md) accepts content at its upper-left and lower-right corners. Documentation and gallery examples include status dots, icons, and company logo images.
- Text-entry controls use primary emphasis when no emphasis scope is present; ancestor emphasis still applies unless the control overrides it.
- Emphasis scopes set primary, secondary, or tertiary prominence. Clickable and text-entry controls choose their appearance locally. Both default to filled, with secondary emphasis for clickables and primary emphasis for text entry when no scope supplies a tier.
- In dark mode, primary and secondary text-entry controls share a filled surface without a visible border. In light mode, primary has a light surface and border; secondary has a subtle fill without a visible border. Keyboard focus retains a visible indicator.
- Core owns the shared attribute contract and internal aliases and stays framework-independent and icon-free. Theme owns the configurable appearance contract. Component anatomy CSS stays local until multiple consumers justify a durable shared attribute.
- Core title pairs share compact title and subtitle line heights with a one-pixel vertical gap. `data-dn-title-pair` identifies the wrapper, direct `data-dn-title-pair-title` and `data-dn-title-pair-subtitle` children identify the text, and `data-dn-orientation="horizontal"` switches to baseline alignment with a size-aware gap. The utility works on semantic elements without React; components retain wrapping, truncation, weight, interaction, and row geometry.
- Supporting text uses one lower neutral contrast step than its main text: primary to secondary, secondary to tertiary, and tertiary stays tertiary. Heading subtitles inherit their emphasis context; ChatMessage footers, List subtitles, checkbox and radio subtitles (including cards), Toast subtitles, and Field hints use the same relationship while preserving each component’s main-text color. Disabled List row text shares the disabled foreground, status Toast text shares the status foreground, and Field errors retain destructive color.
- ChatMessage reveals its timestamp and actions together on hover or when the message contains focus. The footer reserves its space so revealing it keeps the message height steady, and its actions stay in the normal Tab order.
- Core reveal targets fade in and out on hover. Hidden targets that collapse release their space when the fade finishes. Keyboard focus reveals content immediately, and reduced motion uses instant changes.
- Private React CSS utilities share supporting-icon color policy across Badge, Navigation, Tree, List, Button and Select indicators, and Pagination and ScrollArea buttons. Direct SVG slots need no wrapper; nested controls, ordinary Button content, and custom Select icons keep their own color behavior. Indicator geometry stays separate, preserving 12px disclosure and 16px standalone variants.
- Built-in chevrons in Button, Select, Accordion, Tree, Pagination, and ScrollArea use the theme’s step-down color. Primary Button, Select, and Pagination controls and disabled controls with a dedicated foreground use their control foreground. Button's `showChevron` defaults to `false`; Select's defaults to `true`.
- Standalone icons that follow the text color use the step-down color in Accordion, Alert, Heading, List, Navigation, Tabs, Timeline, Toast, Tree, and neutral outline and ghost Badge slots. Filled and colored Badge icons use the badge foreground. Status and control states with their own icon foreground preserve that contrast.
- DropdownMenu provides actions, native links, separators, and nested menus from a caller-owned trigger. It shares compact row presentation and leading/trailing row slots with ContextMenu and Command while keeping menu behavior separate. See [DropdownMenu](src/react/components/DropdownMenu/README.md).
- List renders standalone groups of links, button actions, and static content from items with stable IDs. Enabled primary links and buttons share one Tab stop. Up and Down move between them, and Home and End jump to the first and last. Separate controls remain tabbable, and callers own the current or active row.
- Marquee scrolls static content continuously to the left at a configurable speed in pixels per second (40 by default). Its gap controls item spacing and the seam between repeats, defaulting to the inherited size’s gap. Hover and keyboard focus pause motion; reduced motion and stopped speeds show one horizontally scrollable sequence. Visual repeats are hidden from assistive technology and inert; use non-interactive content without element IDs.
- Overlays share restrained entry and exit motion, with faster dismissal: anchored popups fade and subtly scale from their anchor; Dialog, AlertDialog, and Command fade and scale with their backdrop; Drawer slides from its screen edge. Reduced motion and immediate transitions are instant. Filtering an open popup does not replay its entry.
- React exposes single-component APIs with controlled interactive state, data-driven collection items, and explicit overlay triggers. Keep compound Base UI parts private.
- InfoHover owns a circled information trigger: brief tooltips open on hover or focus; rich popovers open on activation. Other overlays retain explicit caller-owned triggers.
- InfoHover and Close use fixed low trigger padding, between an unpadded and standard Button.
- Ruler shows document ticks and controlled cursor positions. Applications own document scale, origin, and canvas coordinates. Optional depth paints one of the five absolute themed surfaces; omission leaves the surrounding surface visible.
- Progress, Slider, MeterLinear, MeterRadial, and Spinner share item-colored tracks and primary, secondary, or tertiary foreground colors for active fills, arcs, and slider thumbs. Emphasis follows the surrounding scope unless set explicitly and defaults to primary without a scope. Inherited semantic colors and explicit scalar or stacked meter colors remain intact. Slider keeps its focus, disabled, and keyboard behavior. See [Slider](src/react/components/Slider/README.md).
- KeyboardShortcut displays an entire platform-aware shortcut in one box, adapting the primary modifier to Command or Ctrl. It does not register keyboard handlers.
- View fills the available width by default and can opt into automatic width or full height. Child Views can fill available flex space, grow from their content size, or keep their size. Grids support equal-width columns and mixed rows or columns that size to content or fill available space. View accepts a border prop for a full outline or one or more logical edges. See [View](src/react/components/View/README.md).
- View can clip its layout box or use native scrolling on either axis. Use ScrollArea for custom scrollbars, edge fades, or scroll anchoring.
- MeterLinear shows horizontal or vertical measurements; MeterRadial shows rings and partial arcs with optional static center content. Both use Base UI meter semantics, support continuous or equal-block scalar readings and separate stacked-quantity mode, and keep actual overflow in value text while capping the visual fill. Size controls track thickness; stacked sections have small visual gaps. Radial partial arcs are symmetric over the top with a bottom opening, controlled by their sweep. Values are opt-in; callers supply readable category breakdowns. Use Progress for task completion.
- Scalar meters can use theme chart colors or shared Density colors, or keep the surrounding emphasis foreground. Pie slices and stacked meter items cycle through the five categorical chart colors.
- Heatmap shows square activity cells on a grid. Values set opacity, and size scales the full grid, including the squares and gaps. The gallery compares the default chart color, a chart-wide color, and individual cell colors in seven-row grids, plus a one-row spark view. Both use fourteen columns.
- CameraPreview overlays a still image or SVG with an inline caption in a translucent top bar. Enable hover zoom to zoom and pan the image while the caption and its optional leading and trailing content stay in place. Reduced motion keeps the image stationary. Optional media controls request playback changes and seeking from the caller.
- Canvas fills a bounded area with a caller-owned scene. It defaults to a dotted surface at depth `-1` and also supports grid and plain backgrounds.
- Canvas stacks overlays that share an anchor, keeping each overlay's own surface and padding.
- CanvasOverlay anchors controls above the scene with a solid, frosted, or transparent surface. Overlays fit flush around their contents by default and can opt into padding.
- Zoom groups plus and minus vertically, with an optional slider and independent disabled states. Its slider keeps a uniform rail without an active fill. The caller owns the zoom level and can place the control in CanvasOverlay.
- Map widgets work as standalone controls or indicators. The compass takes a heading and reports requested rotations, the location dot shows optional accuracy and a pulse, and the scale legend converts screen distance to metric or imperial distance.
- MapMarker places a dot, swatch, or outlined label at a caller-positioned map coordinate without taking up layout space. The label sits above the indicator by default and can move to any side. A label-only marker stays centered. A tooltip opens on hover or keyboard focus. A popover opens on hover or activation. Give an indicator-only marker an accessible name when it opens an overlay.
- Debug mode highlights stepped foregrounds, Tree child guides, text entry placeholders, compass markings, the location marker, and the scale legend in red.
- Components inherit core debug foregrounds. When component-owned text, icons, lines, or other anatomy set their own colors, add local debug styles where needed using `--dn-color-debug`. Use outlines for new perimeter highlights so layout stays stable.
- Rebuild the package before checking visual debug mode in the gallery. Toggle it on and off for the default without explicit size or emphasis and for supported variants, including disabled states and portalled content.
- Component API metadata combines compiler-proven props with editorial runtime annotations and related-component guidance. Relationships have separately written descriptions in each direction and ship through `density-ui/react/component-api`; the website uses the same data for See also bullets in Docs and Related preview tabs. Regenerate metadata explicitly with `pnpm generate:component-api`; builds check freshness without rewriting it.
- The bundled consumer skill in `skills/` guides installation, component use, styling, themes, UI review, and upgrades in downstream projects. For the checkout-only maintainer QA skill and local verification commands, see `DEVELOPERS.md` in the repository.

```sh
pnpm install
pnpm dev
pnpm build:package
pnpm build:apps
pnpm --dir previews/examples dev
pnpm --dir previews/components dev
pnpm --dir previews/core dev
pnpm --dir previews/theme dev
pnpm --dir www dev
pnpm validate
pnpm pack:local
pnpm test:package
```

- Authored Node/ESM scripts and configuration use `.mjs`; generated library ESM uses `.js` under `type: module`. UI and application source use TypeScript.
- Repository tests cover components and interactions, Core styling and lint rules, theme contracts, and development tooling. Vitest runs through `pnpm test`; `pnpm check` verifies repository contracts separately.
- Package acceptance checks install the actual archive into clean consumer projects and exercise representative behavior in Chromium. Maintainers also use the local previews for targeted browser and accessibility reviews.
- The [AI evals](evals/README.md) measure how well agents build downstream interfaces from Density's public tools and documentation. Maintainers run them on demand.
- GitHub Actions validates pull requests to `main` and pushes to `main`, including package installation checks. The intended branch policy requires the `CI` check to pass before merging.
- Cloudflare publishes the documentation website on merges to `main`; GitHub Actions does not manage that deployment.

- Run `pnpm dev` from the root to build the package once and start all five supporting apps. It prints URLs after they are ready: components at `http://localhost:5173`, examples at `http://localhost:5174`, themes at `http://localhost:5175`, Core at `http://localhost:5176`, and website at `http://localhost:7210`. Ports are fixed; an occupied port fails instead of selecting another one. Browser tabs open manually.
- Shared library or build-input edits trigger one serialized package rebuild. The launcher stops its preview servers before cleaning the distribution, then restarts them after a successful build. Failed builds wait for the next edit; refresh open tabs if they do not reconnect. App-only edits use their usual hot reload. Ctrl-C stops the launcher and its child processes.
- Apps consume compiled exports. Standalone dev/build wrappers build the library first; restart standalone dev commands after library changes. The internal `dev:app` commands skip that build for coordinated startup. `build:apps` builds supporting projects in order. Avoid running another library build while the root launcher is active. Source aliases must not be the reason an application passes verification.

## Package builds and release verification

- `build:package` cleans the generated distribution, checks metadata freshness, builds ESM with Vite 7, emits declarations with TypeScript, prepares separate stylesheets and tooling assets, and checks exports and preview types. Component-local source CSS is extracted into the React stylesheet; compiled JavaScript must not load private CSS files. Preserve core CSS order and zero-specificity selectors, custom properties, and overlay styles when changing extraction.
- Keep framework boundaries intact: core stays React-free at runtime, browser entrypoints avoid Node-only imports, and ordinary component imports exclude metadata and lint initialization. CSS is side-effectful; preserve JavaScript tree shaking when adding initialization.
- Allowlist compiled output, the consumer README and skill, and required third-party notices. Exclude supporting projects, source, tests, fixtures, internal docs, maintainer scripts, caches, machine paths, and source maps. Density remains unlicensed and ships the upstream copyright notices and MIT terms for the included normalize CSS and adapted editor palettes in [Third-party notices](src/theme/THIRD_PARTY_NOTICES.md). Include the applicable notices when distributing the theme CSS separately.
- `pack:local` performs one canonical build and inspects the actual versioned archive. It refuses to overwrite an existing filename. Keep the root package private; local packing requires no registry publication or install-time build.
- Archives and adjacent release/verification records live under ignored `artifacts/packages/`. Each delivery records its version, source commit and working-tree state, checksum, validation results, dependency graph, and representative JS/CSS sizes. The archive bytes, rather than the build folder alone, are the delivered contract.
- Before delivering a new version, run `pnpm validate`, `pnpm build:apps`, and `pnpm pack:local`, then install Chromium with `pnpm exec playwright install chromium` and run `pnpm test:package`. An existing immutable archive can be retested without repacking; bump the version before creating a replacement snapshot.
- Consumer tests use the repository's pinned pnpm version and install the exact archive outside the workspace with normal dependency downloads, no borrowed dependencies or source aliases. They cover core without a direct React dependency, advertised React versions, strict Bundler/NodeNext declarations, Node helpers/tooling, production builds, and frozen installs with update/rollback.
- Browser checks cover button/input state, dialog focus and dismissal, measured charts, Density Modern and Solarized control backgrounds in light and dark modes, nested scopes, portals, and existing global styles. Rendered-module checks keep React out of core and chart, animation, and metadata code out of a small component import. Do not add consumer D3 types or relax size expectations to conceal a broken declaration or build boundary.
- Recheck the real consumer's global CSS, overlays, controlled interactions, and production build when integrating a release.
- After package checks pass on a push to `main`, CI uploads the archive and its SHA-256 checksum as the `density-alpha` workflow artifact for 30 days.

## Verification and size baselines

- Release verification includes repository tests, supporting production builds, and isolated Core and React 18.2/19.3 consumers. Detailed results and the exact checksum belong in the adjacent release records.
- Size comparison points for `0.1.2`: 108,417-byte archive; 207,341-byte core CSS; 75,228-byte React CSS; 137-byte representative core JS; and Button bundles including React/Base UI of 91,945 bytes on React 18.2 and 70,100 bytes on React 19.3. These are comparison points, not budgets; investigate unexplained growth before setting one.

## TODO

### Later

Core:

- Add a small-padding option to Button and let Close and InfoHover inherit that shared option.
- Explore a brand treatment for buttons and consider whether a brand or accent color option should work across appearances.
- Consider selecting clickable colors directly from theme tokens for each appearance, emphasis, and state instead of using color mixes to switch recipes. Keep the tertiary fallback to secondary for filled and outline, and consider a dedicated secondary outline border token.
- Revisit shared hover content using the user goals, constraints, and separate agent suggestions in [Hover content exploration](plans/HOVER_CONTENT_NOTES.md).

Form controls:

- Add a drag-to-adjust scrub area to NumberInput, such as dragging its unit indicator to change the value.

Packaging and delivery:

- Decide registry name availability, accounts, publication, and any separate license change before offering a registry release.
- Consider reproducible archives, CDN bundles, strict offline installation, and avoiding unused React dependency downloads without weakening the single-package contract.
- Consider per-component installs or selective component CSS and an optional reset only as explicit API changes.

Theme:

- Explore an intentional API for arbitrary colors, with a warning when a caller supplies a color outside the shared palette.
- Revisit semantic names for depth levels and consider `layer`, `surface`, or `elevation` as alternatives to `depth`.

- Add validation of partial overrides against a complete base theme.
- Explore running theme checks in the browser without direct access to the theme source file. Investigate declaration data available at runtime and which checks can run when only computed styles are available.
- Add a Stylelint adapter backed by the shared validator.
- Extend supported CSS scopes and context-dependent color resolution when concrete consumer needs justify them.
- Inventory additional required contrast relationships beyond the initial text, focus, primary control, and semantic-status pairs.

Frameworks and tooling:

- Expose reusable custom-style lint rules and a preset through the public Density tooling so examples and consumer apps share the same checks and documented exceptions.
- Add Next.js App Router/RSC or other framework adapters only when a consumer needs them, with deliberate client boundaries, directive preservation, CSS rules, and framework-specific tests. CommonJS and broader SSR support also need their own verification.
- Consider new lint presets and automatic initialization or extraction CLIs only as separately implemented and documented features; no such commands are available today.
- Keep unrelated source refactors and broad lint/test tooling redesigns separate from package delivery; pursue them when there is a concrete maintainability need.

### Maybe

- Expose `textOrientation` on CameraPreview for its embedded Heading title and subtitle, keeping vertical text as the default.
