# Density themes

- [Density UI](../../README.md).

## Theme authoring and validation

- Each theme supplies one complete palette, selected by its concrete theme ID.
- Modern light is the default when no theme is supplied.
- Explicit root themes and nested palettes use local tokens, native color schemes, semantic defaults, and shadows independently of stylesheet order.
- Applications own System, Light, and Dark preferences and map them to concrete IDs.
- Nested palettes retain inherited text emphasis and resolve its colors locally.
- Ghost controls and badges also resolve inherited tiers locally; primary controls retain their authored state foregrounds.
- Plain theme wrappers preserve the surrounding painted surface; an explicit depth selects a surface from the local palette.
- Acid is dark-only and keeps `density-acid-dark`.
- Its former light variant has been removed; import the dark stylesheet when using Acid.
- Load `themes.css` for all 19 palettes or a matching standalone stylesheet for one palette.
- Runtime switching needs all selectable palettes loaded before first paint.
- Static HTML and SSR with server-readable preferences render the concrete ID initially; CSR and browser-only preferences resolve synchronously before the loading shell paints.
- Hydrated UI adopts that selection.
- Without scripts, the authored HTML palette remains the fallback; no automatic System resolver is provided.
- Built-in theme metadata includes each theme’s singular `colorMode` (`light` or `dark`).
- Redmond 95 is light-only: select it with `data-dn-theme="density-redmond-95"`.
- Its neutral gray surfaces, square corners, gray controls and selection with black text, white fields, navy focus and chart accents, and crisp surface shadows recall Windows 95 within the existing token contract; controls retain Density’s anatomy rather than reproducing beveled edges or historical window chrome.
- Studio light and dark use solid gray surfaces, inset wells, and crisp raised edges.
- Sculpted dark uses stronger shadows for a more pronounced molded finish.
- These three themes reserve gradients for filled clickables; Views and fields use solid fills.
- Filled clickables rise at rest and recess when pressed or selected; fields retain inset edges.
- Optional image variables still support surface and field gradients in custom themes.
- Outline and ghost controls retain their existing treatments.
- Studio light, Studio dark, and Sculpted dark are labeled `[DRAFT]`.
- Website pickers omit drafts on every host.
- Development preview pickers show them only on `localhost` (including `localhost.`), `127.0.0.1`, or IPv6 loopback `::1`.
- Explicit theme IDs and application defaults remain usable on every host, including published examples.
- Author complete, independently loadable palettes in CSS.
- Each theme must provide every required value.
- Each palette supplies red, yellow, green, blue, and purple hue inputs.
- Shared rules derive foregrounds, backgrounds, borders, and interaction states from these inputs.
- Scoped application overrides remain supported by CSS, but partial-override validation is not available yet.
- Density’s `destructive`, `warning`, and `success` colors default to `red`, `yellow`, and `green`, respectively.
- These defaults resolve against the named hues at the theme boundary.
- Set `--dn-color-destructive`, `--dn-color-warning`, or `--dn-color-success` in an appearance to override that role.
- Categorical charts use the named hues in the order blue, purple, green, yellow, and red.
- Enabled ghost, outline, and secondary control foregrounds default to the theme text color.
- Filled primary controls default to inverted text.
- Set a foreground explicitly for a state that needs a different color.
- Redmond 95 uses regular text for its gray primary controls.
- Typable foregrounds default to the theme text color in every state; Redmond 95 overrides disabled states with gray text.
- Primary and secondary clickable border tokens default to their matching state background; Redmond 95 supplies contrasting tokens.
- Filled clickables keep their one-pixel border transparent across themes and states; outline controls retain their themed borders.
- These foreground and border values are optional in custom themes; explicit values override the defaults at each theme boundary.
- Chart axes, gridlines, and labels default to the strong border, border, and secondary text colors.
- Negative and positive chart colors default to destructive and success.
- Set any chart color explicitly to override its default.
- The map compass north marker defaults to red and the location indicator defaults to blue.
- Most built-in compass markers inherit the red default; Acid retains its explicit north-marker color, and map location colors retain palette-specific overrides.
- A theme can override either map color independently.
- Depth selects one of five absolute surfaces from `-2` to `2`, including its color and optional gradient, edge shadows, and outer elevation.
- Zero paints the base, negative levels are recessed, and positive levels are raised.
- Themes choose the tones and can reuse colors at the extremes.
- An unpainted wrapper leaves the surrounding surface visible, and an explicit depth stays the same wherever it is nested.
- Depth changes appearance without changing layout dimensions.
- Text emphasis is separate.
- Effect variables are optional and reset at each theme boundary, so existing palettes stay flat and nested palettes do not inherit another theme’s finish.
- Background images default to `none`; composable shadow lists use `0 0 0 0 transparent` as their neutral value.
- Use the same transparent-zero value for an unused size shadow when combining it with surface edges; existing size shadows may retain `none` in flat themes.
- Explicit `data-dn-shadow` replaces the outer elevation while preserving the surface edges; `data-dn-shadow="none"` clears all shadows.
- Each palette supplies an item fill for compact objects and neutral tracks within a surface.
- Avatars, neutral badges, keyboard shortcuts, default indicators, checkbox boxes, radio circles, and progress, meter, slider, and spinner tracks use this fill; containers and popups retain their surface colors.
- Item fills differ from the base background and keep the theme text readable.
- Avatar corner surrounds continue to match the parent depth.
- Density Modern light uses pure white for the base and both raised depths, with slight cool grays for the recessed depths.
- Raised-depth table stripes use the nearest recessed gray to stay visible.
- Its dark depths use five distinct shades, from darker recessed surfaces to lighter raised surfaces.
- Light palettes separate darker secondary buttons from lighter canvas surfaces; dark palettes retain their original secondary button colors.
- Dark fields use a lighter fill of their own.
- Primary and secondary fields share that fill in dark themes; light themes keep a light primary field and a darker secondary field.
- Field and secondary button backgrounds use their own interaction tokens, independent of each other and of surface or depth colors.
- Inputs keep their fill on hover; normal, focus, and disabled backgrounds are authored independently of their foregrounds and focus outlines.
- Editor palettes retain their original canvas colors in recessed surfaces.
- Each appearance supplies a modal backdrop color with opacity.
- Dialog, AlertDialog, Drawer, and Command share this color.
- Density Modern dark uses 55% black.
- The other built-in appearances use the theme text color at 22% opacity, which is also the fallback when no backdrop color is in scope.
- The dependency-free theme catalog describes nested categories, required and optional inputs, fallback references, literal defaults, generated colors, and known foreground/background relationships.
- Regenerate its TypeScript declarations with `pnpm generate:theme-types` and its semantic CSS defaults with `pnpm generate:semantic-colors` after catalog changes.
- Authors may reference private helper properties outside the reserved `--dn-*` namespace.
- Unknown Density properties, assignments to generated colors, and missing required values are errors.
- When an optional color is omitted and its fallback resolves, the checker warns and identifies the fallback.
- An explicit `initial` depth stripe selects the fallback.
- The validator supports exact named-theme selectors and root defaults, including root defaults that exclude explicit themes.
- It does not reproduce arbitrary browser cascade, conditional rules, imports, rendering, or component state behavior.
- Other modules own rendered accessibility checks.
- Required contrast relationships begin with 4.5:1 for text and 3:1 for focus indicators.
- The catalog declares permitted combinations and any backdrop needed for transparency.
- Checks cover solid color relationships and do not certify contrast over gradients; verify the rendered surfaces and control states in the browser.
- The public checker requires the authored theme CSS.
- The JavaScript API accepts CSS text and returns structured findings, and `density-theme-check theme.css` reads the CSS from a file.
- Use `--theme <id>`, `--json`, and `--fail-on error|warning|none` to select palettes, output, and failure policy.
- By default it checks every supplied palette and fails on errors.
- Reports identify themes without grouping findings by mode.
- Color parsing uses the supported capabilities of the declared resolver, including variable references and alpha colors.
- Other value kinds receive CSS grammar checks without computing layout or relative units.
- Context-dependent colors, reference cycles, and unknown compositing backgrounds are reported rather than assumed readable; cycles remain unresolved even when an outer fallback could recover.
- Support gaps remain tracked below.
- Density Modern uses saturated reds for destructive actions, negative chart values, and red diagnostic and compass accents.
- Acid dark uses fluorescent palette hues and positive and negative chart accents.
- Acid uses the same proportional UI typeface as Density Modern, retaining monospace for code and explicitly requested mono text.
- Secondary and outline controls, disabled fills, focus indicators, and subtle shadows use its green palette instead of neutral grays.
- Supporting text keeps the primary green’s saturation while stepping down in brightness; disabled foregrounds follow the matching text tier.
- The theme test suite audits solid color contrast across all 19 shipped palettes.
- Striped tables use a readable neighboring surface and can skip repeated colors when a theme reuses a depth fill.

## TODO

### Later

Theme:

- Explore an intentional API for arbitrary colors, with a warning when a caller supplies a color outside the shared palette.
- Revisit semantic names for depth levels and consider `layer`, `surface`, or `elevation` as alternatives to `depth`.

- Add validation of partial overrides against a complete base theme.
- Explore running theme checks in the browser without direct access to the theme source file.
- Investigate declaration data available at runtime and which checks can run when only computed styles are available.
- Add a Stylelint adapter backed by the shared validator.
- Extend supported CSS scopes and context-dependent color resolution when concrete consumer needs justify them.
- Inventory additional required contrast relationships beyond the initial text, focus, primary control, and semantic-status pairs.
