# Density CSS

The CSS core for Density, a design system for data-dense user interfaces

## Local preview

This package has no dev site of its own. Run `pnpm start` from `density-www` and check its components pages to preview changes, or use `density-examples`.

## API

Prefer to use custom data attributes for setting styles. Use a `dn` prefix (for "Density"). The public attribute vocabulary is owned by this package and exported from `density-css/contract` for component packages to reuse.

```css
[data-dn-emphasis="primary"] { ... } /* Good */
.dn-emphasis-primary { ... } /* Bad */
```

Density currently supports:

- `data-dn-color-mode` for color mode: `light` or `dark`
- `data-dn-presentation` for the element shape: `button`, `button-group`, `card`, `content`, `input`, `label`, `number`, `overlay`, `physical-tab`, `physical-tabs`, `pill`, `separator`, `table`, or `underline-tabs`
- `data-dn-emphasis` for presentation emphasis: `primary`, `secondary`, `outline`, `ghost-primary`, `ghost-secondary`, or `ghost-tertiary`; the named ghost variants preserve ghost geometry with primary, secondary, or tertiary semantic foreground colors
- `data-dn-destructive` to mark a button-like action as destructive; it is independent of `data-dn-emphasis` and only changes the button presentation
- `data-dn-font-family` for the number presentation's typeface: `default` or `mono`
- `data-dn-depth` for background depth: `1`, `2`, `3`, `4`, `5`, `6`, or `7`
- `data-dn-size` for control scale: `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, or `3xl`
- `data-dn-padding` for layout inset: `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, or `3xl`
- `data-dn-gap` for layout spacing: `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, or `3xl`
- `data-dn-border` for a layout-safe surface outline: `none` or `border`
- `data-dn-radius` for corner radius: `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, or `full`
- `data-dn-shadow` for surface elevation: `none`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, or `3xl`
- `data-dn-layout` for View layout mode: `flex` or `grid`
- `data-dn-orientation` for View's primary flow or a physical tab strip's direction: `horizontal` or `vertical`
- `data-dn-justify` and `data-dn-align` for View content alignment
- `data-dn-wrap` to enable flex wrapping on View
- `data-dn-reveal` to mark a hover/focus reveal host, and `data-dn-reveal-target="hover"` or `data-dn-reveal-target="not-hover"` on any descendant whose visibility follows that host
- `data-dn-mac-traffic-lights` and `data-dn-mac-traffic-light` for macOS-style window controls
- `data-dn-debug-mode` on `body` for visual diagnostics of Density attributes

The root presentation size is `md`. Set `data-dn-size` on an ancestor to scope its light-DOM presentation descendants; nested scopes replace the inherited current and step-down context, and an explicit child `data-dn-size` overrides its nearest ancestor. Each scope exposes current and one-step-down typography and control variables, with `2xs` clamped to itself. Presentation styles read the direct current variables rather than root aliases, so scopes do not freeze at the root value. Field labels and hints use the step-down typography context. Buttons and single-line inputs at the same size use the same minimum height; multiline text fields share the typography while keeping multiline sizing.

Presentation emphasis works the same way: `data-dn-emphasis` on an ancestor scopes emphasis-aware light-DOM descendants, nested scopes replace the inherited aliases, and an explicit child attribute overrides its nearest ancestor. Emphasis aliases resolve against the descendant's color-mode context instead of retaining a light-mode value from an outer scope. Size and emphasis scopes do not cross React portals or Shadow DOM boundaries, so overlay content must receive explicit context when it renders outside its trigger subtree.

Light mode is the default, and `data-dn-color-mode="light"` or `data-dn-color-mode="dark"` can be set on any ancestor to theme that subtree.

Button color variables are button-specific by emphasis, state, and channel so each `data-dn-emphasis` value can control its own background, text, border, and icon colors. `ghost-secondary` and `ghost-tertiary` reuse the ghost interaction treatment and derive their foreground colors from `--dn-color-text-secondary` and `--dn-color-text-tertiary`.

`data-dn-destructive` is the CSS-owned boolean DOM attribute for destructive actions. It applies only when the same element has `data-dn-presentation="button"`, and combines with every button emphasis. Set `--dn-color-destructive` in each theme to customize its red default.

Chart colors are custom properties, not presentation attributes. Use `--dn-color-chart-series-1` through `--dn-color-chart-series-6` for ordered categorical data, `--dn-color-chart-positive` and `--dn-color-chart-negative` for signed or status data, and `--dn-color-chart-axis`, `--dn-color-chart-grid`, and `--dn-color-chart-label` for chart anatomy. These tokens resolve for both Density color modes; chart components should not introduce literal colors or derive their own theme palette.

Primary and secondary button-like styles should not add a separate border color. If these styles render a border, the border must be transparent or match the current button background so the control reads as a fill, not an outlined color treatment.

