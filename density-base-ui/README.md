# Density Base UI

React components built with Base UI for Density, a design system for data-dense user interfaces.

## Architecture

- Wraps Base UI components with single React component APIs and Density presentation attributes
- Uses `presentation`, `emphasis`, and `size` component props that render to `data-dn-*` CSS attributes
- Imports the allowed Density attribute values from `density-css`, so the component props stay aligned with the CSS contract
- Imports `density-css` so wrapped components receive the shared styles
- Owns private component stylesheets for anatomy and interaction details that do not yet belong in the shared CSS API
- Exports one React component per Density component, even when the implementation composes multiple Base UI primitives
- Debug mode helpers set or remove `data-dn-debug-mode` on `document.body` for Density CSS diagnostics

## API

Each public component is a single React component with props. Do not export compound parts like `SectionTabs.Tab` or `Dialog.Popup`.

Interactive state must be controlled by React props. Do not expose uncontrolled public props such as `defaultValue`, `defaultChecked`, `defaultOpen`, `defaultSelected`, `defaultExpanded`, `defaultPressed`, `defaultInputValue`, `defaultSelectedValue`, `defaultSnapPoint`, or `defaultTriggerId`. Action-only components such as `Button` can remain event-only because they do not own persistent UI state.

Use data props for the common path:

- Collection components use `items`
- Items use stable `id` or `value`, `label`, and optional component-specific fields like `content`, `children`, `active`, or `disabled`
- Overlay components accept `trigger`, `title`, `description`, `children`, and `actions` props instead of exposing portal, backdrop, popup, title, description, and close parts

Density props map directly to Density CSS attributes:

- `presentation` renders `data-dn-presentation`
- `emphasis` renders `data-dn-emphasis`
- `depth` renders `data-dn-depth`
- `size` renders `data-dn-size`

## Presentation scopes

`size` and `emphasis` are inherited presentation scopes in the light DOM. When a size-aware or emphasis-aware component omits either prop, it uses the nearest ancestor `data-dn-size` or `data-dn-emphasis` value; without a scope, Density's root presentation defaults apply. Supplying a prop renders an explicit child attribute and overrides the ancestor scope.

Scopes do not cross React portals or Shadow DOM. Give overlay content explicit `size` and `emphasis` props when it must match a surrounding scope.

## Styles

`density-css` owns the public, attribute-driven visual language: shared tokens and presentation styles that are useful beyond one Base UI component. This package owns Base UI-specific anatomy, positioning, and interaction details in component-local stylesheets such as `src/Tooltip.css`, `src/Popover.css`, and `src/Select.css`.

Component-owned styles live beside the owning component, use `density-css` custom properties for visual values, and use stable `dn-base-ui-*` classes for internal component parts. They must not add new public `data-dn-*` attributes. Move a local rule into `density-css` only after it has a second real consumer and its API can be expressed as a durable, generic Density attribute contract.

Debug mode is controlled with `setDensityDebugMode`, `getDensityDebugMode`, and `toggleDensityDebugMode`. These helpers are browser-safe and return inactive state when `document.body` is unavailable.

## Components

