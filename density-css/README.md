# Density CSS

The CSS core for Density, a design system for data-dense user interfaces

## API

Prefer to use custom data attributes for setting styles. Use a `dn` prefix (for "Density"). The public attribute vocabulary is owned by this package and exported from `density-css/contract` for component packages to reuse.

```css
[data-dn-hierarchy="primary"] { ... } /* Good */
.dn-hierarchy-primary { ... } /* Bad */
```

Density currently supports:

- `data-dn-presentation` for the control shape: `button` or `input`
- `data-dn-hierarchy` for button-like emphasis: `primary` or `secondary`
- `data-dn-size` for control scale: `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, or `3xl`

The default component size is `md`. Buttons and single-line inputs with the same `data-dn-size` use the same height. Multiline text fields share the same size typography while keeping their own multiline sizing.

## Exports

- A CSS file for the Density global styles, including a standard CSS reset
- A color token file imported by the global CSS entrypoint
- Focused CSS modules assembled by the global CSS entrypoint
- A typed contract module for Density attribute values
- Attribute-driven presentation styles:
  - `[data-dn-presentation="button"]` for button-like controls
  - `[data-dn-presentation="input"]` for input-like controls
- Button-like controls support `[data-dn-hierarchy="primary"]` and `[data-dn-hierarchy="secondary"]`
- Button-like and input-like controls support `[data-dn-size]`
- Input-like controls share focus, disabled, size typography, and textarea sizing behavior

Density CSS uses attribute selector blocks as mixin-like style entrypoints for now. Native CSS mixins are still emerging, so reusable presentation styles live behind stable `data-dn-*` attributes that components can keep using if the internals later move to native mixins. Presentation selectors use `:where()` to keep their specificity at zero, which makes these defaults easier for product code to override.

## TODO

## Private alpha

- Set up CSS build step (minification, some kind of mixins?)
- Expand color CSS variables beyond the first control palette
- Mixin-type style for "card" for use in cards, popovers, dropdowns, etc
- Components and presentation types for badge/pill, tooltips
- CSS variable tokens for shadow sizes, border radius sizes, background layer depth

## Public beta

## Launch

- Final QA

## Later

- Separate the CSS reset into an optional export?
- Alternate class-based API?
- Data viz package