Input-like secondary styles keep their 1px border transparent so controls keep stable dimensions without reading as outlined. Dark mode primary input-like styles use the same background and transparent border as secondary input-like styles so the surface fill carries the control shape.

Set all generic surface borders, corner radii, and shadows with `data-dn-border`, `data-dn-radius`, and `data-dn-shadow`. The `border` value draws a full 1px outline without affecting layout dimensions, so adjoining surfaces can share the same edge area without doubling layout borders. Components may use local styles only for semantic states or structural anatomy that these generic surface attributes cannot represent.

The button and input presentations use the standard `sm` radius when no explicit `data-dn-radius` is present; an explicit radius attribute always takes precedence.

A panel is deliberately layout-neutral: it does not set `display`, padding, gap, or a size of its own. It is intended to become a resizable sub-window in complex UIs. Give it the layout mode and any spacing it needs. `data-dn-gap` writes the CSS `gap` property on that element; `data-dn-padding` selects the `--dn-size-padding` inset token for a component that consumes it. Neither attribute currently follows the nearest `data-dn-size` scope automatically.

Reveal hosts show `hover` targets and hide `not-hover` targets while hovered or focus-within. Hidden targets use `display: none`, so they leave page layout and are unavailable to keyboard and assistive-technology users until revealed. On touch-first devices both target types remain visible.

## Exports

- A CSS file for the Density global styles, including a standard CSS reset
- A theme token file containing every user-configurable custom property
- Focused CSS modules assembled by the global CSS entrypoint
- A typed contract module for Density attribute values
- Typed registries for all Density custom properties and the documented theme subset
- Attribute-driven presentation styles:
  - `[data-dn-presentation="button"]` for button-like controls
  - `[data-dn-presentation="button-group"]` for grouped button-like controls
  - `[data-dn-presentation="card"]` for card-like surfaces
  - `[data-dn-presentation="content"]` for compact rich text blocks
  - `[data-dn-presentation="input"]` for input-like controls
  - `[data-dn-presentation="label"]` for text-only elements
  - `[data-dn-presentation="number"]` for tabular numbers, with `data-dn-font-family="mono"` for monospaced digits
  - `[data-dn-presentation="overlay"]` for floating overlay surfaces without visible borders
  - `[data-dn-presentation="physical-tabs"]` for a horizontal or vertical document-tab strip with an inset shared edge and no padding or gap by default; give it `data-dn-padding` or `data-dn-gap` to opt in to either
  - `[data-dn-presentation="physical-tab"]` for full-border, depth-aware controls that overlap their shared borders inside a physical tab strip
  - `[data-dn-presentation="pill"]` for compact inline status labels and tooltips
  - `[data-dn-presentation="separator"]` for horizontal or vertical dividers
  - `[data-dn-presentation="table"]` for dense basic tables with opt-in `[data-dn-dividers]` row borders, `[data-dn-zebra]` striping, and `[data-dn-row-hover]` highlighting
  - `[data-dn-presentation="underline-tabs"]` for text tabs with a selected underline and the shared button hover surface
- Light and dark color mode variables through `[data-dn-color-mode]`
- Theme-aware chart series, signed-value, axis, grid, and label color variables
- Background depth styles from `[data-dn-depth="1"]` through `[data-dn-depth="7"]`
- Button-like and input-like controls support `[data-dn-emphasis]`; labels and numbers support primary, secondary, ghost-secondary, and ghost-tertiary emphasis
- Button-like controls, content, input-like controls, labels, numbers, and pills support `[data-dn-size]`; buttons, inputs, labels, numbers, and pills support the ghost text variants
- View layouts consume the inset token selected by `[data-dn-padding]`; `[data-dn-gap]` writes an explicit CSS `gap` value on a layout container. A View without an explicit gap uses the current size scope's gap. Grid View orientation selects `grid-auto-flow`, while wrapping only applies to flex layouts.
- Any element can use `[data-dn-border]`, `[data-dn-radius]`, and `[data-dn-shadow]` for generic surface border, corner-radius, and elevation styles
- Any element can use `[data-dn-reveal]` with descendant `[data-dn-reveal-target]` values for hover/focus visibility that removes hidden targets from layout
- Input-like controls share focus, disabled, size typography, and textarea sizing behavior
- Mac traffic lights support `[data-dn-size]` and per-action button styling
- Debug mode gives Density-marked descendants red text and a 1px red outline when `[data-dn-debug-mode]` is present on `body`

Density CSS uses attribute selector blocks as mixin-like style entrypoints for now. Native CSS mixins are still emerging, so reusable presentation styles live behind stable `data-dn-*` attributes that components can keep using if the internals later move to native mixins. Presentation selectors use `:where()` to keep their specificity at zero, which makes these defaults easier for product code to override. The separator presentation explicitly normalizes native `hr` color and border defaults, so any element with `data-dn-presentation="separator"` resolves to the same themed divider color; product rules can still override that result without a specificity escalation.

