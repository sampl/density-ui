# Toast

Controlled status feedback and a fixed layout primitive for stacking toast items. Set `dismissable` to add an upper-right Close x that reports `onOpenChange(false)`. Toast uses raised depth `1` by default; set `color` to `destructive`, `warning`, or `success` for semantic status feedback.

## Implementation details

- Title and optional subtitle use the shared Core title pair. `textOrientation` defaults to `vertical`; set it to `horizontal` for baseline-aligned text. Collection layout, slots, and interactive behavior remain separate.

- Neutral Toasts retain primary title text and secondary subtitle text. Status Toasts use the same semantic foreground for both. Subtitles keep their smaller typography.

- Title and subtitle fill the space between optional leading and trailing slots. Omitting a leading icon leaves no empty slot or extra gap, and trailing actions stay aligned to the edge.
- Standalone SVG icons that follow the text color use the subtitle's contrast in either slot, including the semantic foreground in a status Toast.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.
