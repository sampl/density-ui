# Density Base UI

React components built with Base UI for Density, a design system for data-dense user interfaces.

## Local preview

This package has no dev site of its own. Run `pnpm start` from `density-www` and check its components pages to preview changes.

## Architecture

- Wraps Base UI components with single React component APIs and Density presentation attributes
- Uses `presentation`, `emphasis`, and `size` component props that render to `data-dn-*` CSS attributes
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

- `presentation` renders `data-dn-presentation`
- `emphasis` renders `data-dn-emphasis`
- `depth` renders `data-dn-depth`
- `size` renders `data-dn-size`
- `hoverVisibility` renders `data-dn-reveal-target` for `hover` or `not-hover`; `always` is the default and omits the attribute

`ghost-primary`, `ghost-secondary`, and `ghost-tertiary` are ghost
emphases for controls and compact text presentations. They inherit through
presentation scopes like other emphasis values. Charts and `Content` keep
their existing semantic emphasis options.

## Presentation scopes

`size` and `emphasis` are inherited presentation scopes in the light DOM. When a size-aware or emphasis-aware component omits either prop, it uses the nearest ancestor `data-dn-size` or `data-dn-emphasis` value; without a scope, Density's root presentation defaults apply. Supplying a prop renders an explicit child attribute and overrides the ancestor scope.

Scopes do not cross React portals or Shadow DOM. Give overlay content explicit `size` and `emphasis` props when it must match a surrounding scope.

## Hover reveals

`ListItem` always acts as a behaviorally inert reveal host. Give a descendant component `hoverVisibility="hover"` or `"not-hover"` to change its visibility while the row is hovered or contains keyboard focus. Hidden targets use `display: none`, so they leave layout and are unavailable to keyboard and assistive-technology users until revealed. `hoverVisibility="always"` is the default and leaves the child unchanged.

## Styles

`density-css` owns the public, attribute-driven visual language: shared tokens and presentation styles that are useful beyond one Base UI component. This package owns Base UI-specific anatomy, positioning, and interaction details in component-local stylesheets such as `src/Tooltip.css`, `src/Popover.css`, and `src/Select.css`.

Component-owned styles live beside the owning component, use `density-css` custom properties for visual values, and use stable `dn-base-ui-*` classes for internal component parts. They must not add new public `data-dn-*` attributes. Move a local rule into `density-css` only after it has a second real consumer and its API can be expressed as a durable, generic Density attribute contract.

Debug mode is controlled with `setDensityDebugMode`, `getDensityDebugMode`, and `toggleDensityDebugMode`. These helpers are browser-safe and return inactive state when `document.body` is unavailable.

## Components

