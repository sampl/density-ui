# Density Base UI

React components built with Base UI for Density, a design system for data-dense user interfaces.

## Local preview

Use the internal component gallery first when changing this package: run `pnpm preview` from this package. Its Vite source lives in `preview/`. It renders every built component and its finite visual and meaningful interaction states from the authoritative component index, gives every component its own page, and is the preferred preview surface for agents and contributors. Its alphabetical sidebar and Cmd/Ctrl-K command palette make it quick to jump to a component.

The gallery is an internal development dashboard, like `density-examples`; it is not user-facing. `density-www` is Density's user-facing website and documentation. Keep its focused documentation examples when public documentation needs them, but do not use it as the primary component-change preview workflow.

Preview default props use complete controlled values for Pagination, Combobox, Fade, and Avatar. Fade demos include a positioned surface, Avatar renders every shared size, and Button demos cover native button and submit elements alongside anchor, span, and div render elements. The Command demo keeps its controlled interaction state beside the preview route.

## Architecture

- Wraps Base UI components with single React component APIs and composable Density attributes
- Uses `emphasis` and `size` component props that render to `data-dn-*` CSS attributes; interactive controls apply boolean `data-dn-clickable` or `data-dn-typable` internally
- Imports the allowed Density attribute values from `density-css`, so the component props stay aligned with the CSS contract
- Imports `density-css` so wrapped components receive the shared styles
- Owns private component stylesheets for anatomy and interaction details that do not yet belong in the shared CSS API
- Keeps public component source directories in `src/components/`; charts, component API metadata, shared helpers, and tests remain supporting `src/` subsystems
- Exports one React component per Density component, even when the implementation composes multiple Base UI primitives
- Debug mode helpers set or remove `data-dn-debug-mode` on `document.body` for Density CSS diagnostics

## API

Each public component is a single React component with locally owned props. Do not export compound parts like `Tabs.Tab` or `Dialog.Popup`.

Interactive state must be controlled by React props. Do not expose uncontrolled public props such as `defaultValue`, `defaultChecked`, `defaultOpen`, `defaultSelected`, `defaultExpanded`, `defaultPressed`, `defaultInputValue`, `defaultSelectedValue`, `defaultSnapPoint`, or `defaultTriggerId`. Action-only components such as `Button` can remain event-only because they do not own persistent UI state.

Use data props for the common path:

- Collection components use `items`
- Items use stable `id` or `value`, `label`, and optional component-specific fields like `content`, `children`, `active`, or `disabled`
- Overlay components accept `trigger`, `title`, `subtitle`, `children`, and `actions` props instead of exposing portal, backdrop, popup, title, description, and close parts

Density props map directly to Density CSS attributes:

- `emphasis` renders `data-dn-emphasis`
- `color` renders `data-dn-color` for component status colors: `destructive`, `warning`, or `success`
- `depth` renders `data-dn-depth`
- `size` renders `data-dn-size`
- `hoverVisibility` renders `data-dn-reveal-target` for `hover` or `not-hover`; `always` is the default and omits the attribute

`ghost-primary`, `ghost-secondary`, and `ghost-tertiary` are ghost
emphases for controls and compact text. They inherit through emphasis scopes
like other emphasis values. Charts and `Content` keep their existing semantic
emphasis options.

Component `color` props use Density's status palette and are separate from chart `color` props. Charts keep their visualization palette of `chart-1` through `chart-6`, `positive`, `negative`, and `neutral`.

## Attribute scopes

`size`, `emphasis`, and `color` are inherited scopes in the light DOM. A size scope directly establishes native `font-size` and `line-height`, so raw text and custom elements inherit its typography without consuming Density variables. Font-family scopes likewise establish native `font-family`. Components retain the inherited Density size values for deliberate relative typography and control anatomy such as stepped-down labels, heights, and built-in padding. Padding is local: `padding={false}` removes only that component's own inset, while normal component inset follows its inherited size and the theme padding factor. Emphasis and color resolve native `color`, so plain text and `currentColor` icons normally inherit them; components set explicit emphasis only when their semantics intentionally differ. Alert owns its medium padding so parent layout padding cannot collapse its feedback surface. When a size-aware, emphasis-aware, or color-aware component omits the prop, it uses the nearest light-DOM scope; without a scope, Density's root defaults apply. Supplying a prop renders an explicit child attribute and overrides the ancestor scope.

Scopes do not cross React portals or Shadow DOM. Give overlay content explicit `size` and `emphasis` props when it must match a surrounding scope.

## Hover reveals

