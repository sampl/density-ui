# Field

## Intended use

Labels, hints, errors, and layout for form controls.

## Implementation details

- Labels use secondary text color and keep their heavier weight. Hints use tertiary text color, and error messages retain destructive color.

- Field uses native elements for labels, hints, error messages, and vertical or horizontal field layout.
- Labels and supporting text inherit Field size stepped down once, clamped at `2xs`, and generated ids plus `aria-describedby` are added to the child.
- Set `errorMessage` to replace the hint, mark the control invalid, and give its outline and supporting text destructive color.
- Invalid clickable controls and text fields retain their error hue in the inset focus outline, with the resting border color cleared beneath it.
- Built-in form controls accept `label`, `hint`, `errorMessage`, and `fieldOrientation`; they render a Field wrapper when any supporting prop is provided.
- Nested controls fit the available control column in narrow layouts, including number fields with unit suffixes.

- `hintPlacement="label"` puts the hint below the label in horizontal fields, with a wrapping label column and a wider control column. The default `"control"`, vertical fields, and fields without labels keep hints below the control. Errors always stay below the control; accessible descriptions remain associated in either placement.

- `controlAlign="end"` gives labelled horizontal fields a flexible label column and a content-sized, end-aligned control column. Text inputs keep their natural sizing; errors remain below the control. The default `"start"`, vertical fields, and fields without labels retain their existing layout.

- Optional `size` establishes the shared size scope for label, supporting text, and unsized child controls. Omit it to inherit the nearest scope; explicit child sizes override it locally. Labels, hints, and errors keep their one-step-smaller typography. Automatic control wrappers and portalled popup sizing keep their existing behavior.
