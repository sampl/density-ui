# Alert

Status feedback with a title and optional subtitle with optional leading, trailing, and controlled dismissal content.

When `dismissable` is set, Alert places its Close control in the upper right and reserves space on the right so message content and trailing actions stay clear of it. This control clearance remains with `padding="none"`; the optional content inset still follows padding.

Alert inherits the nearest size scope for its font family, font size, line height, and gap. Its local padding defaults to `md` and scales with size. Its optional `size` prop sets an explicit scope for the row. It also inherits the nearest emphasis scope unless its optional `emphasis` prop sets one explicitly.
Set `color` to `destructive`, `warning`, or `success` for semantic status feedback, and combine it with an emphasis tier.

## Implementation details

- Title and optional subtitle use the shared Core title pair. `textOrientation` defaults to `vertical`; set it to `horizontal` for baseline-aligned text. Collection layout, slots, and interactive behavior remain separate.

- The title pair fills the space between optional leading and trailing slots. Omitting a leading icon leaves no empty slot or extra gap, and trailing actions stay aligned to the edge.
- Standalone SVG icons that follow the text color are one neutral contrast step below the alert's emphasis in either slot. Alerts with a status color use their surface foreground for these icons.
- Visual debug mode colors the alert content and perimeter red, including alerts with a status color.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.