`ListItem` always acts as a behaviorally inert reveal host. Give a descendant component `hoverVisibility="hover"` or `"not-hover"` to change its visibility while the row is hovered or contains keyboard focus. Hidden targets use `display: none`, so they leave layout and are unavailable to keyboard and assistive-technology users until revealed. `hoverVisibility="always"` is the default and leaves the child unchanged.

## Generated component API docs

This package owns a versioned, generated description of its public component props. The extractor reads the public component index with an explicit TypeScript program and records compiler-proven types, requiredness, and literal values. It reports uncertainty instead of guessing about derived defaults, runtime behavior, Base UI/native passthrough props, or controlled-state exclusions.

Editorial annotations supply the concise descriptions and runtime facts TypeScript cannot prove. They preserve DOM attributes or styles and unambiguous runtime defaults from hand-authored API tables; do not record derived or legacy documentation defaults there. Their checked requirements make missing, malformed, or stale facts fail the metadata check. Consumers use the generated metadata for API tables and finite preview variants; public docs prose and behavior examples remain hand-authored. The single generated artifact, `generated/component-api.json`, has a stale-artifact check, a checkout-independent type representation, and focused fixtures covering a control, overlay, collection, and chart. Every component's Density props are individual rows; external Base UI and native surfaces are deliberately summarized as passthrough sections.

`density-base-ui/component-api` is the small, authored, stable metadata entrypoint for workspace consumers. Its adapter imports `generated/component-api.json`, exposes typed `componentApiMetadata` and `getComponentApi`, and remains the only supported consumer import. The JSON artifact is generated data, not an authored prop source of truth. Density-www's shared API table consumes the stable entrypoint for Button, Dialog, RadioGroup, AreaChart, and FormActions. CI validates the artifact's freshness, preview variants, and docs membership.

The preview renders finite public-prop variants directly from generated metadata. `ComponentPreview` renders each route and its route-specific interaction state, `componentPreviewRegistry` maps routes to public components, `componentDefaultProps` provides representative required props, and `componentPreviewVariants` adds only behavior the metadata cannot describe and intentional multi-prop compositions. These modules keep gallery-only presentation policy out of the public component API.

Each component owns the Density props it exposes. `data-dn-size`, `data-dn-emphasis`, and `data-dn-color` remain DOM/CSS scopes only: an omitted prop leaves no child attribute, so the nearest light-DOM scope supplies the value. DOM and Base UI passthrough props are deliberately summarized as passthrough sections.

## Styles

`density-css` owns the public, attribute-driven visual language: shared tokens and composable primitives that are useful beyond one Base UI component. This package owns Base UI-specific anatomy, positioning, and interaction details in component-local stylesheets such as `src/components/Tooltip/Tooltip.css`, `src/components/Popover/Popover.css`, and `src/components/Select/Select.css`. Component-local CSS is optional: keep it only for anatomy and interactions that `density-css` cannot yet express, and reduce it as `density-css` matures.

Component-owned styles live beside the owning component, use `density-css` custom properties for visual values, and use stable `dn-base-ui-*` classes for internal component parts. They must not add new public `data-dn-*` attributes. Move a local rule into `density-css` only after it has a second real consumer and its API can be expressed as a durable, generic Density attribute contract.

Set reusable surface borders, radii, and shadows with `data-dn-border`, `data-dn-radius`, and `data-dn-shadow`, not component-local CSS. `border` is either `"none"` or `"border"`; radius accepts `none`, `2xs` through `3xl`, or `full`; shadow accepts `none` or `2xs` through `3xl`. Local CSS may only retain documented anatomy, state, focus, or proportional-shape exceptions, enforced by the surface-style check.

Debug mode is controlled with `setDensityDebugMode`, `getDensityDebugMode`, and `toggleDensityDebugMode`. These helpers are browser-safe and return inactive state when `document.body` is unavailable.

## Components

