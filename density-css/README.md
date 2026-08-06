# Density CSS

The CSS core for Density, a design system for data-dense user interfaces

## API

Prefer to use custom data attributes for setting styles. Use a `dn` prefix (for "Density").

```css
[data-dn-hierarchy="primary"] { ... } /* Good */
.dn-hierarchy-primary { ... } /* Bad */
```

## Exports

- A CSS file for the Density global styles, including a standard CSS reset
- A color token file imported by the global CSS entrypoint
- Attribute-driven presentation styles:
  - `[data-dn-presentation="button"]` for button-like controls
  - `[data-dn-presentation="input"]` for input-like controls
- Button-like controls support `[data-dn-hierarchy="primary"]` and `[data-dn-hierarchy="secondary"]`
- Input-like controls share focus, disabled, and textarea sizing behavior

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
