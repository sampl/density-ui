# Content

## Intended use

Long-form prose and reading content.

## Implementation details

- Content renders prose-like children with component-local typography, defaults to an `article` element, and centers a responsive 70-character reading measure.
- Headings have four spacing units above and two below; horizontal rules have four on each side. The first and last children keep flush outer margins.
- Horizontal rules and table dividers share the regular border color with Separator and View.
- Block quotes use the strong border color.
- Lists reserve space for multi-digit markers at the start of the line and keep wrapped text aligned beneath the first line.
