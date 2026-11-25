# DatePicker

## Intended use

- Select a calendar date with the browser's native date input.
- The caller owns the date as a `YYYY-MM-DD` string. Clearing reports an empty string; dates have no time zone conversion.

## Implementation details

- Shares Input's appearance, emphasis, sizes, add-ons, and optional label, hint, and error treatment.
- Forwards native input attributes, including date bounds, step, form association, disabled, and read-only states. The ref targets the input.
- The browser owns the calendar, locale-specific display, keyboard editing, and native validation. The submitted value retains the standard date format.
- Unit tests verify controlled changes, clearing, field semantics, bounds, and form values. Check calendar interaction in the local component preview on each supported browser.
- See the package-level `../../../../README.md` for repository development and shared styling intent.

## TODO

### Later

- Migrate the native date input to a headless date-picker library while keeping the public controlled form interface.
