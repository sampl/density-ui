# Density React

- [Density UI](../../README.md).

- The React ESLint rule `no-interactive-card-content` rejects nested controls in CheckboxCards and RadioCards item titles, subtitles, and custom content.
- Enable it as an error in consumer ESLint configurations.
- It follows inline content and local constants, including import aliases and namespaces.
- Custom component internals, imported content, and dynamic expressions require caller review.
- Use CheckboxGroup and RadioGroup for standard controls.
- Their former `card` option has moved to CheckboxCards and RadioCards; set `showIndicator` to retain the visible control.
- [DatePicker](../../src/react/components/DatePicker/README.md), [TimePicker](../../src/react/components/TimePicker/README.md), and [ColorPicker](../../src/react/components/ColorPicker/README.md) use native browser form controls with shared field styling and controlled string values.
- Date and time values keep their standard formats without time zone conversion.
- ColorPicker combines a clickable swatch with hex text entry and reports lowercase six-digit hex colors.
- Input and NumberInput add-ons use the theme’s step-down text color for inherited text and icons, switching to the diagnostic foreground in debug mode.
- Input and NumberInput keep at least two characters of editable width beside their add-ons while shrinking to fit narrow Field columns.
- [Avatar](../../src/react/components/Avatar/README.md) accepts content at its upper-left and lower-right corners.
- Documentation and gallery examples include status dots, icons, and company logo images.
- Supporting text uses one lower neutral contrast step than its main text: primary to secondary, secondary to tertiary, and tertiary stays tertiary.
- Heading subtitles inherit their emphasis context; ChatMessage footers, List subtitles, checkbox and radio subtitles (including cards), Toast subtitles, and Field hints use the same relationship while preserving each component’s main-text color.
- Disabled List row text shares the disabled foreground, status Toast text shares the status foreground, and Field errors retain destructive color.
- ChatMessage reveals its timestamp and actions together on hover or when the message contains focus.
- The footer reserves its space so revealing it keeps the message height steady, and its actions stay in the normal Tab order.
- Private React CSS utilities share supporting-icon color policy across Badge, Navigation, Tree, List, Button and Select indicators, and Pagination and ScrollArea buttons.
- Direct SVG slots need no wrapper; nested controls, ordinary Button content, and custom Select icons keep their own color behavior.
- Indicator geometry stays separate, preserving 12px disclosure and 16px standalone variants.
- Built-in chevrons in Button, Select, Accordion, Tree, Pagination, and ScrollArea use the theme’s step-down color.
- Primary Button, Select, and Pagination controls and disabled controls with a dedicated foreground use their control foreground.
- Button's `showChevron` defaults to `false`; Select's defaults to `true`.
- Standalone icons that follow the text color use the step-down color in Accordion, Alert, Heading, List, Navigation, Tabs, Timeline, Toast, Tree, and neutral outline and ghost Badge slots.
- Filled and colored Badge icons use the badge foreground.
- Status and control states with their own icon foreground preserve that contrast.
- DropdownMenu provides actions, native links, separators, and nested menus from a caller-owned trigger.
- It shares compact row presentation and leading/trailing row slots with ContextMenu and Command while keeping menu behavior separate.
- See [DropdownMenu](../../src/react/components/DropdownMenu/README.md).
- List renders standalone groups of links, button actions, and static content from items with stable IDs.
- Enabled primary links and buttons share one Tab stop.
- Up and Down move between them, and Home and End jump to the first and last.
- Separate controls remain tabbable, and callers own the current or active row.
- Marquee scrolls static content continuously to the left at a configurable speed in pixels per second (40 by default).
- Its gap controls item spacing and the seam between repeats, defaulting to the inherited size’s gap.
- Hover and keyboard focus pause motion; reduced motion and stopped speeds show one horizontally scrollable sequence.
- Visual repeats are hidden from assistive technology and inert; use non-interactive content without element IDs.
- Overlays share restrained entry and exit motion, with faster dismissal: anchored popups fade and subtly scale from their anchor; Dialog, AlertDialog, and Command fade and scale with their backdrop; Drawer slides from its screen edge.
- Reduced motion and immediate transitions are instant.
- Filtering an open popup does not replay its entry.
- React exposes single-component APIs with controlled interactive state, data-driven collection items, and explicit overlay triggers.
- Padding is local to each component: none, sm, md, and lg scale size- and theme-derived insets by 0, 0.75, 1, and 1.5. View defaults to none; padded components default to md. Parent padding does not change descendant components.
- Standard height-based insets consume shared Core padding lengths, including intrinsic text-entry spacing. Navigation default item gaps, ChatInput control gaps, checkbox and radio control-to-text gaps, and compact menu and option-group gaps use the same lengths to follow size and theme padding. Text-entry controls retain their existing API without a padding prop. Special message proportions, gap-based insets, and fixed icon targets keep their own geometry.
- Repository lint warns for each remaining default-gap reference in production component, shared, and chart source. Use shared padding lengths for spacing; review geometry and public gap behavior before migrating a warning. Core size context and explicit gap APIs remain supported.
- Keep compound Base UI parts private.
- InfoHover owns a circled information trigger: brief tooltips open on hover or focus; rich popovers open on activation.
- Other overlays retain explicit caller-owned triggers.
- InfoHover and Close use fixed low trigger padding, between an unpadded and standard Button.
- Ruler shows document ticks and controlled cursor positions. It chooses major spacing automatically and divides each interval into five parts by default.
- Set the distance between major ticks in document units, the number of equal divisions per interval, or both. The distance must be positive and finite, and the division count must be a positive whole number. Invalid spacing hides the ruler.
- Ruler draws up to 2,000 ticks. For four beats per bar, use a four-beat interval with four divisions.
- Applications own document scale, origin, and canvas coordinates.
- Optional depth paints one of seven absolute themed surfaces from −3 to 3. Omit it on Ruler to leave the surrounding surface visible.
- Progress, Slider, MeterLinear, MeterRadial, and Spinner share item-colored tracks and primary, secondary, or tertiary foreground colors for active fills, arcs, and slider thumbs.
- Emphasis follows the surrounding scope unless set explicitly and defaults to primary without a scope.
- Inherited semantic colors and explicit scalar or stacked meter colors remain intact.
- Slider keeps its focus, disabled, and keyboard behavior.
- See [Slider](../../src/react/components/Slider/README.md).
- KeyboardShortcut displays an entire platform-aware shortcut in one box, adapting the primary modifier to Command or Ctrl.
- It does not register keyboard handlers.
- View fills the available width by default and can opt into automatic width or full height.
- Child Views can fill available flex space, grow from their content size, or keep their size.
- Grids support equal-width columns and mixed rows or columns that size to content or fill available space.
- View can distribute grid tracks or wrapped flex lines and align grid items within their tracks.
- Custom scrolling can follow layout orientation or select vertical, horizontal, or both axes independently.
- View accepts a border prop for a full outline or one or more logical edges.
- See [View](../../src/react/components/View/README.md).
- View can clip its layout box or use native scrolling on either axis.
- Use ScrollArea for custom scrollbars, edge fades, or scroll anchoring.
- [Window](components/Window/README.md) accepts a custom header or up to three toolbar groups. The middle group centers across the window. On narrow windows, the toolbar scrolls while the OS controls stay fixed.
- MeterLinear shows horizontal or vertical measurements; MeterRadial shows rings and partial arcs with optional static center content.
- Both use Base UI meter semantics, support continuous or equal-block scalar readings and separate stacked-quantity mode, and keep actual overflow in value text while capping the visual fill.
- Progress, Slider, and both meters separate size from track thickness: small, medium, and large thicknesses are 2px, 4px, and 6px, defaulting to small. Stacked sections have small visual gaps.
- Radial physical sizes match Avatar from 8px through 44px, including shared tiny sizes. Omitted size inherits its scope, with a 28px root default. Larger chart diameters remain caller-owned. Tiny radial strokes cap at one quarter of the diameter to keep the center open; put small-ring readings in nearby text or a tooltip.
- Radial partial arcs are symmetric over the top with a bottom opening, controlled by their sweep.
- Values are opt-in; callers supply readable category breakdowns.
- Use Progress for task completion.
- Segmented linear meters round each block individually so the outer track does not clip the first and last blocks.
- A single MeterLinear reading can use a solid color or fixed color bands. As the reading rises, it reveals more of each band while preserving gaps between blocks.
- Set band boundaries in the meter’s units, starting at the minimum and increasing strictly below the maximum. Invalid boundaries preserve the reading in the default solid color.
- Scalar meters can use theme chart colors or shared Density colors, or keep the surrounding emphasis foreground.
- Pie slices and stacked meter items cycle through the five categorical chart colors.
- Heatmap shows square activity cells on a grid.
- Values set opacity, and size scales the full grid, including the squares and gaps.
- The gallery compares the default chart color, a chart-wide color, and individual cell colors in seven-row grids, plus a one-row spark view.
- Both use fourteen columns.
- CameraPreview overlays a still image or SVG with an inline caption in a translucent top bar.
- Enable hover zoom to zoom and pan the image while the caption and its optional leading and trailing content stay in place.
- Reduced motion keeps the image stationary.
- Optional media controls request playback changes and seeking from the caller.
- Canvas fills a bounded area with a caller-owned scene.
- It defaults to a dotted surface at depth `-1` and also supports grid and plain backgrounds.
- Canvas stacks overlays that share an anchor, keeping each overlay's own surface and padding.
- CanvasOverlay anchors controls above the scene with a solid, frosted, or transparent surface.
- CanvasOverlay defaults to md padding; use `padding="none"` for a flush overlay.
- Zoom defaults to a vertical plus and minus pair. Horizontal Zoom places minus first. Both layouts support a slider between the buttons and independent disabled states.
- Its slider keeps a uniform rail without an active fill.
- The caller owns the zoom level and can place the control in CanvasOverlay.
- Map widgets work as standalone controls or indicators.
- The compass takes a heading and reports requested rotations, the location dot shows optional accuracy and a pulse, and the scale legend converts screen distance to metric or imperial distance.
- MapMarker places a dot, swatch, or outlined label at a caller-positioned map coordinate without taking up layout space.
- The label sits above the indicator by default and can move to any side.
- A label-only marker stays centered.
- A tooltip opens on hover or keyboard focus.
- A popover opens on hover or activation.
- Give an indicator-only marker an accessible name when it opens an overlay.
- Debug mode highlights stepped foregrounds, Tree child guides, text entry placeholders, compass markings, the location marker, and the scale legend in red.
- Native field, framed input, composer, and empty Select placeholders use the theme placeholder color; Debug mode highlights them in red.
- The same Debug toggle also shows CSS-only attribute labels on the deepest hovered eligible element; see [Core](../core/README.md) for browser support and limits.
- Components inherit core debug foregrounds.
- When component-owned text, icons, lines, or other anatomy set their own colors, add local debug styles where needed using `--dn-color-debug`.
- Use outlines for new perimeter highlights so layout stays stable.
- Component API metadata combines compiler-proven props with editorial runtime annotations and related-component guidance.
- Relationships have separately written descriptions in each direction and ship through `density-ui/react/component-api`; the website uses the same data for See also bullets in Docs and Related preview tabs.
- Regenerate metadata explicitly with `pnpm generate:component-api`; builds check freshness without rewriting it.

