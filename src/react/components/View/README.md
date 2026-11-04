# View

## Intended use

Generic flex or grid layout.

## Implementation details

- View is the generic flex or grid layout primitive. It fills the available width unless its `style` overrides that width.
- It defaults to vertical flex, with padding and gaps based on the current Density size. An explicit size sets the scope for size-aware descendants. Set `padding={false}` to remove the View's inset. Caller CSS can override the padding.
- Set orientation, alignment, and justification to arrange children. Gap accepts `none` or a Density size. Wrapping applies to flex layouts.
- Use depth for a themed surface and emphasis to set context for interactive descendants.
- Set `border="border"` for the standard Density outline without changing layout, or `border="none"` to clear it. Omitting border leaves the outline alone. Debug mode highlights the standard outline in red.
- View provides the surface and layout foundation for Panel and Toolbar.

## TODO

### Later

- Support filling available space, shrinking within bounded layouts, and sizing to content without custom minimum dimensions, flex rules, or width overrides.
- Share layout controls between View and Panel, including common grid arrangements and explicit alignment of grid content.
