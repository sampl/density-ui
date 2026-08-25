# Density Base UI

React components built with Base UI for Density, a design system for data-dense user interfaces.

## Local preview

Use the internal component gallery first when changing this package: run `pnpm preview` from this package. Its Vite source lives in `preview/`. It renders every built component and its finite visual and meaningful interaction states from the authoritative component index, gives every component its own page, and is the preferred preview surface for agents and contributors. Its alphabetical sidebar and Cmd/Ctrl-K command palette make it quick to jump to a component.

The gallery is an internal development dashboard, like `density-examples`; it is not user-facing. `density-www` is Density's user-facing website and documentation. Keep its focused documentation examples when public documentation needs them, but do not use it as the primary component-change preview workflow.

## Architecture

- Wraps Base UI components with single React component APIs and composable Density attributes
- Uses `emphasis` and `size` component props that render to `data-dn-*` CSS attributes; interactive controls apply boolean `data-dn-clickable` or `data-dn-typable` internally
- Imports the allowed Density attribute values from `density-css`, so the component props stay aligned with the CSS contract
- Imports `density-css` so wrapped components receive the shared styles
- Owns private component stylesheets for anatomy and interaction details that do not yet belong in the shared CSS API
- Exports one React component per Density component, even when the implementation composes multiple Base UI primitives
- Debug mode helpers set or remove `data-dn-debug-mode` on `document.body` for Density CSS diagnostics

## API

Each public component is a single React component with props. Do not export compound parts like `Tabs.Tab` or `Dialog.Popup`.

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

`size`, `emphasis`, and `color` are inherited scopes in the light DOM. A size scope inherits custom-property values, rather than automatically changing every descendant's rendered CSS. `Alert`, `Button`, `Input`, `Pagination`, `Textarea`, and `Label` consume the inherited size values for their typography; controls also consume the matching height and built-in padding. Raw or custom elements can opt in by consuming the same size variables; `data-dn-padding` remains an independent explicit padding primitive. When a size-aware, emphasis-aware, or color-aware component omits the prop, it uses the nearest ancestor Density custom-property scope; without a scope, Density's root defaults apply. Supplying a prop renders an explicit child attribute and overrides the ancestor scope.

Scopes do not cross React portals or Shadow DOM. Give overlay content explicit `size` and `emphasis` props when it must match a surrounding scope.

## Hover reveals

`ListItem` always acts as a behaviorally inert reveal host. Give a descendant component `hoverVisibility="hover"` or `"not-hover"` to change its visibility while the row is hovered or contains keyboard focus. Hidden targets use `display: none`, so they leave layout and are unavailable to keyboard and assistive-technology users until revealed. `hoverVisibility="always"` is the default and leaves the child unchanged.

## Generated component API docs

This package owns a versioned, generated description of its public component props. The extractor reads the public component index with an explicit TypeScript program and records compiler-proven types, requiredness, literal values, and declared or inherited status. It reports uncertainty instead of guessing about derived defaults, runtime behavior, Base UI/native passthrough props, or controlled-state exclusions.

Editorial annotations supply the concise descriptions and runtime facts TypeScript cannot prove. They preserve DOM attributes or styles and unambiguous runtime defaults from hand-authored API tables; do not record inherited, derived, or legacy documentation defaults there. Their checked requirements make missing, malformed, or stale facts fail the metadata check. Consumers use the generated metadata for API tables and finite preview variants; public docs prose and behavior examples remain hand-authored. The single generated artifact, `generated/component-api.json`, has a stale-artifact check, a checkout-independent type representation, and focused fixtures covering a control, overlay, collection, and chart. Inherited Density props remain individual rows; external Base UI and native surfaces are deliberately summarized as passthrough sections.

`density-base-ui/component-api` is the small, authored, stable metadata entrypoint for workspace consumers. Its adapter imports `generated/component-api.json`, exposes typed `componentApiMetadata` and `getComponentApi`, and remains the only supported consumer import. The JSON artifact is generated data, not an authored prop source of truth. Density-www's shared API table consumes the stable entrypoint for Button, Dialog, RadioGroup (with Radio as a compatibility alias), AreaChart, and FormActions. CI validates the artifact's freshness, preview variants, and docs membership.

