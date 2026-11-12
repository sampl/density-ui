# Text

## Intended use

Short UI text, captions, and titles.

## Implementation details

- Text renders Density text typography as a span by default, supports semantic elements through `as`, inherits or sets `size` and `emphasis` presentation scopes, and applies size-aware title typography with `title`.
- Use primary, secondary, and tertiary emphasis to set foreground strength.
- Set `fontFamily="mono"` for short labels, identifiers, and timestamps that need the theme’s monospace font. Text uses the theme’s default font otherwise.
- Set `wrap={false}` to keep text on one line or `wrap` to restore normal wrapping within a single-line scope. Omit the prop to inherit white-space behavior.
- Plain string children can fade in comma-separated parts with `animate`, preserving punctuation and whitespace. Parts appear 0.15 seconds apart; rich children stay static. Animation is off by default and replays only on mount or `animationKey` changes, not content updates.
- Use Text for app UI text, Stat for numeric presentation, and Content for long-form copy.

- Debug mode explicitly highlights Text foregrounds, including titles and ordinary text inside scroll surfaces that reset inherited text color. Outside debug mode, normal inherited, emphasis, and semantic colors remain unchanged.
