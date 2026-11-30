# Textarea

## Intended use

Multi-line text entry.

## Implementation details

- Choose appearance separately from emphasis.

- Textarea uses a native textarea element until Base UI provides a textarea primitive.
- Dimensional themes can add inset shading and gradients to filled fields, with matching focus and disabled treatments. Outline and ghost fields retain their existing treatment.
- Text inset follows the control size and theme padding factor.
