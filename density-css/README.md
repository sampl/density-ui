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

## TODO

## Private alpha

- Set up CSS build step (minification, some kind of mixins?)
- Semantic styles for button-like stuff etc
- Color CSS variables

## Public beta

## Launch

- Final QA

## Later

- Separate the CSS reset into an optional export?
- Alternate class-based API?
- Data viz package
