# Density Base UI

React components built with Base UI for Density, a design system for data-dense user interfaces.

## Architecture

- Wraps Base UI components with single React component APIs and Density presentation attributes
- Uses `presentation`, `emphasis`, and `size` component props that render to `data-dn-*` CSS attributes
- Imports the allowed Density attribute values from `density-css`, so the component props stay aligned with the CSS contract
- Imports `density-css` so wrapped components receive the shared styles
- Owns private component stylesheets for anatomy and interaction details that do not yet belong in the shared CSS API
- Exports one React component per Density component, even when the implementation composes multiple Base UI primitives
- `Textarea` uses a native textarea element until Base UI provides a textarea primitive
- `Badge`, `Content`, and `Timeline` use native elements for compact status labels, rich text blocks, and ordered activity streams
- `ButtonGroup` uses a native `div` because Base UI does not provide a button group primitive
- `MacTrafficLights` uses native button elements for macOS-style window controls
- `PageTabs` uses native button elements for document-style page tab strips
- `Panel` uses a native `div` for flex layout containers with optional padding
- `Toolbar` uses a native `div` with start, middle, and end child slots in horizontal or vertical layouts
- `WindowMockup` uses a native `div` for empty desktop app window previews
- `Tree` composes Base UI accordion primitives internally for simple nested disclosure lists
- Debug mode helpers set or remove `data-dn-debug-mode` on `document.body` for Density CSS diagnostics
- `Field` uses native elements for shared form labels, hints, and vertical or horizontal field layout
- Charts are responsive SVG wrappers backed by D3 scales and shapes; their frame, scales, axes, tooltip, and empty state are private shared modules

## API

Each public component is a single React component with props. Do not export compound parts like `SectionTabs.Tab` or `Dialog.Popup`.

Interactive state must be controlled by React props. Do not expose uncontrolled public props such as `defaultValue`, `defaultChecked`, `defaultOpen`, `defaultSelected`, `defaultExpanded`, `defaultPressed`, `defaultInputValue`, `defaultSelectedValue`, `defaultSnapPoint`, or `defaultTriggerId`. Action-only components such as `Button` can remain event-only because they do not own persistent UI state.

Use data props for the common path:

- Collection components use `items`
- Items use stable `id` or `value`, `label`, and optional component-specific fields like `content`, `children`, `active`, or `disabled`
- Components that need custom rendering expose focused scoped slots such as `renderItem`, `renderTab`, `renderPanel`, `renderTrigger`, or `renderContent`
- Overlay components accept `trigger`, `title`, `description`, `children`, and `actions` props instead of exposing portal, backdrop, popup, title, description, and close parts

Density props map directly to Density CSS attributes:

- `presentation` renders `data-dn-presentation`
- `emphasis` renders `data-dn-emphasis`
- `depth` renders `data-dn-depth`
- `size` renders `data-dn-size`

## Styles

`density-css` owns the public, attribute-driven visual language: shared tokens and presentation styles that are useful beyond one Base UI component. This package owns Base UI-specific anatomy, positioning, and interaction details in component-local stylesheets such as `src/Tooltip.css`, `src/Popover.css`, and `src/Select.css`.

Component-owned styles live beside the owning component, use `density-css` custom properties for visual values, and use stable `dn-base-ui-*` classes for internal component parts. They must not add new public `data-dn-*` attributes. Move a local rule into `density-css` only after it has a second real consumer and its API can be expressed as a durable, generic Density attribute contract.

Debug mode is controlled with `setDensityDebugMode`, `getDensityDebugMode`, and `toggleDensityDebugMode`. These helpers are browser-safe and return inactive state when `document.body` is unavailable.

Controls default to `size="md"`. Button-like controls default to `presentation="button"`, overlay surfaces use the shared `presentation="overlay"` contract from `density-css`, button and toggle groups default to `presentation="button-group"`, and input-like controls default to `presentation="input"`. Checkbox, radio, and switch controls do not render a Density presentation attribute because their anatomy is component-owned.

