# ChatMessage

## Intended use

Chat conversation turns.

## Implementation details

- Message bodies retain primary text contrast; footer metadata uses secondary contrast and smaller typography within the same local foreground context.

- ChatMessage distinguishes user and agent turns, renders its body at the surrounding size scope, can animate string content by comma-separated parts with `animate`, can replay an enabled animation when `animationKey` changes, and can render optional time and action content beneath it in lower typography.
