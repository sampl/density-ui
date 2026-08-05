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
