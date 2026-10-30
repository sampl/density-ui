# View

## Intended use

Generic flex or grid layout.

## Implementation details

- View is the generic flex or grid layout primitive. It fills the available width unless its `style` overrides that width.
- It defaults to a vertical flex layout with local padding and the current size scope's gap; it supports orientation, boolean padding, explicit gap, alignment, justification, flex wrapping, and optional depth or emphasis.
