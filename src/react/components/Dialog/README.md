# Dialog

## Intended use

General-purpose modal dialogs.

## Implementation details

- Each action accepts appearance separately from emphasis.

- The popup fades and subtly scales over 180ms on entry and 120ms on exit, with a matching backdrop fade. Reduced motion is instant.
- The theme controls the backdrop color. Density Modern dark uses a 55% black overlay.
- Dialog uses `Heading` for its accessible title, subtitle, and optional header slots without adding padding inside the popup.
- A Density Button trigger keeps native button keyboard behavior.
- Its popup owns the overlay surface anatomy and uses local padding; use `padding="none"` for a flush surface.
- Visual debug mode colors the popup outline and text red.
- Set `dismissable` to add a Close x; actions can set `color` to `destructive`, `warning`, or `success`.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Restore Dialog depth only when its popup surface visibly respects it.

### Maybe

- Expose `textOrientation` for the embedded Heading title and subtitle, keeping vertical text as the default.
