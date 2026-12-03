# ChatMessage

## Intended use

Chat conversation turns.

## Implementation details

- Message bodies retain primary text contrast; footer metadata uses secondary contrast and smaller typography within the same local foreground context.
- User bubbles use the theme's item color, independent of the surrounding depth. Agent turns remain unfilled.

- ChatMessage distinguishes user and agent turns, renders its body at the surrounding size scope, can animate agent string content by comma-separated parts with `animate`, can replay an enabled animation when `animationKey` changes, renders content updates immediately without replaying, and can render optional time and action content beneath it in lower typography.

- The timestamp and actions share a footer that reserves its space and appears when the message is hovered or contains focus. Tab reaches footer controls in their normal order, and devices without hover show the footer continuously.

- User bubble insets follow the inherited size, local padding, and theme padding factor. Padding defaults to `"md"`. Medium size with normal padding retains 8px vertically and 12px horizontally at a 16px root font size. Set `padding="none"` to remove the bubble inset without changing descendant controls. Filled user bubbles use Density's small corner radius even when padding is disabled; agent messages remain unpadded and unfilled, and footer metadata stays outside the bubble.

## TODO

### Later

- Find places where we find a size relative to another size, such as List subtitle size, and extract that logic to a shared utility.