`Field` accepts one control child and optional `label`, `hint`, and `orientation` props. It renders labels as `data-dn-presentation="label"` with `size="sm"` and `emphasis="primary"`, renders hints with secondary emphasis, and wires generated ids plus `aria-describedby` into the child. Built-in form controls accept `label`, `hint`, and `fieldOrientation`; they only render a `Field` wrapper when a label or hint is provided.

For `Checkbox` and `Switch`, `label` is the outer field label. Use `children` for inline clickable control text.

`CheckboxGroup` and `RadioGroup` accept `size` for the option size. `Radio` remains available as a compatibility alias for `RadioGroup`.

`Checkbox`, `CheckboxGroup`, `RadioGroup`, `Slider`, and `Switch` use private component styles for their control anatomy while keeping colors, spacing, focus, and sizing driven by Density CSS variables.

`Toolbar` defaults to `orientation="horizontal"`, `depth="1"`, `size="md"`, and `padding="md"`. Use `childrenStart`, `childrenMiddle`, and `childrenEnd` to place arbitrary content into start, centered middle, and end slots. With `orientation="vertical"`, those slots become top, centered middle, and bottom. Toolbar does not manage item selection, keyboard navigation, or responsive behavior; callers provide any required semantics, state, and buttons or links.

`Panel` defaults to `size="md"`, `depth="1"`, `orientation="vertical"`, and `padding="md"`. Its `padding` prop accepts `none` or any Density size, independently from `size`. Use `title` for a visible compact panel heading and `nativeTitle` for the native DOM title attribute. Set `padding="none"` for flush layout wrappers. Set `border` to `true` for a full outline border that does not change layout dimensions.

`Tree` stacks root rows and nested children vertically by default, while still allowing callers to override root and panel layout styles.

Supported components:

- `Accordion`
- `AlertDialog`
- `Avatar`
- `Badge`
- `Button`
- `BarChart`
- `ButtonGroup`
- `Checkbox`
- `CheckboxGroup`
- `ChatMessage`
- `Combobox`
- `ContextMenu`
- `Content`
- `Dialog`
- `Drawer`
- `Fade`
- `AreaChart`
- `Field`
- `Input`
- `Histogram`
- `ListItem`
- `LoadingSpinner`
- `LineChart`
- `MacTrafficLights`
- `PageTabs`
- `Panel`
- `WindowMockup`
- `Popover`
- `PieChart`
- `PreviewCard`
- `Progress`
- `Radio`
- `RadioGroup`
- `ScrollArea`
- `ScatterPlot`
- `Select`
- `Slider`
- `Stat`
- `Switch`
- `SectionTabs`
- `Textarea`
- `Timeline`
- `Tree`
- `Tooltip`
- `Toolbar`
- `Toggle`
- `ToggleGroup`

`ListItem` is the shared row primitive for button-like list rows, tabs, accordion targets, select targets, and combobox targets. It always renders the outer control with `data-dn-presentation="button"` and `data-dn-emphasis="ghost"`, while its title and subtitle render nested label presentation spans so text sizing and truncation stay predictable. The subtitle renders one Density size smaller than the ListItem size, clamped at `2xs`. Its wrapper intentionally grows to fit stacked title/subtitle content instead of inheriting the fixed button height. Use its `as` prop when a Base UI primitive needs ListItem anatomy without losing its own accessibility and state wiring.

Charts accept data objects rather than SVG children. Cartesian charts use `{ x, y, label? }`, value charts use `{ label, value }`, and histograms accept numeric values. All require `aria-label`, support an optional visible title and semantic chart color, and offer a `spark` mode that hides axes and uses a compact height while retaining mark tooltips. Charts measure their rendered width and recalculate D3 geometry instead of stretching SVG marks; pie charts use the measured frame to preserve circular geometry. Charts accept `size` (default `sm`) and `emphasis` (default `secondary`); visible titles, axes, empty states, and tooltips use these props through the shared label presentation contract.

