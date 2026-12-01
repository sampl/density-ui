# Tooltip

## Intended use

Brief contextual descriptions for controls.

## Implementation details

- The popup fades and subtly scales from its anchor over 140ms on entry and 100ms on exit. Reduced motion and immediate transitions are instant.
- Set `hoverDelay` in milliseconds to change the 600ms hover wait. Keyboard focus opens immediately.
- The open popup provides an accessible description for its trigger while preserving any existing description.
- Tooltip owns a fixed, theme-aware popup surface rather than exposing depth.
- `radius` defaults to `"sm"` and accepts the shared Density radius values.
- Tooltip text uses the surrounding size scope's one-step-down typography.
- Visual debug mode colors the popup outline and text red.

- Padding accepts `none`, `sm`, `md`, and `lg`, defaults to `md`, and scales relative to size. It controls this component’s inset; nested components keep their own padding.

## TODO

### Later

- Restore Tooltip depth only when its popup surface visibly respects it.