- `Accordion` is controlled through `value` and `onValueChange`, fills its available width, and keeps its square-edged triggers flush with each other and their panels. Its compact toolbar-like headers use `data-dn-presentation="button"`, include a panel-style border, support optional start and end content, and use depth `1` by default. Items hide their rotating disclosure chevron by default; set `chevronPosition` to `start` or `end` to show one. End content and an end chevron share an aligned trailing control group, in that order. Visible chevrons use size-aware alignment at their selected control edge. Items may also set their own header depth. Expanded content renders in a bordered `Panel` at depth `2` with `padding="sm"` by default and transitions smoothly when opening and closing; callers may set per-item panel padding to `none` for flush sidebar compositions. Set `fill` when an Accordion fills a height-constrained parent, then set `scroll` on items whose expanded content should fill its available space and scroll independently.
- `AlertDialog` uses `Heading` for its accessible title, subtitle, and optional header slots, and uses `presentation="overlay"` and `padding="xl"` for popup surfaces by default.
- `AreaChart` accepts data objects rather than SVG children, requires `aria-label`, supports a zero-baseline or padded data-range y-axis (`spark` always uses the data range), and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget. Set `animate` to draw its trend line from start to end; it defaults to `false`.
- `Avatar` uses shared Density sizes and inherits its size scope when omitted.
- `Badge` renders short status text with `data-dn-presentation="pill"`.
- `BarChart` accepts data objects rather than SVG children, requires `aria-label`, and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget. Set `animate` to reveal bars from the bottom; it defaults to `false`. Set `showXAxisLabels={false}` for dense categorical series when bar focus and hover reveal individual labels.
- `Button` uses the root `md` presentation context unless an ancestor supplies a size scope. Its controlled `selected` prop applies each emphasis's persistent selected state, separately from pointer active and keyboard focus states. `ghost-secondary` and `ghost-tertiary` provide less prominent resting actions while retaining `ghost-primary` interaction treatment.
- `ButtonGroup` uses a native `div` because Base UI does not provide a button group primitive, and defaults to `presentation="button-group"`.
- `Checkbox` uses private control anatomy styles; its low-contrast filled control keeps a stable size while the selected checkmark can overflow it, and keyboard focus adds a focus ring. `label` is the outer field label, and `children` is inline clickable control text.
- `CheckboxGroup` accepts `size` for the option size and uses private control anatomy styles.
- `ChatInput` renders a textarea composer with a same-size submit button. It defaults to a bordered `presentation="input"` wrapper with `padding="md"`, accepts `border={false}` for a flush composer, inherits its emphasis for the submit button unless callers set `submitEmphasis`, and provides `childrenStart` and `childrenEnd` control slots; legacy `optionsContent` remains before the end slot.
- `ChatMessage` distinguishes user and agent turns, renders its body at the surrounding size scope, can animate string content by comma-separated parts with `animate`, can replay an enabled animation when `animationKey` changes, and can render optional time and action content beneath it in lower typography.
- `Combobox` uses its text input as the only open and filter control; it has no separate dropdown button. Its emphasis applies only to the input, while its popup always uses overlay presentation.
- `Content` renders prose-like children with `data-dn-presentation="content"`, defaults to an `article` element, and centers a responsive 70-character reading measure.
- `ContextMenu` composes Base UI's right-click and long-press menu behavior with Density item styling. Its consumer-owned trigger must forward its ref and every received prop to the interactive DOM root so Base UI can attach its interaction handlers.
- `Dialog` uses `Heading` for its accessible title, subtitle, and optional header slots, and uses `presentation="overlay"` and `padding="xl"` for popup surfaces by default.
- `Dot` renders a size-aware decorative status dot.
- `Drawer` uses `Heading` for its accessible title, subtitle, and optional header slots, and uses `presentation="overlay"` and `padding="xl"` for popup surfaces by default. It is right-sided on desktop and becomes a bottom drawer below `768px`; a visible mobile handle is its only swipe-dismiss surface.
- `Fade` fills its positioned parent and constrains its gradient to the requested edge size.
- `Field` uses native elements for labels, hints, error messages, and vertical or horizontal field layout. Labels and supporting text inherit Field size stepped down once, clamped at `2xs`, and generated ids plus `aria-describedby` are added to the child. Set `errorMessage` to replace the hint, mark the control invalid, and give its outline and supporting text destructive color. Built-in form controls accept `label`, `hint`, `errorMessage`, and `fieldOrientation`; they render a Field wrapper when any supporting prop is provided.
- `Histogram` accepts numeric values, requires `aria-label`, and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget. Set `animate` to reveal bars from the bottom; it defaults to `false`.
- `Input` defaults to `presentation="input"`.
- `Label` renders Density label typography as a span by default, supports semantic elements through `as`, inherits or sets `size` and `emphasis` presentation scopes, and applies size-aware title typography with `title`. Use Label for app UI text, Stat for numeric presentation, and Content for long-form copy.
- `LineChart` accepts data objects rather than SVG children, requires `aria-label`, supports a zero-baseline or padded data-range y-axis (`spark` always uses the data range), and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget. Set `animate` to draw its line from start to end; it defaults to `false`.
- `ListItem` is the shared full-width row primitive for button-like list rows, tabs, accordion targets, select targets, and combobox targets. It always renders the outer control with `data-dn-presentation="button"` and `data-dn-emphasis="ghost-primary"`, while title and subtitle use nested label spans for predictable sizing and truncation. The subtitle renders one size smaller than the ListItem size, clamped at `2xs`; use `as` when a Base UI primitive needs ListItem anatomy without losing its accessibility behavior.
- `Spinner` renders a size-aware progress indicator with an optional visible status label.
- `MacTrafficLights` uses native button elements for macOS-style window controls and inherits its surrounding size scope.
- `NumberAnimation` counts a numeric value from zero when `animate` is set; change `animationKey` to replay an enabled animation.
- `Navigation` uses a native `nav` landmark and a list of native anchors or buttons for app and page menus. It owns horizontal and vertical layout, controlled active state, disabled items, and leading or trailing item content. Horizontal items hug their contents, while vertical items fill the navigation width. Active items use Button's secondary emphasis; inactive items use `ghost-primary`. Items with `href` keep normal anchor behavior while still notifying `onActiveIdChange`; items without `href` render buttons. Its `tabStyle` defaults to `button` and accepts the shared `physical-tab` and `underline-tabs` presentations.
- `Panel` composes `View` for its flex layout and defaults to `depth="1"`, `orientation="vertical"`, and `padding="md"`; omit `size` and `emphasis` to inherit presentation scopes. `padding` and `gap` accept `none` or any Density size, `nativeTitle` maps to the DOM title attribute, `scroll` wraps its body in `ScrollArea`, `scrollbarVisibility` defaults to `hover` and accepts `always` for persistent scrubbers, and `border` adds a full outline border.
- `PieChart` accepts data objects rather than SVG children, requires `aria-label`, measures its frame before paint to preserve circular geometry and avoid resize flashes, separates slices with a 1px background-revealing gap, accepts `padding`, and uses responsive SVG/D3 internals.
- `Popover` uses `Heading` for its accessible title and subtitle inside an overlay popup.
- `PreviewCard` uses `Heading` for its optional title and subtitle inside a hover or focus preview.
- `Progress` uses its `emphasis` for the indicator color and keeps its neutral track visible.
- `Radio` remains available as a compatibility alias for `RadioGroup`.
- `RadioGroup` accepts `size` for the option size and uses private control anatomy styles; its low-contrast filled control keeps a stable size while its selected dot can overflow it, and keyboard focus adds a focus ring.
- `ScrollArea` uses transparent tracks and compact, low-contrast thumbs around overflowing content. `scrollbarVisibility` defaults to `hover`, which reveals scrubbers during hover, scrolling, or keyboard focus; set it to `always` for persistent scrubbers.
- `ScatterPlot` accepts data objects rather than SVG children, requires `aria-label`, supports a zero-baseline or padded data-range y-axis (`spark` always uses the data range), and uses responsive SVG/D3 internals that measure before paint to avoid resize flashes, accept `padding`, and default to a dotted grid on both axes with a shared pixel-spacing tick budget.
- `Tabs` is the controlled tab primitive for selectable sections and document navigation. Its items have optional panels; it accepts horizontal or vertical orientation, typed `gap`, `padding`, `size`, emphasis, and the shared button, physical-tab, or underline-tabs presentations. Use `value` and `onValueChange`, and omit item content for document navigation.
- `Heading` renders a title, optional subtitle, and optional start and end slots for section and chart headings; its size and emphasis inherit from the nearest presentation scope unless explicitly set.
- `Separator` wraps Base UI's semantic separator, defaults to horizontal, and accepts `orientation="horizontal"` or `orientation="vertical"`. Its shared `data-dn-presentation="separator"` styling renders identically on a generic element and a native `hr`, so consumers can choose either semantic element without changing the divider color.
- `Select` keeps the shared low-emphasis disclosure chevron at the trigger's trailing edge.
- `Skeleton` renders a decorative, size-aware loading placeholder. It fills its available width at control height by default; use `pulse={false}` for a static placeholder.
- `Slider` uses private control anatomy styles, with a visible full-span rail and centered thumb.
- `Stat` labels use secondary label color, while values and units use the shared number and label presentations with the Stat emphasis. Numeric values can count up from zero with `animate` and replay when `animationKey` changes; string values stay static for formatted values. The value uses the base typeface by default; set `monospace` for monospaced tabular digits.
- `Switch` uses private control anatomy styles; `label` is the outer field label, and `children` is inline clickable control text. Its track and thumb respond to `emphasis` and `size`; omitted emphasis uses a neutral filled track, while `outline` uses a bordered track.
- `Table` renders `columns` and `rows` data as a native table, always wraps it in a horizontal `ScrollArea`, and is `size`-aware with header text one step down from body text. `dividers`, `zebra`, `hover`, and `border` are opt-in.
- `TextAnimation` reveals comma-separated text parts when `animate` is set; change `animationKey` to replay an enabled animation.
- `Textarea` uses a native textarea element until Base UI provides a textarea primitive.
- `Timeline` renders ordered item data with title, optional detail, optional metadata, and optional start/end slots. An item's `childrenStart` replaces its default size-aware `Dot`; set `showHairline` to connect markers vertically.
- `Toolbar` uses a native `div` with start, middle, and end child slots in horizontal or vertical layouts. It defaults to `orientation="horizontal"`, `depth="1"`, `size="md"`, and `padding="md"`. Toolbar does not manage item selection, keyboard navigation, or responsive behavior; callers provide any required semantics, state, buttons, or links.
- `Toggle`
- `ToggleGroup`
- `Tooltip` uses pill presentation for its popup surface.
- `Tree` is a controlled accessible nested tree built with React Aria Components. `selectedId` and `expandedIds` are independent controlled state. Clicking a branch row selects it and toggles its expansion, while its default start-positioned chevron toggles only expansion. Branch items may set `chevronPosition` to `start`, `end`, or `none`; `none` hides the icon while retaining the accessible expansion control and aligned rows. Visible chevrons use size-aware alignment at their selected control edge. Rows are transparent unless an item supplies `depth`; selected rows use the selected button treatment. Nested groups indent their children, and `showChildHairline` adds a hairline beside each group. Optional `childrenStart` and `childrenEnd` content keeps embedded controls from activating the row. Consumers such as the IDE own file and folder icon choices.
- `Window` uses a native `div` for empty desktop app window previews.
- `View` is the generic flex or grid layout primitive. It defaults to a vertical flex layout with `padding="md"` and the current size scope's gap; it supports orientation, explicit padding and gap, alignment, justification, flex wrapping, and optional depth or emphasis.