- `Accordion` — Expandable, controlled sections for dense layouts.
- `Alert` — Neutral, one-row status feedback with optional slots and controlled dismissal.
- `AlertDialog` — Modal confirmation dialogs for consequential actions.
- `AreaChart` — Trend charts with filled areas.
- `Avatar` — User or entity identity images.
- `Badge` — Short status, category, or count labels.
- `BarChart` — Categorical value comparisons.
- `Breadcrumb` — Navigation trails rendered from ordered label and link items.
- `Button` — Actions, commands, and selectable controls.
- `ButtonGroup` — Visually grouped related buttons.
- `ChatInput` — Message composers with inline controls.
- `ChatMessage` — Chat conversation turns.
- `Checkbox` — Independent multi-select choices.
- `CheckboxGroup` — Groups of related multi-select choices.
- `Close` — Standard close or dismiss actions.
- `Combobox` — Filterable selection from a list.
- `Command` — Searchable palettes for quick actions.
- `Content` — Long-form prose and reading content.
- `ContextMenu` — Right-click and long-press action menus.
- `Dialog` — General-purpose modal dialogs.
- `Indicator` — Decorative dot or swatch color markers.
- `Drawer` — Responsive side or bottom-sheet panels.
- `Fade` — Edge fades for overflowing or layered content.
- `Field` — Labels, hints, errors, and layout for form controls.
- `FormActions` — Reusable layouts for form and overlay actions.
- `Heading` — Section, panel, and chart headings.
- `Histogram` — Distribution charts for numeric values.
- `Input` — Single-line text entry.
- `Label` — Short UI text, captions, and titles.
- `LineChart` — Trends across continuous or ordered data.
- `Legend` — Compact color keys for charts and other labeled data.
- `ListItem` — Full-width rows in lists, menus, and navigations.
- `MacTrafficLights` — macOS-style window controls.
- `Navigation` — App and page navigation menus.
- `NumberAnimation` — Animated numeric values.
- `Panel` — Contained, optionally scrollable layout regions.
- `Pagination` — Controlled compact and numbered navigation for known page counts.
- `PieChart` — Part-to-whole data charts.
- `Popover` — Anchored overlay content.
- `PreviewCard` — Hover or focus previews of related content.
- `Progress` — Progress toward a known completion value.
- `RadioGroup` — Single-select choices from a related set.
- `ResizeRail` — Static resize affordance between adjacent panels.
- `ScrollArea` — Scrollable content with compact scrollbars.
- `ScatterPlot` — Relationships between paired numeric values.
- `Select` — Single selection from a fixed list.
- `Separator` — Visual and semantic division between content.
- `Skeleton` — Loading placeholders for pending content.
- `Slider` — Choosing a numeric value from a range.
- `Spinner` — Indeterminate loading status.
- `Stat` — Compact labeled metrics.
- `Switch` — On/off settings and preferences.
- `Table` — Structured tabular data.
- `Tabs` — Selectable sections and document navigation.
- `TextAnimation` — Animated, staged text reveals.
- `Textarea` — Multi-line text entry.
- `Timeline` — Ordered events and activity history.
- `Toast` — Controlled status feedback.
- `Toggle` — A pressable control for an on/off or selected state.
- `ToggleGroup` — Groups of related toggle controls.
- `Toolbar` — Compact horizontal or vertical action bars.
- `Tooltip` — Brief contextual descriptions for controls.
- `Tree` — Controlled nested hierarchical navigation and selection.
- `View` — Generic flex or grid layout.
- `Window` — Desktop application window previews.

Future components should keep the public API high-level:

- Any new components need corresponding docs in the documentation package
- Any new built component needs a gallery manifest entry and representative gallery demo before it is added to the component index
- Start with the smallest prop shape that covers the docs example
- Prefer item objects over JSX children for repeated rows, options, tabs, and menu items
- Keep Base UI primitive props internal unless exposing them is necessary for controlled state or accessibility
- Keep Density prop names consistent with this package and `density-css`

## Code checks

- Internal contributors run:
  - `pnpm ts` — checks the public React APIs.
  - `pnpm lint` — ESLint enforces Base UI's controlled-component contract as an error; Stylelint and the Density CSS ESLint plugin report hard-coded colors and font sizes as warnings while the token contract settles. It also rejects direct reusable `border`, `border-radius`, and `box-shadow` CSS declarations; its small allowlist covers documented anatomy and state exceptions.
  - `pnpm test` — runs all tests with Vitest: component tests use jsdom and Testing Library, while script tests use Vitest's Node environment. Runtime tests are split into focused component files, with shared field-label integration coverage kept together. Drawer has coverage for its popup presentation, padding, and content structure.
  - `pnpm check` — separately verifies the generated component API, legacy attributes, custom-property usage, surface utilities, tab slots, and third-party icons.
  - `pnpm format:check` — verifies Prettier formatting without changing files.
  - `pnpm spellcheck`

- Consumers that want Density token guidance:
  - Install compatible `eslint` and `stylelint` versions alongside `density-css`.
  - Add the public plugins to their configs with warning severity by default:

```js
// eslint.config.js
import densityTokens from "density-css/eslint-plugin";

export default [
  {
    plugins: { density: densityTokens },
    rules: { "density/no-rogue-inline-style-tokens": "warn" },
  },
];
```

```js
// stylelint.config.cjs
module.exports = {
  plugins: ["density-css/stylelint-plugin"],
  rules: { "density/no-rogue-tokens": [true, { severity: "warning" }] },
};
```

- `density-base-ui/eslint-plugin` is an optional authoring plugin for projects that deliberately adopt Base UI's controlled-component API rules; it is not part of the default consumer setup.
