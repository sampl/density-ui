# Dialog

## Intended use

General-purpose modal dialogs.

## Implementation details

Dialog uses `Heading` for its accessible title, subtitle, and optional header slots. Its popup owns the overlay surface anatomy and consumes `padding="xl"` by default. Actions can set `color` to `destructive`, `warning`, or `success`.