Future components should keep the public API high-level:

- Any new components need corresponding docs in the documentation package
- Start with the smallest prop shape that covers the docs example
- Prefer item objects over JSX children for repeated rows, options, tabs, and menu items
- Keep Base UI primitive props internal unless exposing them is necessary for controlled state or accessibility
- Keep Density prop names consistent with this package and `density-css`

## Code checks

- Internal contributors run:
  - `pnpm ts` — checks the public React APIs.
  - `pnpm lint` — ESLint enforces Base UI's controlled-component contract as an error; Stylelint and the Density CSS ESLint plugin report hard-coded colors and font sizes as warnings while the token contract settles; the package check rejects legacy Density-prefixed attributes.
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

---

## TODO

### Public beta

by default, select lists should be standard weight font, not heavier
remove the gap between the textarea and buttons on chat input component

Big questions

- Opacity strategy - Lots of subtle things overlay, like hairlines and checkboxes on backgrounds. Need a strategy for transparent items that ensures they appear correctly.
- Resizing panels - document a panel-composition pattern for shared separators so adjacent panels use directional borders instead of overlapping full outlines.

General component fixes

- Combine `AreaChart`, `BarChart`, `Histogram`, `LineChart`, `PieChart`, and `ScatterPlot` into one `Chart` component.
- Combine `Label`, `NumberAnimation`, and `TextAnimation` into one `Text` component.
- Make `MacTrafficLights` part of `Window`.
- Icons on Toolbars for ex should inherit the text color of the parent, is this a density thing or lucide thing?
- Replace the disparate dialog, drawer, and alert action APIs with one consistent form-actions component or prop model.
- Avatar sizes should work
- Do we need all the dialog props? Separate the triggers from the dialog, no trigger prop. the only way to trigger a dialog is a controlled state.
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
- Tabs should support childrenEnd for each tab item. in the tab examples, show a Close component with x in the right of some tabs.

