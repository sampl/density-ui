# View

## Intended use

Generic flex or grid layout.

## Implementation details

- View fills the available width by default. Set `width="auto"` to use the surrounding layout's automatic width instead.
- It defaults to vertical flex, with padding and gaps based on the current Density size. An explicit size sets the scope for size-aware descendants. Set `padding={false}` to remove the View's inset. Caller CSS can override the padding.
- Set orientation, alignment, and justification to arrange children. Gap accepts `none` or a Density size. Wrapping applies to flex layouts.
- With `layout="grid"`, set `columns` to a positive integer for equal-width columns that can shrink below their content width. Flex layouts and invalid counts leave the column layout to CSS. Caller inline styles can override the width and column tracks.
- Set a depth from -2 to 2 to paint an absolute themed surface. Zero paints the base surface. Omit depth to leave the View transparent. Emphasis sets context for interactive descendants.
- A primary, secondary, or tertiary emphasis scope also sets foreground strength for text. Controls can choose their own appearance while inheriting the scope's emphasis.
- Set `border="border"` for the standard Density outline without changing layout, or `border="none"` to clear it. Omitting border leaves the outline alone. Debug mode highlights the standard outline in red.
- Toolbar uses View for its surface and layout.
- Set `scroll` to wrap content in a ScrollArea along the View's orientation. Constrain the View's height for vertical scrolling or its width for horizontal scrolling. Use an inner View to apply layout and spacing to the scrolled items.
- Scrollbars appear on interaction by default. Set `scrollbarVisibility="always"` to keep them visible or `"none"` to hide them while preserving scrolling. Set `scrollAnchor="bottom"` to start at the latest content and follow updates while at the bottom. Set `showReturnToBottom` to show a return action when the reader scrolls away.
- Set `loading` to replace children with a centered Spinner and accessible loading announcement. Customize its label with `loadingLabel`.
- Set `empty` explicitly to replace children with the shared EmptyState; `emptyState` supplies its title, subtitle, icon, and optional action. View does not infer emptiness from its children.
- Set `error` to replace all children with the shared ErrorState. Error takes priority over loading, which takes priority over empty.
- ErrorState and EmptyState are also public standalone components. Both accept a title, subtitle, optional icon above the title, size, and optional caller-owned action with a label, callback, and disabled state. Titles use the shared Text title typography. `description` remains a compatible alias for `subtitle`; an explicit subtitle takes precedence. EmptyState’s `emphasis` controls title and subtitle text, defaulting to tertiary; it supports the same emphasis values as Text. Icons keep their own presentation. Error actions use tertiary destructive styling; empty actions use secondary styling independently of text emphasis. State presentations render independently of View, so Toolbar can compose View safely.

## TODO

### Later

- Support shrinking within bounded layouts and filling flex space without custom minimum dimensions or flex rules.
- Support mixed grid track sizes and explicit alignment of grid content.
- Fold Toolbar into View once View supports start, middle, and end groups with a dedicated center track. Migrate the remaining centered bars to that layout.
