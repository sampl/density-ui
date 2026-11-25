# TimePicker

## Intended use

- Select a time with the browser's native time input.
- The caller owns a 24-hour `HH:mm` string, with seconds when enabled by `step`. Clearing reports an empty string; values have no date or time zone.

## Implementation details

- Shares Input's appearance, emphasis, sizes, add-ons, and optional label, hint, and error treatment.
- Forwards native input attributes, including time bounds, step, form association, disabled, and read-only states. The ref targets the input.
- The browser owns the time chooser, locale-specific display, keyboard editing, and native validation. The submitted value retains the standard time format.
- Unit tests verify controlled changes, clearing, field semantics, bounds, and form values. Check time-chooser interaction in the local component preview on each supported browser.
- See the package-level `../../../../README.md` for repository development and shared styling intent.

## TODO

### Later

- Migrate the native time input to a headless time-picker library while keeping the public controlled form interface.
