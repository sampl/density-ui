# Density CSS

The CSS core for Density, a design system for data-dense user interfaces

## API

Prefer to use custom data attributes for setting styles. Use a `dn` prefix (for "Density").

```css
[data-dn-hierarchy="primary"] { ... } /* Good */
.dn-hierarchy-primary { ... } /* Bad */
```

## Exports

- A minified CSS file for the Density global styles
- A separate CSS reset to be included before Density (optional)

## TODO

## Private alpha

- Import a standard CSS reset
- Set up CSS build step (minification, some kind of mixins?)
- Semantic styles for button-like stuff etc
- Color CSS variables

## Public beta

## Launch

- Final QA

## Later

- Alternate class-based API?
- Data viz package
