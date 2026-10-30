# ChatInput

## Intended use

Message composers with inline controls.

## Implementation details

- ChatInput renders a textarea composer with flush controls below it; controls retain their own inline spacing and the submit button matches the textarea size.
- It defaults to a bordered `presentation="input"` wrapper with local padding, accepts `padding={false}` or `border={false}` for a flush composer, inherits its emphasis for the submit button unless callers set `submitEmphasis`, and provides `childrenStart` and `childrenEnd` control slots; legacy `optionsContent` remains before the end slot.
