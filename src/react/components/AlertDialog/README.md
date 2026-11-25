# AlertDialog

## Intended use

Modal confirmation dialogs for consequential actions.

## Implementation details

- Each action accepts appearance separately from emphasis.

- The popup fades and subtly scales over 180ms on entry and 120ms on exit, with a matching backdrop fade. Reduced motion is instant.
- The theme controls the backdrop color. Density Modern dark uses a 55% black overlay.
- AlertDialog uses `Heading` for its accessible title, subtitle, and optional header slots without adding padding inside the popup.
- Its popup owns the overlay surface anatomy and has local padding by default; use `padding={false}` for a flush surface.
- Visual debug mode colors the popup outline and text red.
- Set `dismissable` to add a Close x.
- `actions` use the shared `FormAction` model. Set `color` to `destructive`, `warning`, or `success` when needed.

## TODO

### Maybe

- Expose `textOrientation` for the embedded Heading title and subtitle, keeping vertical text as the default.
