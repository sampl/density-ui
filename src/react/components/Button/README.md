# Button

## Intended use

Actions, commands, and selectable controls.

## Implementation details

- Button uses the root `md` size context unless an ancestor supplies a size scope.
- It applies `data-dn-clickable` for coordinated interactive states.
- Dimensional themes decorate filled controls with shared gradients and shadows for normal, hover, focus, pressed, selected, and disabled states. Outline and ghost controls keep their existing treatment. An explicit depth selects its surface effects instead of the control effects.
- `showChevron` defaults to `false`; enable it for a decorative downward chevron after the content. Working square buttons keep their spinner-only appearance. The chevron uses the step-down foreground, or the control foreground for primary and disabled buttons.
- Disabled buttons retain their disabled colors on hover, press, and focus and use a disabled cursor. Focusable disabled buttons retain the keyboard focus indicator.
- Set `working` while an action is running to disable the button and show a spinner before its content. The spinner inherits the button size and uses tertiary emphasis; the button keeps its configured appearance. Square and circular icon buttons show only the spinner while retaining their shape and accessible name.
- For custom elements with `working` or `showChevron`, supply an empty `render` element and put the label in Button children.
- Its controlled `selected` prop applies each emphasis's persistent selected state, separately from pointer active and keyboard focus states.
- Set `color` to `destructive`, `warning`, or `success` for semantic action color on filled and outline buttons. Explicit ghost appearance uses the theme's neutral treatment even within a color scope.
- Set `appearance` to `filled`, `outline`, or `ghost` and choose primary, secondary, or tertiary emphasis. The nearest emphasis scope applies when the button omits emphasis. Without a scope, explicit appearances use secondary emphasis.
- Filled buttons retain a transparent one-pixel border in every theme and state, including semantic colors. Keyboard focus paints an inset outline within that reserved pixel; outlined buttons clear their resting border color beneath it.
- Neutral secondary filled backgrounds use their own theme colors for normal, hover, focus, active, selected, selected-active, and disabled states, independently of fields, depth surfaces, and general surface hover colors. Semantic buttons retain their named color recipes.
- Secondary outline softens the resting border while keeping the primary outline foreground. Tertiary uses the secondary recipe for filled and outline buttons.
- `radius` defaults to `"sm"`; use `"full"` for pill and circular controls.
- Padding is local and defaults to `"md"`; `none`, `sm`, `md`, and `lg` scale only insets. Text and square buttons share the same height at every padding value; square width equals that height. Normal padding preserves the standard size target, and icons retain their own dimensions. Oversized custom content must fit the chosen target. Explicit height and alignment styles still apply.
- Ghost appearance offers all three emphasis tiers, from primary to tertiary.
