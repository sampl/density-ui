# Text

## Intended use

Short UI text, captions, and titles.

## Implementation details

- Text renders Density text typography as a span by default, supports semantic elements through `as`, inherits or sets `size` and `emphasis` presentation scopes, and applies size-aware title typography with `title`.
- Use primary, secondary, and tertiary emphasis to set foreground strength.
- Plain string children can fade in comma-separated parts with `animate`, preserving punctuation and whitespace. Parts appear 0.15 seconds apart; rich children stay static. Animation is off by default and replays only on mount or `animationKey` changes, not content updates.
- Use Text for app UI text, Stat for numeric presentation, and Content for long-form copy.

- Debug mode explicitly highlights Text foregrounds, including titles and ordinary text inside scroll surfaces that reset inherited text color. Outside debug mode, normal inherited, emphasis, and semantic colors remain unchanged.
