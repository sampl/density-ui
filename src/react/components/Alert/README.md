# Alert

Neutral, one-row status feedback with optional leading, trailing, and controlled dismissal content.

When `dismissable` is set, Alert places its Close control in the upper right.

Alert inherits the nearest size scope for its font family, font size, line height, and gap. It owns its medium padding so parent layout padding cannot collapse the feedback surface. Its optional `size` prop sets an explicit scope for the row. It also inherits the nearest emphasis scope unless its optional `emphasis` prop sets one explicitly.
Set `color` to `destructive`, `warning`, or `success` for semantic status feedback, and combine it with any emphasis treatment.

## Implementation details

- Message content fills the space between optional leading and trailing slots. Omitting a leading icon leaves no empty slot or extra gap, and trailing actions stay aligned to the edge.
