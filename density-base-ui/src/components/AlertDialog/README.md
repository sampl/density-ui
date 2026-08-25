# AlertDialog

## Intended use

Modal confirmation dialogs for consequential actions.

## Implementation details

- AlertDialog uses `Heading` for its accessible title, subtitle, and optional header slots without adding padding inside the popup.
- Its popup owns the overlay surface anatomy and consumes `padding="xl"` by default.
- Set `dismissable` to add a Close x.
- `actions` use the shared `FormAction` model. Set `color` to `destructive`, `warning`, or `success` when needed.
