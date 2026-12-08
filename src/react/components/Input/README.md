# Input

## Intended use

Single-line text entry.

## Implementation details

- Choose appearance separately from emphasis.

- Input applies `data-dn-typable` for coordinated text-entry states.
- Dimensional themes can give filled fields inset shading and gradients. Focused and disabled fields use their matching theme effects; fields with add-ons paint the effect once on the surrounding frame. Outline and ghost fields retain their existing treatment.
- When emphasis is omitted, Input inherits ancestor emphasis or falls back to primary styling.
- Filled primary and secondary fields use independent theme background colors for normal, focused, and disabled states. Tertiary uses the secondary filled recipe. These colors are separate from button fills, depth, and general surface hover colors.
- Density Modern dark uses the same lighter gray fill for both field tiers without a visible border; light primary fields keep a light background and border. Custom themes can choose different fills for each tier and state.
- Keyboard focus switches immediately to a one-pixel inset outline and clears the resting border color beneath it. Plain and add-on fields keep the same footprint, and invalid fields retain their error hue while focused.
- Text inset follows the control size and theme padding factor.
- Use the start and end slots for icons, text, or controls within the input border. Slot content sits beside the editable text, and interactive elements keep their own keyboard focus.
- Add-on text and icons that inherit the slot color use the theme’s next lower contrast step.
- Debug mode colors inherited start and end slot text and icons red, including NumberInput add-ons and disabled fields. Nested controls retain their own explicit colors.
- Inputs with add-ons retain a preferred editing width in content-sized layouts and can shrink in narrower containers. The editable input keeps a minimum width of two characters beside its add-ons.