The preview renders finite declared-prop variants directly from generated metadata. `ComponentPreview` renders each route, `componentPreviewRegistry` maps routes to public components, `componentPreviewFixtures` provides required content and controlled interaction state, and `componentPreviewVariants` adds only behavior the metadata cannot describe and intentional multi-prop compositions. These modules keep gallery-only presentation policy out of the public component API.

## Styles

`density-css` owns the public, attribute-driven visual language: shared tokens and composable primitives that are useful beyond one Base UI component. This package owns Base UI-specific anatomy, positioning, and interaction details in component-local stylesheets such as `src/Tooltip/Tooltip.css`, `src/Popover/Popover.css`, and `src/Select/Select.css`. Component-local CSS is optional: keep it only for anatomy and interactions that `density-css` cannot yet express, and reduce it as `density-css` matures.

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
- `Dot` — Decorative status markers.
- `Drawer` — Responsive side or bottom-sheet panels.
- `Fade` — Edge fades for overflowing or layered content.
- `Field` — Labels, hints, errors, and layout for form controls.
- `FormActions` — Reusable layouts for form and overlay actions.
- `Heading` — Section, panel, and chart headings.
- `Histogram` — Distribution charts for numeric values.
- `Input` — Single-line text entry.
- `Label` — Short UI text, captions, and titles.
- `LineChart` — Trends across continuous or ordered data.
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
- `Radio` — Compatibility alias for radio-group selection.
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
  - `pnpm lint` — ESLint enforces Base UI's controlled-component contract as an error; Stylelint and the Density CSS ESLint plugin report hard-coded colors and font sizes as warnings while the token contract settles; the package check rejects legacy Density-prefixed attributes.
  - `pnpm lint` also rejects direct reusable `border`, `border-radius`, and `box-shadow` CSS declarations; its small allowlist covers documented anatomy and state exceptions.
  - `pnpm test` — runs Vitest, jsdom, and Testing Library tests that exercise public contracts through user-facing DOM behavior. Runtime tests are split into focused component files, with shared field-label integration coverage kept together. Drawer has coverage for its popup presentation, padding, and content structure.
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

> **TODO:** Publish consumer-ready presets, and promote Density token findings in this package from warnings to errors after the remaining styles have been migrated.

> **TODO:** Add a `Frame` option for a fancier shared border.

---

## TODO

### Public beta

remove the gap between the textarea and buttons on chat input component

Check progress toward my goal of eliminating custom css from components and using density core only

Skeleton should not be pulsing by default

Tabs have blue text on ios only

Examine all the package.json files of all packages in density. Find package scripts that are concatenated lists of other script files. Come up with a strategy for cleaning this up. We may need to install test runners or something else.

Generated component API docs

- Move generated component API metadata closer to public source types, using type-adjacent JSDoc or equivalent declarations, so the central annotation JSON no longer becomes a brittle second source of truth.
- Broaden the generated-API CI gate to run the standard type, lint, spellcheck, formatting, and unit-test checks, and add an explicit cross-system finite-preview-variant drift check.
- Move public component source directories under `src/components/`, keeping charts, component API metadata, shared helpers, and tests as supporting subsystems. Update internal imports and the public index in one mechanical refactor.
- Simplify preview variant generation to consume shared executable finite values from component metadata. Remove legacy type-string and fallback arrays while retaining curated fixtures and behavior scenarios.

Big questions

- Evaluate `mix-blend-mode` for translucent borders and skeletons after their depth-responsive tokens have seen product use.

General component fixes

