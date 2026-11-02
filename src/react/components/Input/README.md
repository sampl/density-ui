# Input

## Intended use

Single-line text entry.

## Implementation details

- Input applies `data-dn-typable` for coordinated text-entry states.
- When emphasis is omitted, Input inherits ancestor emphasis or falls back to primary styling.
- Dark primary and secondary have the same filled background without a visible border. Light primary has a light background and border; secondary has a subtle background without a visible border.
- Keyboard focus keeps its visible indicator.
- Text inset follows the control size and theme padding factor.