`Badge` renders short status text with `data-dn-presentation="badge"`. `Content` renders prose-like children with `data-dn-presentation="content"` and an optional `as` element. `Timeline` renders ordered item data with title, optional detail, optional metadata, and optional start/end slots.

Future components should keep the public API high-level:

- Any new components need corresponding docs in the documentation package
- Start with the smallest prop shape that covers the docs example
- Prefer item objects over JSX children for repeated rows, options, tabs, and menu items
- Add render props only when callers need to customize labels or content without controlling internal Base UI anatomy
- Keep Base UI primitive props internal unless exposing them is necessary for controlled state or accessibility
- Keep Density prop names consistent with this package and `density-css`

## Linting

Linting warns when component styles or inline defaults use hard-coded colors or font sizes instead of Density tokens.

## Testing

Runtime component tests use Vitest, jsdom, and Testing Library to exercise public component contracts through user-facing DOM behavior.

Runtime tests are split into focused component files, with shared field-label integration coverage kept together.

Drawer has documented pending test coverage because the component is already known to be broken. Fix Drawer before promoting those tests into active runtime coverage.

---

## TODO

Components

- The chat input should take a border prop. If it’s false then don’t use a presentation=input wrapper. If it’s true (default) then render inside a presentation=“input”. Pass false to the chat input in the IDE example in density-www
- make the circles on the timeline a little larger and closer to the top of the row
- Button groups should have a gap of 1px between buttons, like section tabs?
- Remove the renderItem API for the radio ideally
- Add an “active” prop to the ListItems in combo boxes, select lists etc when they are selected instead of the text “selected” we have now
- Give the chat input a submitEmphasis prop, and use it for the submit button emphasis. In the IDE full app example pass a secondary value to this prop
- The histogram should default to not grouping data, use thin bars instead
- The pie chart example uses the same color for all items so the whole chart is just orange
- Accordions should render Panel components for their children.
- Dialogs, alert dialogs, and drawers should have a much larger default padding
- Area charts should have fill that fades from a color to transparent when it reaches the bottom
- Chat messages should use one level of depth lower for the user messages than its depth prop, unless its depth prop is 0 in which case use 1. Use a utility for finding this and extract it to its own file. Find places where we find a size relative to another size (list item for ex) and extract that logic to the same file.

Charts

- Add padding support to chart frames without changing chart mark geometry.
- Add a public `ChartAxis` component with a Density-owned API that does not expose internal D3 scale types.

New components

- Add a new component called Page Navigation with options for horizontal or vertical menus.
- Need a resize component to integrate with Panel using [https://github.com/bvaughn/react-resizable-panels]
- Add keyboard navigation and responsive behavior to Toolbar when a real caller establishes the required interaction contract.
- Migrate applicable future status bars and navigation rails to the generic Toolbar.

Add card header utility for accordion? Should take title, subtitle, childrenStart, childrenEnd. Utility for children start/end? View util?

---

Please help me investigate. I’m considering whether or not I should make the Panel component an abstract View component that handles background color, font color, borders, orientation of either vertical or horizontal, etc. Some things I want to do:

- have a utility that handles taking children, children start, and children and props. This utility could be used or combined with the existing Toolbar. It could be used in ItemList—which may just be a combo of this utility and a presentation=button
- Vertical Global Nav may just be a Toolbar with a vertical orientation.

### Private beta

- Allow passing baseUI props as base-ui-select-props etc.
- Add a public `Legend` component for charts.
- Data table with multiselect table rows
- Chart default: grid of dotted lines on both axes
- More/better tests
- Remove the “attribute” column from props tables in component pages? Or at least link to the attribute in the styles section.

### Public beta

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
- Compare vs other design systems?
- Set up npm package

## Launch

- Final package QA

## Later

- Support uncontrolled UI after the controlled APIs are stable
- Mirror the controlled-only linting rule in TypeScript after the public API shape settles