More mobile support

- Tests? What?

Charts

- Charts render nothing but a loading spinner until client JS measures their real width; pages that never hydrate (e.g. static SSR-only previews) show that spinner indefinitely instead of a chart.

Command component

- Use command palette to build a quick-search. Use componentIndex.json to search. Do not include components not built in Density. Add a search icon to the website nav with a CMD+K keyboard shortcut on it.
- Build a command component based on https://ui.shadcn.com/docs/components/base/command
- Add "alias" field to list of components and put common aliases for each component, ie "Alert" should also pop up for searching "Banner", Input should be a result for "Text input", "Text field" etc.
- `Table` still needs sorting, bulk/multiselect row selection, and row-highlighting parity with `ListItem`'s emphasis-driven hover for selection states (see the matching `density-css` TODO for table row highlighting)

New components

- Add component: Alert
- Add component: Autocomplete
- Add component: Breadcrumbs
- Add component: Button row / form actions component for forms, popovers, drawers etc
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
- Add component: Input - Text field
- Add component: Legend for charts etc
- Add component: Menu
- Add component: Menubar
- Add component: Menu item
- Add component: Meter
- Add component: Navigation menu
- Add component: Number input field
- Add component: Otp field
- Add component: Pagination
- Add component: Pin field / OTP
- Add component: Properties definition list
- Add component: Resize - to integrate with Panel using [https://github.com/bvaughn/react-resizable-panels]
- Add component: Timeline track list, for lane-and-clip layouts like an editor timeline
- Add component: Toast
- Add component: Video/media preview, a sized media surface with a real aspect ratio

Visualization

- Category colors
- Legends
- Chart CSS vars (in and out)

Code checks

- More/better tests

Publishing

- Set up npm package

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
