# Toast

Controlled status feedback and a fixed layout primitive for stacking toast items. Set `dismissable` to add an upper-right Close x that reports `onOpenChange(false)`. Toast uses depth `4` by default; set `color` to `destructive`, `warning`, or `success` for semantic status feedback.

## Implementation details

- Neutral Toasts retain primary title text and secondary subtitle text. Status Toasts use the same semantic foreground for both, including success green. Subtitles keep their smaller typography.

- Title and subtitle fill the space between optional leading and trailing slots. Omitting a leading icon leaves no empty slot or extra gap, and trailing actions stay aligned to the edge.
