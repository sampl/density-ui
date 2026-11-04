# Dialog

## Intended use

General-purpose modal dialogs.

## Implementation details

- Dialog uses `Heading` for its accessible title, subtitle, and optional header slots without adding padding inside the popup.
- Its popup owns the overlay surface anatomy and has local padding by default; use `padding={false}` for a flush surface.
- Visual debug mode colors the popup outline and text red.
- Set `dismissable` to add a Close x; actions can set `color` to `destructive`, `warning`, or `success`.
