# FormActions

## Intended use

Reusable right-aligned action rows for forms and overlays.

## Implementation details

- FormActions is a composable layout wrapper around arbitrary action controls.
- Shared Core layout keeps actions right-aligned, wrapping with the current size's gap and no wrapper padding.
- `FormAction` describes the shared declarative action shape used by overlays.
