# AlertDialog

## Intended use

Modal confirmation dialogs for consequential actions.

## Implementation details

- AlertDialog uses `Heading` for its accessible title, subtitle, and optional header slots.
- Its popup owns the overlay surface anatomy and consumes `padding="xl"` by default.
- Set `dismissable` to add a Close x.
- `confirmAction` defaults to `color="destructive"`; actions can set `color` to `destructive`, `warning`, or `success`.
