# ChatInput

## Intended use

Message composers with inline controls.

## Implementation details

- ChatInput renders a textarea composer with a same-size submit button.
- It defaults to a bordered `presentation="input"` wrapper with `padding="md"`, accepts `border={false}` for a flush composer, inherits its emphasis for the submit button unless callers set `submitEmphasis`, and provides `childrenStart` and `childrenEnd` control slots; legacy `optionsContent` remains before the end slot.