Component packages may consume these custom properties from private stylesheets for component-specific anatomy. Keep those rules local until they have more than one real consumer and can be represented by a durable, generic `data-dn-*` API. Do not add public attributes here solely to match one component library's internal DOM structure.

## Code checks

Run all of these checks before changing the package:

- `pnpm lint` enforces Density CSS conventions as errors for core maintainers. Every user-configurable custom property is declared in `src/theme.css`; `src/internal.css` contains only derived implementation variables and semantic attribute mappings. Other CSS files must use Density variables.
- `pnpm check:variables` verifies that CSS declarations, `var()` references, both variable registries, and `theme.css` agree. `pnpm report:variables` lists declared variables that Density CSS does not currently reference; review it before removing or reclassifying definition-only configuration hooks.
- `pnpm ts` type-checks the typed attribute contract and lint-plugin modules without emitting files.
- `pnpm test` verifies the variable contract, Stylelint rule behavior, ESLint inline-style token behavior, app UI text-style guardrails, and the public lint-plugin exports.
- `pnpm spellcheck` checks package documentation and configuration spelling.

Every custom property used by Density CSS must use the `--dn-*` namespace and appear in the `density-css/variables` registry. `densityThemeVariables` is the user-configurable subset and exactly matches the declarations in `src/theme.css`; `densityVariables` also includes internal derived variables for linting. `pnpm check:variables` verifies that CSS declarations, `var()` references, both registries, and `theme.css` agree. `pnpm report:variables` lists declared variables that Density CSS does not currently reference; review these before exposing or removing them.

Consumers can install compatible `eslint` and `stylelint` versions with `density-css`, then opt into its plugins at warning level while adopting the system:

```js
// eslint.config.js
import densityTokens from "density-css/eslint-plugin";

export default [
  {
    plugins: { density: densityTokens },
    rules: {
      "density/no-rogue-inline-style-tokens": "warn",
      "density/no-ui-text-style-overrides": "warn",
    },
  },
];
```

```js
// stylelint.config.mjs
export default {
  plugins: ["density-css/stylelint-plugin"],
  rules: {
    "density/no-rogue-tokens": [true, { severity: "warning" }],
  },
};
```

---

## TODO

- Improve reveal accessibility so hover-only targets remain available to keyboard and assistive-technology users without reserving layout space.

## Public beta

Update this readme to be broken out by config variables, available variables, general properties like size etc, and presentations

CSS variables

- Aspect-ratio token, for real media preview boxes (video, images) that need a fixed ratio
- A way to give elements proportional widths (like timeline/track segments) through attributes instead of a raw style
- A way to use the chart series colors as general per-element swatches outside chart components, not just inside charts
- We may need to make borders responsive to the background, ie very light with high transparency?
- Real semantic color vars
- Add a `Frame` `data-dn-border` option for a fancier two-border treatment.

- Improve how we do inheriting size and emphasis props, keeping support for going one or more levels lower or higher than current for things like chat bubbles, borders, etc.
- Review internal configuration aliases and decide which to stabilize as public tokens, keep implementation-private, hide from configuration docs, or remove.

Presentations and attributes

- shrink line height and/or gap on vertical title/subtitle pairs like in list item. use a utility component for this? use a css attribute for these?
- Add Scrubber presentation
- Table rows with highlighting, the same as list items highlighted
- Need to create a consistent set of outline/focus styles and align with CSS variables

Layout

- Overflow logic - Page nav and tabs should live in something that can overflow. Panel? Accordion too? Toolbar?
- Resizable - Make panels resizable sub-windows without giving the panel presentation style a mandatory layout mode.

Alternate themes:

- 98 - windows 98 theme
- Brutalist
- Terminal
- Warm sand vibe

Code checks

- Ensure linting to ensure the theme file(s) are valid, and export plugins or whatever to give the ability for users to lint their themes. Write tests for these lints.
- **Publish supported consumer presets for ESLint and Stylelint.** Until then, consumers should configure the exported plugins directly as shown above.
- Add tests for style inheritance logic (does size on a parent affect size correctly)
- Set up CSS build step (minification, some kind of mixins?)

Clean/refactor

- Eventually do we not need presentations if we just have good enough visual primitives? Help me by examining the work that presentation does and identify places that could simply be other dn attributes
- Prompt - review styles in density-base-ui and suggest ways of abstracting styles out into density-css classes (like we have for size etc)
- Rename “density-css” to “density-core”
- CSS mixins with post css?

## Launch

- Final QA

## Later

- Separate the CSS reset into an optional export?
- Alternate class-based API?
