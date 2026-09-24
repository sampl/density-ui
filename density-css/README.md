# Density CSS

The CSS core for Density, a design system for data-dense user interfaces

## Local preview

This package has no dev site of its own. Run `pnpm start` from `density-www` and check its components pages to preview changes, or use `density-examples`.

## API

Prefer to use custom data attributes for setting styles. Use a `dn` prefix (for "Density"). The public attribute vocabulary is owned by this package and exported from `density-css/contract` for component packages to reuse.

Density CSS is icon-free by design. Put reusable icon primitives in `density-base-ui` (for example under `src/shared/icons`) and keep icon components out of this package.

```css
[data-dn-emphasis="primary"] { ... } /* Good */
.dn-emphasis-primary { ... } /* Bad */
```

Density currently supports:

- `data-dn-color-mode` for color mode: `light` or `dark`
- `data-dn-theme` for a built-in theme: `density-modern` or `density-acid`
- `data-dn-clickable` for an interactive control's themed background, border, foreground, focus, hover, active, selected, disabled, and semantic color states
- `data-dn-typable` for a text-entry control's themed background, border, foreground, focus, and disabled states
- `data-dn-emphasis` for clickable or typable emphasis: `primary`, `secondary`, `outline`, `ghost-primary`, `ghost-secondary`, or `ghost-tertiary`; the named ghost variants preserve ghost geometry with primary, secondary, or tertiary semantic foreground colors
- `data-dn-color` for semantic status color: `destructive`, `warning`, or `success`
- `data-dn-font-family` for local numeric typography: `default` or `mono`
- `data-dn-depth` for background depth: `1`, `2`, `3`, `4`, `5`, `6`, or `7`
- `data-dn-size` for control scale: `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, or `3xl`
- `data-dn-padding="false"` removes a component's own inset. Normal inset follows inherited size and the theme `--dn-padding-factor`.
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

The root size is `md`. Set `data-dn-size` on an ancestor to scope its light-DOM descendants; it directly sets inheritable `font-size` and `line-height`, so raw text and custom elements inherit the selected typography. Nested scopes replace the inherited current and step-down context, and an explicit child `data-dn-size` overrides its nearest ancestor. Each scope also exposes current and one-step-down typography and control variables, with `2xs` clamped to itself. Size-aware rules read the direct current variables rather than root aliases, so scopes do not freeze at the root value. Base UI controls consume these variables for control height and their component-owned inset, while field labels and hints use the step-down typography context. Clickables and single-line typables at the same size use the same minimum height; multiline text fields share the typography while keeping multiline sizing. Normal component padding follows the receiving component's inherited size and `--dn-padding-factor`; `data-dn-padding="false"` affects only that component's inset, never descendant padding. `data-dn-font-family` similarly sets inheritable `font-family` for its light-DOM descendants.

Emphasis works the same way: `data-dn-emphasis` on an ancestor scopes clickable and typable light-DOM descendants, nested scopes replace the inherited aliases, and an explicit child attribute overrides its nearest ancestor. Emphasis aliases resolve against the descendant's color-mode context instead of retaining a light-mode value from an outer scope. Size and emphasis scopes do not cross React portals or Shadow DOM boundaries, so overlay content must receive explicit context when it renders outside its trigger subtree.

A clickable without a local or inherited emphasis uses secondary colors for every interaction state.

Density Modern is the default at the document root. Set `data-dn-theme="density-modern"` or `data-dn-theme="density-acid"` on an ancestor to theme that subtree. Light mode is the default, and `data-dn-color-mode="light"` or `data-dn-color-mode="dark"` can be set on the same theme host or a descendant to select its color mode.

Button color variables are button-specific by emphasis, state, and channel so each `data-dn-emphasis` value can control its own background, text, border, and icon colors. Semantic colors combine with every emphasis: primary uses a bright status fill and inverted text, secondary uses the low-contrast status fill and status text, outline uses that same low-contrast fill with status text and outline, and ghost uses status text without a fill or outline. `ghost-secondary` and `ghost-tertiary` reuse the ghost interaction treatment and derive their foreground colors from `--dn-color-text-secondary` and `--dn-color-text-tertiary`.

Base ghost clickables use `--dn-color-surface-hover-translucent` for hover and `--dn-color-surface-selected-translucent` for pressed and selected states. These ink overlays preserve consistent interaction contrast on every surface depth. Keyboard focus keeps a transparent fill and uses the standard focus outline. Semantic-color ghost clickables retain their status-color interaction tokens.

`data-dn-color` is the CSS-owned semantic status color attribute. Set it to `destructive`, `warning`, or `success` to expose the matching background, border, and foreground aliases. Clickables retain their selected emphasis while using the matching semantic color tokens. Component surfaces can consume the static status aliases for status feedback, or the private current-surface aliases to inherit the color-and-emphasis treatment; a colored surface without emphasis uses the primary treatment.

Chart colors remain a separate visualization palette, not general component status colors. Use `--dn-color-chart-series-1` through `--dn-color-chart-series-6` for ordered categorical data, `--dn-color-chart-positive` and `--dn-color-chart-negative` for signed or status data, and `--dn-color-chart-axis`, `--dn-color-chart-grid`, and `--dn-color-chart-label` for chart anatomy. These tokens resolve for both Density color modes; chart components should not introduce literal colors or derive their own theme palette.

Primary and secondary button-like styles should not add a separate border color. If these styles render a border, the border must be transparent or match the current button background so the control reads as a fill, not an outlined color treatment.

Input-like secondary styles keep their 1px border transparent so controls keep stable dimensions without reading as outlined. Dark mode primary input-like styles use the same background and transparent border as secondary input-like styles so the surface fill carries the control shape.

Set all generic surface borders, corner radii, and shadows with `data-dn-border`, `data-dn-radius`, and `data-dn-shadow`. The `border` value draws a full 1px outline without affecting layout dimensions, so adjoining surfaces can share the same edge area without doubling layout borders. Components may use local styles only for semantic states or structural anatomy that these generic surface attributes cannot represent.

Clickable and typable elements use the standard `sm` radius when no explicit `data-dn-radius` is present; an explicit radius attribute always takes precedence.

A panel is deliberately layout-neutral: it does not set `display`, padding, gap, or a size of its own. It is intended to become a resizable sub-window in complex UIs. Give it the layout mode and any spacing it needs. `data-dn-gap` writes the CSS `gap` property on that element. Padding is component-owned: components derive their normal inset from the nearest size scope and the theme factor, and may expose `data-dn-padding="false"` for a local flush override.

Reveal hosts show `hover` targets and hide `not-hover` targets while hovered or focus-within. Hidden targets use `display: none`, so they leave page layout and are unavailable to keyboard and assistive-technology users until revealed. On touch-first devices both target types remain visible.

## Relative component typography

Use `--dn-size-step-down-font` and `--dn-size-step-down-line` together for supporting component text, so it is one size step below the inherited scope. This keeps components such as ListItem subtitles and Badge text relative to an ancestor's size, while `2xs` stays at `2xs`. Components with explicit Base UI size props use the same inherited variables rather than creating nested size scopes.

## Exports

- A CSS file for the Density global styles, including a standard CSS reset
- Built-in `Density Modern` and `Density Acid` theme token files, plus metadata from `density-css/themes`
- Focused CSS modules assembled by the global CSS entrypoint
- A typed contract module for Density attribute values
- Typed registries for all Density custom properties and the documented theme subset
- Attribute-driven interaction primitives: `[data-dn-clickable]` and `[data-dn-typable]`
- Composable surface attributes for depth, border, radius, shadow, gap, size, and layout, plus a local boolean padding override
- Component-local CSS for semantic anatomy such as tabs, tables, content, badges, separators, and overlays
- Light and dark color mode variables through `[data-dn-color-mode]`
- Semantic status color variables and aliases through `[data-dn-color]`
- Theme-aware chart series, signed-value, axis, grid, and label color variables
- Background depth styles from `[data-dn-depth="1"]` through `[data-dn-depth="7"]`
- Clickable and typable controls support `[data-dn-emphasis]`
- Clickable and typable controls support `[data-dn-size]`; component-local text follows the surrounding size context
- View layouts derive normal inset from their current size scope and `--dn-padding-factor`; `[data-dn-padding="false"]` makes only that View flush. `[data-dn-gap]` writes an explicit CSS `gap` value on a layout container. A View without an explicit gap uses the current size scope's gap. Grid View orientation selects `grid-auto-flow`, while wrapping only applies to flex layouts.
- Any element can use `[data-dn-border]`, `[data-dn-radius]`, and `[data-dn-shadow]` for generic surface border, corner-radius, and elevation styles
- Any element can use `[data-dn-reveal]` with descendant `[data-dn-reveal-target]` values for hover/focus visibility that removes hidden targets from layout
- Input-like controls share focus, disabled, size typography, and textarea sizing behavior
- Mac traffic lights support `[data-dn-size]` and per-action button styling
- Debug mode gives Density-marked descendants red text and a 1px red outline when `[data-dn-debug-mode]` is present on `body`

Density CSS uses attribute selector blocks as mixin-like style entrypoints for now. Native CSS mixins are still emerging, so reusable interaction primitives live behind stable `data-dn-*` attributes that components can keep using if the internals later move to native mixins. Primitive selectors use `:where()` to keep their specificity at zero, which makes these defaults easier for product code to override. Component-local separator CSS normalizes native `hr` color and border defaults without requiring a public attribute.

Component packages may consume these custom properties from private stylesheets for component-specific anatomy. Keep those rules local until they have more than one real consumer and can be represented by a durable, generic `data-dn-*` API. Do not add public attributes here solely to match one component library's internal DOM structure.

## Code checks

Run all of these checks before changing the package:

- `pnpm lint` enforces Density CSS conventions as errors for core maintainers. Every user-configurable custom property is declared in each `src/themes/*.css` file; `src/internal.css` contains only derived implementation variables and semantic attribute mappings. Other CSS files must use Density variables.
- `pnpm check:variables` verifies the package-wide contract: registered variables are present in the complete `src/**/*.css` tree, `var()` references resolve to declarations, and every built-in theme matches the public theme registry. `pnpm report:variables` lists declared variables that Density CSS does not currently reference; review it before removing or reclassifying definition-only configuration hooks.
- `pnpm ts` type-checks the typed attribute contract and lint-plugin modules without emitting files.
- `pnpm test` runs the variable-contract, Stylelint-rule, ESLint inline-style token, app UI text-style guardrail, and public lint-plugin tests with Vitest.
- `pnpm check` runs the variable contract, linting, and type checks separately from the test suite. Use `pnpm check:variables` for the focused variable-contract command.
- `pnpm format:check` verifies Prettier formatting without changing files.
- `pnpm spellcheck` checks package documentation and configuration spelling.

Every custom property used by Density CSS must use the `--dn-*` namespace and appear in the `density-css/variables` registry. `densityThemeVariables` is the user-configurable subset and exactly matches the declarations in every `src/themes/*.css` file; `densityVariables` also includes internal derived variables. Stylelint owns CSS-local policy: custom-property namespace and registry membership, `var(--dn-*)` references, and literal color and typography conventions. The variable-contract command owns cross-tree registry-to-core-CSS checks, built-in theme completeness, and the definition-only inventory.

Consumers can verify a theme stylesheet before loading it:

```js
import { validateDensityTheme } from "density-css/theme-check";

validateDensityTheme(themeCssSource);
```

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

### Personal prototype

### Friendly alpha

- Improve reveal accessibility so hover-only targets remain available to keyboard and assistive-technology users without reserving layout space.

### Public beta

- Update this readme to be broken out by config variables, available variables, and general properties like size.

Colors

- Change red button color to be darker
- Support a color prop for table items and color table contents with that color accordingly. Ensure that alerts and toasts with a color prop have colored title and subtitles too
- Need a subtler hover state color var for accordion headers, list items, trees on hover

Packaging

- Decide whether `density-base-ui` and `density-css` should ship one shared user-facing skill. `density-css` currently excludes its `skills` directory from its package distribution, so resolve that contract first.

CSS variables

- Aspect-ratio token, for real media preview boxes (video, images) that need a fixed ratio
- A way to give elements proportional widths (like timeline/track segments) through attributes instead of a raw style
- Evaluate `mix-blend-mode` for translucent borders and skeletons after their depth-responsive tokens have seen product use.
- Add a `Frame` `data-dn-border` option for a fancier two-border treatment.

- Improve how we do inheriting size and emphasis props, keeping support for going one or more levels lower or higher than current for things like chat bubbles, borders, etc.
- Review internal configuration aliases and decide which to stabilize as public tokens, keep implementation-private, hide from configuration docs, or remove.

Attributes

- shrink line height and/or gap on vertical title/subtitle pairs like in list item. use a utility component for this? use a css attribute for these?
- Add Scrubber styling
- Table rows with highlighting, the same as list items highlighted
- Need to create a consistent set of outline/focus styles and align with CSS variables

Layout

- Overflow logic - Page nav and tabs should live in something that can overflow. Panel? Accordion too? Toolbar?
- Resizable - Make panels resizable sub-windows without giving the panel a mandatory layout mode.

Alternate themes:

- Windows 98 theme with custom font, no corner radius, custom focus overlay
- Brutalist
- Warm sand vibe
- Discovery (for 2001 ship)
- Arakis (Dune)
- Redmond
- Winamp
- Keanu

Theme builder UI

- Build test
- Export theme

Code checks

- Extract the variable-contract inspection into a pure module, leaving `check-variables.mjs` as its CLI wrapper. Cover each contract outcome with fixtures and retain an integration test against core CSS.
- Extend Stylelint to enforce static theme completeness, then remove CSS-local duplicate failures from the variable-contract CLI. Keep the CLI's cross-tree registry check and definition-only report.
- Add an internal ESLint flat config and package script for the inline-style rules, with configuration tests.
- **Publish supported consumer presets for ESLint and Stylelint.** Document their rules, options, peer-dependency compatibility, and examples; keep direct plugin configuration available as an escape hatch.
- Add tests for style inheritance logic (does size on a parent affect size correctly)
- Set up CSS build step (minification, some kind of mixins?)

Clean/refactor

- Prompt - review styles in density-base-ui and suggest ways of abstracting styles out into density-css classes (like we have for size etc)
- Rename “density-css” to “density-core”
- CSS mixins with post css?

### Prime time

- Final QA

### Later

- Richer padding controls: semantic density levels like "wide, narrow, normal, none", per-axis public props, inherited group control density, and public component padding-ratio configuration
- Separate the CSS reset into an optional export?
- Alternate class-based API?
- Add a theme builder UI on the Density website.
