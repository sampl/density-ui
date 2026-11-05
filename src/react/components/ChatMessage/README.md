# ChatMessage

## Intended use

Chat conversation turns.

## Implementation details

- Message bodies retain primary text contrast; footer metadata uses secondary contrast and smaller typography within the same local foreground context.

- ChatMessage distinguishes user and agent turns, renders its body at the surrounding size scope, can animate agent string content by comma-separated parts with `animate`, can replay an enabled animation when `animationKey` changes, renders content updates immediately without replaying, and can render optional time and action content beneath it in lower typography.

- User bubbles default to 8px of vertical padding and 12px of horizontal padding at a 16px root font size, scaled by the theme padding factor independently of message size. Set `padding={false}` to remove it. Filled user bubbles use Density's small corner radius even when padding is disabled; agent messages remain unpadded and unfilled, and footer metadata stays outside the bubble.