- Chart - Combine `AreaChart`, `BarChart`, `Histogram`, `LineChart`, `PieChart`, and `ScatterPlot` into one `Chart` component.
- Resize - show example with real library for resizing
- Tabs - support an IDE-style close button through a `dismissable` prop, with valid sibling tab and close controls rather than nested buttons.
- MacTrafficLights - make part of `Window`
- Icons on Toolbars for ex should inherit the text color of the parent, is this a density thing or lucide thing?
- Standardize dismissal and visibility APIs across overlays and persistent components after product use establishes the right controlled-state contract.
- Dialog should use Close to close it, drawer and popover too
- Inputs need prefixes and suffixes, icons (like search)
- Support secondary text prop for checkboxes, checkbox groups, and radios
- Drawer - all example drawers should have the same Lorem ipsum text and then a full width button that’s says “ok”. Allow drawer dragging from anywhere in the drawer? Add configurable Drawer sides after the responsive right-side desktop and bottom-sheet mobile behavior has been validated in product use?
- Define a controlled, trigger-free `Popover` and `PreviewCard` anchoring contract, then remove their trigger props without losing accessible positioning.
- Investigate a trigger-slot API for overlays, including trigger-free anchoring for `Popover` and `PreviewCard`.
- Add keyboard navigation and responsive behavior to Toolbar when a real caller establishes the required interaction contract.
- Chat messages should use one level of depth lower for the user messages than its depth prop, unless its depth prop is 0 in which case use 1. Use a utility for finding this and extract it to its own file. Find places where we find a size relative to another size, such as ListItem subtitle size, and extract that logic to the same file.
- Allow passing baseUI props as base-ui-select-props etc.
- have a utility that handles taking children, children start, and children and props. This utility could be used or combined with the existing Toolbar. It could be used in ItemList—which may just be a combo of this utility and a presentation=button
- Add advanced vertical Navigation patterns for nested, collapsible, or richer sidebar menus.
- Consider making Tree chevrons opt-in by default, and standardize Accordion and Tree interaction presentations with Navigation, ListItem, and Button.
- Indent prop for tree padding
- Support Tree gaps and child hairlines simultaneously.
- `Table` still needs sorting, bulk/multiselect row selection, and row-highlighting parity with `ListItem`'s emphasis-driven hover for selection states (see the matching `density-css` TODO for table row highlighting)

More component fixes

- Accordion should take a header padding and panel padding props, just like we do header depth and panel depth. Accordion size should affect the accordion content too. Right now the accordion content doesn't seem to be affected by the size prop.
- Dismissible alerts should put the X on the far right side, not in line with the content.
- Chart axes should use the step-down size from the current size for the size of their axes labels. That is, if the chart is medium, the axes labels should be size small.
- Avatar sizes aren't appearing correctly in the Density-Base-UI preview package, but they do seem to work on Density-WWW
- Badges should have font weight 400
- button colors don't seem to be coming through on density-base-ui preview colors page. they work on density-www though
- the chat message examples in the density-base-ui preview don't include timestamps, please add. see density-examples AI chat for examples
- density-base-ui preview checkbox examples seem to have both Sizes and "size" prop demos, why both? are there two props?
- close buttons should never stretch to fill space, always keep their aspect ratio
- clicking an "Open" button on the Command example in density-base-ui preview doesn't open the command window
- please add more content to the children of "Content" in density-base-ui preview, see density-www for a good example. please ensure the children use the secondary text color for their main text while we're at it
- where we use "Scrollable content" in density-base-ui preview, use multiple lines of text so we can see it better
- don't accept a children prop for Skeleton component and remove skeleton children from density-base-ui preview
- close buttons should never stretch to fill space, always keep their aspect ratio
- The shared square-button behavior now fixes width to match the current Density height. Browser-verified in the Close gallery; focused tests, typecheck, formatting, spellcheck, and diff checks pass.
- clicking an "Open" button on the Command example in density-base-ui preview doesn't open the command window
- please add more content to the children of "Content" in density-base-ui preview, see density-www for a good example. please ensure the children use the secondary text color for their main text while we're at it
- where we use "Scrollable content" in density-base-ui preview, use multiple lines of text so we can see it better
- don't accept a children prop for Skeleton component and remove skeleton children from density-base-ui preview
- in density-base-ui preview, spinner should have a label prop with various options too, esp in the orientation example
- stat examples do not appear at all in density-base-ui preview
- add a padding prop to the table class and each row cell item. the overall padding should affect the table wrapper, and the cell item padding should affect each cell
- the toast component seems to have lost its padding in density-base-ui preview but not density-www, please fix
- use Skeletons in toolbar examples in density-base-ui preview a la density-www
- please edit the Command component in density-base-ui to position roughly 20% from the top of the screen, and not shift down as suggestions are added and removed. it should also have the most aggressive shadow we currently have.
- clicking "Open" on the density-base-ui preview command examples doesn't open any window, please verify in browser and fix
- replace "Dialog content" with a Skeleton component.
- For badges, replace "Representative content" with "Badge"
- for ChatMessage, move the timestamp row outside of the container with the background for user messages.
- remove "representative content" from the Dot component examples in density-base-ui preview. if they are being passed as children to Dot, remove the children prop from Dot if possible
- use Skeleton in the examples for Panel in density-base-ui preview instead of "Representative content"
- all examples for Timeline in density-base-ui preview should have 3+ entries
- toasts in density-base-ui preview don't have padding, please verify in browser density-base-ui preview
- use skeletons instead of "Representative content" for the View examples in density-base-ui preview
- also use skeletons in density-base-ui preview for the Window examples. window close "x" buttons that appear when dismissable is passed should appear in the upper right like on Popover. The Popover examples show no "x" except for the dismissable examples, but then both true and false show the "X"
- show more props for pagination examples in density-base-ui preview
- button should have type="button" by default, or just not in the examples
- add tests to the density-base-ui demos for various conditions besides literal props. for ex, button should be tested as a type=button, type=submit, anchor, span, div, etc.

