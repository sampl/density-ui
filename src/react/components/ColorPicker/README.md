# ColorPicker

## Intended use

- Choose an opaque color with a native swatch picker or the adjoining hex text field.
- Accept three-digit hex such as `#abc` and six-digit hex such as `#aabbcc`, and report lowercase six-digit hex through the controlled callback. Other CSS color formats and alpha are unsupported.

## Implementation details

- Incomplete or invalid text stays editable without changing the selected color. Leaving the field restores the last valid color and normalizes valid text.
- The native swatch always reflects the controlled color. External value changes replace an unfinished draft.
- Shares Input's appearance, emphasis, sizes, add-ons, and optional label, hint, and error treatment. The ref and field label target the hex text field; the native swatch's accessible name includes the field label when supplied.
- Submits one canonical color value under the supplied name. Disabled affects both controls; read-only keeps the text selectable and disables the native swatch.
- Unit tests verify normalization, invalid drafts, swatch changes, external resets, field semantics, and form values. Check the native color dialog in the local component preview on each supported browser.
- See the package-level `../../../../README.md` for repository development and shared styling intent.

## TODO

### Later

- Migrate the native color input to a headless color-picker library while keeping the controlled form interface and adjoining text entry.
