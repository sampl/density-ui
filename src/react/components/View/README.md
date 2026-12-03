# View

## Intended use

Generic flex or grid layout.

## Implementation details

- View fills the available width by default. Set `width="auto"` to use the surrounding layout's automatic width instead.
- Set `height="full"` to fill a parent with a definite height. The parent and surrounding layout still determine any minimum height, and caller CSS can override the height.
- It defaults to unpadded vertical flex, with gaps based on the current Density size. An explicit size sets the scope for size-aware descendants.
- Padding is local and defaults to `"none"`. `"none"`, `"sm"`, `"md"`, and `"lg"` multiply size- and theme-derived insets by 0, 0.75, 1, and 1.5. A View's padding does not change padding on its children. Caller CSS can override the local inset.
- Set orientation, alignment, and justification to arrange children. Gap accepts `none` or a Density size. Wrapping applies to flex layouts.
- Use `alignContent` to distribute grid tracks or wrapped flex lines within extra cross-axis space. It accepts start, center, end, stretch, between, around, or evenly. Use `justifyItems` to position grid items within their inline-axis tracks; it accepts the same values as align. Neither setting changes individual child alignment.
- Set `flex="fill"` on a child View to grow and shrink from a zero basis. Use `flex="grow"` to start from its automatic flex basis. A direct Density flex parent lets either child shrink below its content size along the parent's main axis.
- Set `flex="fixed"` on a child View to keep its automatic flex basis without growing or shrinking. Use `width="auto"` as well when a child in a horizontal row should size to its content.
- With `layout="grid"`, set `columns` to a positive integer for equal-width columns that can shrink below their content width. Caller inline styles can override these column tracks.
- For mixed grid tracks, pass a list to `columns` or `rows`. Use `"auto"` for automatic sizing, `"fill"` for an equal share of the available space that can shrink below content width or height, or `"min-content"` and `"max-content"` for intrinsic sizing. Caller CSS can override these lists at narrower widths. Flex layouts and empty lists leave tracks to CSS.
- For an action bar, use a horizontal View with nested groups at the edges. Use a grid with two flexible side tracks and a content-sized middle track when the center group needs its own alignment. Place groups explicitly when a track is empty. The caller supplies any accessibility roles and keyboard behavior.
- Set a depth from -2 to 2 to paint an absolute themed surface. Zero paints the base surface. Omit depth to leave the View transparent. Emphasis sets context for interactive descendants.
- Dimensional themes pair each depth with a gradient, edge shading, and elevation. Negative depths look recessed and positive depths look raised without changing layout or spacing. Explicit shadow utilities replace outer elevation while retaining the surface edges; the none shadow utility removes all shadows.
- A primary, secondary, or tertiary emphasis scope also sets foreground strength for text. Controls can choose their own appearance while inheriting the scope's emphasis.
- Set `border={true}` or `border="border"` for the standard Density outline without changing layout. Use `false` or `"none"` to clear the outline. Omit the prop to leave the outline alone.
- Use `"block-start"`, `"block-end"`, `"inline-start"`, or `"inline-end"` to add a one-pixel border on that logical side. Pass an array to combine edges. Edge borders participate in layout. Debug mode highlights both the outline and edge borders.
- Set `radius` to a Density size or `"full"` to round the surface. Use `"none"` to clear its rounding or omit the prop to leave the existing radius alone.
- Set `overflow` to control what happens when content exceeds the View. Use `"visible"` to let it extend past the edges, `"hidden"` to conceal it, `"clip"` to conceal it and disable scrolling, `"auto"` for native scrolling as needed, or `"scroll"` for a persistent native scroll area. Omit the prop to leave overflow to the surrounding styles. Caller CSS can override the setting.
- Use `overflowX` and `overflowY` to choose overflow separately for the horizontal and vertical axes. Each overrides `overflow` on its own axis, subject to the browser's standard overflow rules.
- Set `scroll="vertical"`, `"horizontal"`, or `"both"` to wrap content in a ScrollArea with axes independent of layout orientation. Boolean `true` follows the View's orientation; `false` leaves children directly in the View. Constrain the View's height for vertical scrolling or its width for horizontal scrolling. Use an inner View to apply layout and spacing to the scrolled items.
- Scrollbars appear on interaction by default. Set `scrollbarVisibility="always"` to keep them visible or `"none"` to hide them while preserving scrolling. Set `scrollAnchor="bottom"` to start at the latest content and follow updates while at the bottom. Set `showReturnToBottom` to show a return action when the reader scrolls away.
- Set `loading` to replace children with a centered Spinner and accessible loading announcement. Customize its label with `loadingLabel`.
- Set `empty` explicitly to replace children with the shared EmptyState; `emptyState` supplies its title, subtitle, icon, and optional action. View does not infer emptiness from its children.
- Set `error` to replace all children with the shared ErrorState. Error takes priority over loading, which takes priority over empty.
- ErrorState and EmptyState are also public standalone components. Both accept a title, subtitle, optional icon above the title, size, and optional caller-owned action with a label, callback, and disabled state. Titles use the shared Text title typography. `description` remains a compatible alias for `subtitle`; an explicit subtitle takes precedence. EmptyState’s `emphasis` controls title and subtitle text, defaulting to tertiary; it supports the same emphasis values as Text. Icons keep their own presentation. Error actions use tertiary destructive styling; empty actions use secondary styling independently of text emphasis.

## TODO

### Later

- Revisit how a single-column grid should let its track shrink below the content width. Today an explicit column count of one opts into that behavior.
- Decide how View should expose ScrollArea's optional edge fades and their surface depth when scrolling is enabled.
- Add keyboard navigation and responsive behavior to toolbar layouts when a real caller establishes the required interaction contract.

### Maybe

- Consider `children`, `childrenStart`, and `childrenEnd` slots for View, and using the shared pattern in toolbar layouts and List. Consider more global and centered toolbar slot behavior after View’s slot contract is defined.
- Reconsider whether to restore the former Panel’s higher-level `title`, `childrenStart`, and `childrenEnd` slots after real layout use establishes their shared anatomy.