More mobile support

- Tests? What?

Charts

- Maybe use recharts for now?
- Charts render nothing but a loading spinner until client JS measures their real width; pages that never hydrate (e.g. static SSR-only previews) show that spinner indefinitely instead of a chart.
- PieChart - Add a solid pie variant.

New components

- Add component: Autocomplete
- Add component: Calendar
- Add component: ChartAxis with a Density-owned API that does not expose internal D3 scale types.
- Add component: Chat reasoning
- Add component: Chat embed files list
- Add component: Code blocks, inline code
- Add component: Collapsible, also based on Base UI, for a button trigger styled collapsible component similar to accordion.
- Add component: Dropdown
- Add component: Fieldset
- Add component: File upload
- Add component: Form
- Add component: Legend for charts etc
- Add component: Menu
- Add component: Menubar
- Add component: Menu item
- Add component: Meter
- Add component: Navigation menu
- Add component: Number input field
- Add component: Otp field
- Add component: Pin field / OTP
- Add component: Properties definition list
- Integrate `ResizeRail` with `Panel` using [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) for pointer and keyboard resizing.
- Add component: Timeline track list, for lane-and-clip layouts like an editor timeline
- Add component: Video/media preview, a sized media surface with a real aspect ratio

Visualization

- Legends
- Chart CSS vars (in and out)

Code checks

- More/better tests

Publishing

- Set up npm package
- Decide whether `density-base-ui` and `density-css` should ship one shared user-facing skill. `density-css` currently excludes its `skills` directory from package distribution, so resolve that contract first.

Clean/refactor

- Move details of each component from readme to component level readme, keeping a summary of each at the top.
- Move to all deps to peer deps
- Add a note to the density-base-ui README to add individual readme files for each component (under "later")

## Launch

- Final package QA

## Later

Layout

- Consider `children`, `childrenStart`, and `childrenEnd` slots for View, and using the shared pattern in Toolbar and ListItem. Evaluate shared `children`, `childrenStart`, and `childrenEnd` slots for View, Toolbar, and ListItem. Toolbar - consider more global and centered slot behavior after View's slot contract is defined.

- Restore Dialog, AlertDialog, Drawer, Tooltip, Popover, and PreviewCard depth only when their popup surfaces visibly respect it.
- Reconsider whether Panel should restore higher-level `title`, `childrenStart`, and `childrenEnd` slots after real layout use establishes their shared anatomy.
- Reconsider custom render props after the simpler component APIs stabilize
- Support uncontrolled UI after the controlled APIs are stable
- Mirror the controlled-only linting rule in TypeScript after the public API shape settles
- Infer Separator orientation from its context.