## Components

- [Accordion](components/Accordion/README.md).
- [Alert](components/Alert/README.md).
- [AlertDialog](components/AlertDialog/README.md).
- [AreaChart](components/AreaChart/README.md).
- [Avatar](components/Avatar/README.md).
- [Badge](components/Badge/README.md).
- [BarChart](components/BarChart/README.md).
- [Breadcrumb](components/Breadcrumb/README.md).
- [Button](components/Button/README.md).
- [ButtonGroup](components/ButtonGroup/README.md).
- [ChatInput](components/ChatInput/README.md).
- [ChatMessage](components/ChatMessage/README.md).
- [Checkbox](components/Checkbox/README.md).
- [CheckboxCards](components/CheckboxCards/README.md).
- [CheckboxGroup](components/CheckboxGroup/README.md).
- [Close](components/Close/README.md).
- [ColorPicker](components/ColorPicker/README.md).
- [Combobox](components/Combobox/README.md).
- [Command](components/Command/README.md).
- [Content](components/Content/README.md).
- [ContextMenu](components/ContextMenu/README.md).
- [DatePicker](components/DatePicker/README.md).
- [Dialog](components/Dialog/README.md).
- [Drawer](components/Drawer/README.md).
- [DropdownMenu](components/DropdownMenu/README.md).
- [Fade](components/Fade/README.md).
- [Field](components/Field/README.md).
- [FormActions](components/FormActions/README.md).
- [Heading](components/Heading/README.md).
- [Histogram](components/Histogram/README.md).
- [Indicator](components/Indicator/README.md).
- [Input](components/Input/README.md).
- [Legend](components/Legend/README.md).
- [LineChart](components/LineChart/README.md).
- [List](components/List/README.md).
- [Navigation](components/Navigation/README.md).
- [Pagination](components/Pagination/README.md).
- [PieChart](components/PieChart/README.md).
- [Popover](components/Popover/README.md).
- [PreviewCard](components/PreviewCard/README.md).
- [Progress](components/Progress/README.md).
- [RadioCards](components/RadioCards/README.md).
- [RadioGroup](components/RadioGroup/README.md).
- [ResizeRail](components/ResizeRail/README.md).
- [ScatterPlot](components/ScatterPlot/README.md).
- [ScrollArea](components/ScrollArea/README.md).
- [Select](components/Select/README.md).
- [Separator](components/Separator/README.md).
- [Skeleton](components/Skeleton/README.md).
- [Slider](components/Slider/README.md).
- [Spinner](components/Spinner/README.md).
- [Stat](components/Stat/README.md).
- [Switch](components/Switch/README.md).
- [Table](components/Table/README.md).
- [Tabs](components/Tabs/README.md).
- [Text](components/Text/README.md).
- [Textarea](components/Textarea/README.md).
- [TimePicker](components/TimePicker/README.md).
- [Timeline](components/Timeline/README.md).
- [Toast](components/Toast/README.md).
- [Toggle](components/Toggle/README.md).
- [ToggleGroup](components/ToggleGroup/README.md).
- [Tooltip](components/Tooltip/README.md).
- [Tree](components/Tree/README.md).
- [View](components/View/README.md).
- [Window](components/Window/README.md).

## TODO

### Later

Layout:

- Explore an explicit inherited `componentPadding` scope separately from each component's local padding.

Form controls:

- Add a drag-to-adjust scrub area to NumberInput, such as dragging its unit indicator to change the value.

Shared behavior:

- Standardize dismissal and visibility APIs across overlays and persistent components after product use establishes the right controlled-state contract.
- Allow passing Base UI props as `base-ui-select-props`, etc.
- More mobile support.
- Support uncontrolled UI after the controlled APIs are stable.
- Mirror the controlled-only linting rule in TypeScript after the public API shape settles.

### Maybe

- Expose `textOrientation` on CameraPreview for its embedded Heading title and subtitle, keeping vertical text as the default.
- Icons on Toolbars, for example, should inherit the text color of the parent. Is this a Density thing or a Lucide thing?
- Investigate a trigger-slot API for overlays, including trigger-free anchoring for Popover and PreviewCard.
- Reconsider custom render props after the simpler component APIs stabilize.
