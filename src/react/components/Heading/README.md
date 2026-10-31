# Heading

## Intended use

Section, panel, and chart headings.

## Implementation details

- Heading renders a title, optional subtitle, and optional start and end slots for section and chart headings; its size and emphasis inherit from the nearest presentation scope unless explicitly set. It has local padding by default; use `padding={false}` when a containing surface already provides it.
- The title and subtitle fill the available space between optional slots. Omitting a leading icon keeps the title at the start and trailing actions at the opposite edge, without reserving an empty icon slot.
