# ChatInput

## Intended use

Message composers with inline controls.

## Implementation details

- ChatInput renders a textarea composer with flush controls below it; spacing between controls follows the size and theme padding factor, and the submit button matches the textarea size.
- Debug mode colors the composer placeholder red in both bordered and flush layouts.
- The default bordered wrapper uses size-derived padding and medium-radius corners. The text area has additional inset inside the frame. Set `border={false}` for a flush composer.
- Keyboard focus outlines the composer frame. Disabled composers show the disabled field treatment and disable Send; caller-provided controls keep their own disabled state.
- A composer associated with a form outside its DOM subtree sends through that same form.
- The submit button inherits composer emphasis unless callers set `submitEmphasis`. Use `appearance` for the composer and `submitAppearance` to override the submit button’s treatment. Legacy `optionsContent` remains before the end control slot.
