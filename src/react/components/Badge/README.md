# Badge

## Intended use

Short status, category, or count labels.

## Implementation details

- Badge renders short status text with component-local badge styling.
- Badge stays sized to its content, including inside flex and grid layouts.
- Text badges use size- and theme-scaled horizontal padding. Icon-only badges retain their compact circular target without padding.
- Leading and trailing content slots accept icons, decorative dots, or other compact content alongside the main label.
- Slot SVG icons scale with the badge's text size. Filled and colored badges use the label color for these icons. Neutral outline and ghost badges use the step-down text color. Other slot content keeps its own size and color.
- A single occupied slot without main content or a dismiss control becomes a compact circle. Null, undefined, booleans, empty strings, and arrays containing only empty content count as absent; zero remains visible content.
- Give meaningful icon-only badges an accessible name and image role, and hide redundant icons from assistive technology when text already supplies their meaning.
- Set `dismissable` to add a Close x and handle it with `onDismiss`.
- Set `color` to `destructive`, `warning`, or `success` for semantic status labels, and combine it with an appearance and emphasis tier.
- Badge inherits emphasis unless its optional `emphasis` prop sets one explicitly.
- Neutral badge fills use the theme’s item color. Outline and ghost badges keep transparent backgrounds.
- Filled primary badges without a semantic color use the background and text colors of a resting primary button.
- Debug mode highlights badge text and inherited icon colors in red.