- `Accordion` is controlled through `value` and `onValueChange`, fills its available width, and keeps its square-edged triggers flush with each other and their panels. Its compact toolbar-like headers use `data-dn-presentation="button"`, include a panel-style border, support optional start and end content, and use depth `1` by default. Expanded content renders in a bordered `Panel` at depth `2` with `padding="sm"` by default; callers may set per-item panel padding to `none` for flush sidebar compositions.
- `AlertDialog` uses `presentation="overlay"`, `depth="1"`, and `padding="xl"` for popup surfaces by default.
- `AreaChart` accepts data objects rather than SVG children, requires `aria-label`, uses responsive SVG/D3 internals, and supports a zero-baseline or padded data-range y-axis.
- `Avatar`
- `Badge` renders short status text with `data-dn-presentation="pill"`.
- `BarChart` accepts data objects rather than SVG children, requires `aria-label`, and uses responsive SVG/D3 internals.
- `Button` uses the root `md` presentation context unless an ancestor supplies a size scope. Its controlled `selected` prop applies each emphasis's persistent selected state, separately from pointer active and keyboard focus states.
- `ButtonGroup` uses a native `div` because Base UI does not provide a button group primitive, and defaults to `presentation="button-group"`.
- `Checkbox` uses private control anatomy styles; `label` is the outer field label, and `children` is inline clickable control text.
- `CheckboxGroup` accepts `size` for the option size and uses private control anatomy styles.
- `ChatInput` renders a textarea composer with a submit button. It defaults to a bordered `presentation="input"` wrapper with `padding="md"`, accepts `border={false}` for a flush composer, and lets callers set `submitEmphasis` independently from input emphasis.
- `ChatMessage`
- `Combobox`
- `Content` renders prose-like children with `data-dn-presentation="content"` and an optional `as` element.
- `ContextMenu`
- `Dialog` uses `presentation="overlay"`, `depth="1"`, and `padding="xl"` for popup surfaces by default.
- `Drawer` uses `presentation="overlay"`, `depth="1"`, and `padding="xl"` for popup surfaces by default. It is right-sided on desktop and becomes a bottom drawer below `768px`; a visible mobile handle is its only swipe-dismiss surface.
- `Fade`
- `Field` uses native elements for labels, hints, and vertical or horizontal field layout. Labels and hints inherit Field size stepped down once, clamped at `2xs`, and generated ids plus `aria-describedby` are added to the child. Built-in form controls accept `label`, `hint`, and `fieldOrientation`; they only render a Field wrapper when a label or hint is provided.
- `Histogram` accepts numeric values, requires `aria-label`, and uses responsive SVG/D3 internals.
- `Input` defaults to `presentation="input"`.
- `LineChart` accepts data objects rather than SVG children, requires `aria-label`, uses responsive SVG/D3 internals, and supports a zero-baseline or padded data-range y-axis.
- `ListItem` is the shared row primitive for button-like list rows, tabs, accordion targets, select targets, and combobox targets. It always renders the outer control with `data-dn-presentation="button"` and `data-dn-emphasis="ghost"`, while title and subtitle use nested label spans for predictable sizing and truncation. The subtitle renders one size smaller than the ListItem size, clamped at `2xs`; use `as` when a Base UI primitive needs ListItem anatomy without losing its accessibility behavior.
- `LoadingSpinner`
- `MacTrafficLights` uses native button elements for macOS-style window controls.
- `PageNavigation` uses a native `nav` landmark and a list of native anchors or buttons for app and page menus. It owns horizontal and vertical layout, controlled active state, disabled items, and leading or trailing item content. Items with `href` keep normal anchor behavior while still notifying `onActiveIdChange`; items without `href` render buttons.
- `PageTabs` uses native button elements for document-style tab strips such as editor buffers or terminal pages.
- `Panel` uses a native `div` for flex layout containers. It defaults to `depth="1"`, `orientation="vertical"`, and `padding="md"`; omit `size` and `emphasis` to inherit presentation scopes. `padding` accepts `none` or any Density size, `title` provides a visible compact panel heading, `nativeTitle` maps to the DOM title attribute, `scroll` wraps its body in `ScrollArea`, and `border` adds a full outline border.
- `PieChart` accepts data objects rather than SVG children, requires `aria-label`, measures its frame to preserve circular geometry, and uses responsive SVG/D3 internals.
- `Popover`
- `PreviewCard`
- `Progress` uses its `emphasis` for the indicator color.
- `Radio` remains available as a compatibility alias for `RadioGroup`.
- `RadioGroup` accepts `size` for the option size and uses private control anatomy styles.
- `ScrollArea`
- `ScatterPlot` accepts data objects rather than SVG children, requires `aria-label`, and uses responsive SVG/D3 internals.
- `SectionTabs` tabs size to their labels and truncate labels only beyond `24rem`.
- `Select` keeps its chevron at the trigger's trailing edge.
- `Slider` uses private control anatomy styles.
- `Stat` values inherit their surrounding text color unless directly overridden.
- `Switch` uses private control anatomy styles; `label` is the outer field label, and `children` is inline clickable control text. Its track and thumb respond to `emphasis` and `size`.
- `Textarea` uses a native textarea element until Base UI provides a textarea primitive.
- `Timeline` renders ordered item data with title, optional detail, optional metadata, and optional start/end slots. An item's `childrenStart` replaces its default dot.
- `Toolbar` uses a native `div` with start, middle, and end child slots in horizontal or vertical layouts. It defaults to `orientation="horizontal"`, `depth="1"`, `size="md"`, and `padding="md"`. Toolbar does not manage item selection, keyboard navigation, or responsive behavior; callers provide any required semantics, state, buttons, or links.
- `Toggle`
- `ToggleGroup`
- `Tooltip` uses pill presentation for its popup surface.
- `Tree` is a neutral, controlled nested disclosure list built from Base UI accordion primitives. It keeps root rows and nested children flush and full width by default. Rows are transparent unless an item supplies `depth`; optional `childrenStart` and `childrenEnd` content stays outside the chevron-only disclosure trigger, so consumer actions cannot change branch state. Labels can use `onSelect` independently from expansion, while chevrons alone communicate and control branch state. Consumers such as the IDE own file and folder icon choices.
- `WindowMockup` uses a native `div` for empty desktop app window previews.

Future components should keep the public API high-level:

- Any new components need corresponding docs in the documentation package
- Start with the smallest prop shape that covers the docs example
- Prefer item objects over JSX children for repeated rows, options, tabs, and menu items
- Keep Base UI primitive props internal unless exposing them is necessary for controlled state or accessibility
- Keep Density prop names consistent with this package and `density-css`

