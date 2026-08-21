# Field

## Intended use

Labels, hints, errors, and layout for form controls.

## Implementation details

- Field uses native elements for labels, hints, error messages, and vertical or horizontal field layout.
- Labels and supporting text inherit Field size stepped down once, clamped at `2xs`, and generated ids plus `aria-describedby` are added to the child.
- Set `errorMessage` to replace the hint, mark the control invalid, and give its outline and supporting text destructive color.
- Built-in form controls accept `label`, `hint`, `errorMessage`, and `fieldOrientation`; they render a Field wrapper when any supporting prop is provided.