## Linting

Linting warns when component styles or inline defaults use hard-coded colors or font sizes instead of Density tokens.

## Testing

Runtime component tests use Vitest, jsdom, and Testing Library to exercise public component contracts through user-facing DOM behavior.

Runtime tests are split into focused component files, with shared field-label integration coverage kept together.

Drawer has runtime coverage for its popup presentation, padding, and content structure.

---

## TODO

### Private beta

Tree component

- Replace Tree's accordion-based internal foundation with a dedicated headless tree primitive once the chosen library can preserve Density's controlled API, independent selection and expansion, keyboard behavior, and neutral start/end item slots.
- Define and test the next Tree interaction contract for independently selected and expanded branches, including whether labels select/navigate and chevrons exclusively expand/collapse. Preserve the current rendered examples until a replacement implementation has been visually verified.

Other component edits

- Add configurable Drawer sides after the responsive right-side desktop and bottom-sheet mobile behavior has been validated in product use.
- Add optional time and actions React Node to chat messages and show it underneath. In the examples add small ghost buttons for copy and refresh in the actions prop.
- Support secondary text prop for checkboxes, checkbox groups, and radios
- Remove the open button from the combo box
- For horizontal orientation of field, move the label down a bit so it’s even with the inputs
- Grill me about what I want from the content wrapper component
- Fix dialog styles. Do we need all the dialog props? Separate the triggers from the dialog, no trigger prop. the only way to trigger a dialog is a controlled state.
- Drawer - all example drawers should have the same Lorem ipsum text and then a full width button that’s says “ok”. Allow drawer dragging from anywhere in the drawer
- Field needs error states
- Inputs need prefixes and suffixes, icons (like search)
- List item should be full width by default
- Loading spinner doesn’t need a “show label” prop
- Remove the emphasis prop from loading spinner
- Loading spinner and slider scrubber should change size with the size prop, like switch etc
- Mac traffic lights should be further spaced out
- Page navigation and Page tabs should hug the text content—check grid layout and the browser here, somethings amiss. They should also have examples with various sizes.
- Size doesn’t appear to affect page tabs
- Like dialog, Preview cards and popovers should also not contain triggers, but be controlled?
- Radio group circles and checkbox squares should scale with size
- Section tabs emphasis prop should only apply to the current tab
- Select dropdown items get cut off, please investigate. Select with primary emphasis has unreadable text in dark mode, it’s not inheriting text correctly
- Create a dot component and use it in the timeline. Remove the custom dot form the metrics dashboard full app example. Scale dot with size.
- Remove label, hint, and field orientation from toggle button since it doesn’t belong on forms

---

### Public beta

Charts

- Add padding support to chart frames without changing chart mark geometry.
- Add a public `ChartAxis` component with a Density-owned API that does not expose internal D3 scale types.

Component fixes

- Add keyboard navigation and responsive behavior to Toolbar when a real caller establishes the required interaction contract.
- Chat messages should use one level of depth lower for the user messages than its depth prop, unless its depth prop is 0 in which case use 1. Use a utility for finding this and extract it to its own file. Find places where we find a size relative to another size, such as ListItem subtitle size, and extract that logic to the same file.
- Allow passing baseUI props as base-ui-select-props etc.
- Add a public `Legend` component for charts.
- Data table with multiselect table rows
- Chart default: grid of dotted lines on both axes
- have a utility that handles taking children, children start, and children and props. This utility could be used or combined with the existing Toolbar. It could be used in ItemList—which may just be a combo of this utility and a presentation=button

New components

- Add a separate component called Collapsible, also based on Base UI, for a button trigger styled collapsible component similar to accordion.
- Add advanced vertical PageNavigation patterns for nested, collapsible, or richer sidebar menus.
- Need a resize component to integrate with Panel using [https://github.com/bvaughn/react-resizable-panels]
- Add a Skeleton component for loading states. Use it in the native Window component examples, and also in Field instead of a real input box.
- Chat reasoning
- Chat embed files list
- Button row / form actions component for forms, popovers, drawers etc
- Add component: number input field
- Add component: navigation menu
- Add component: autocomplete
- Add component: collapsible
- Add component: fieldset
- Add component: form
- Add component: menu
- Add component: menubar
- Add component: meter
- Add component: otp field
- Add component: separator
- Add component: toast

Misc

- break out the files in the root of [src](density/density-ui/density-base-ui/src/) into a src/components folder, and then a deeper folder in there for each component. each component should have a tsx file, a test.tsx test file, and a css file. add a note to the density-base-ui README to add individual readme files for each component (under "later")
- More/better tests
- Compare vs other design systems?
- Set up npm package

## Launch

- Final package QA

## Later

- Reconsider custom render props after the simpler component APIs stabilize
- Support uncontrolled UI after the controlled APIs are stable
- Mirror the controlled-only linting rule in TypeScript after the public API shape settles
