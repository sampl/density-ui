# Adjust the theme

Use this playbook to create or revise a Density theme or configuration.

1. Identify the user-facing visual goal and the scope of the theme: application-wide, section-specific, or component-specific.
2. List the CSS variables that define the configuration, including each variable's purpose and intended value. Reuse Density tokens where they already express the goal.
3. Apply the variables at the narrowest appropriate scope and avoid changing unrelated global styles.
4. For a complete theme, use `density-ui/theme` to inspect required values and relationships, then run `density-theme-check theme.css`. Validate every supplied concrete palette. Private helper variables are allowed outside the `--dn-*` namespace; partial overrides are not accepted by the complete-theme checker.
5. Verify the themed UI in the browser across the relevant component states and contrast-sensitive content.
6. Report the CSS-variable configuration, its scope, and the verification result.

Use the [core styling guidance](core-styling.md) for the current CSS API and token contract.

The `density-ui/theme/validate` JavaScript API accepts CSS text and returns the same structured findings as the CLI. Unknown Density properties, assignments to generated colors, and missing required values are errors. Omitting an optional property with a resolved fallback produces a warning. Theme checks validate declared color relationships without rendering. Verify component states separately.

Define red, yellow, green, blue, and purple hue tokens in every palette. Density derives palette states and categorical chart slots from the five hues. The semantic colors destructive, warning, and success default to red, yellow, and green. Supply `--dn-color-destructive`, `--dn-color-warning`, or `--dn-color-success` to override a role. Provide a translucent `--dn-color-modal-backdrop` for Dialog, AlertDialog, Drawer, and Command. Use a transparent mix with the theme text color when the backdrop should follow text color changes.

Enabled ghost, outline, and secondary clickable foregrounds default to `--dn-color-text`. Enabled filled primary foregrounds default to `--dn-color-text-inverted`. Check contrast against the fill before choosing an explicit foreground override. Chart axes default to `--dn-color-border-strong`, gridlines to `--dn-color-border`, and labels to `--dn-color-text-secondary`. These aliases resolve at theme boundaries. Set a clickable foreground or chart color explicitly to override its default.

Define all five depth fills, from `--dn-color-depth--2` through `--dn-color-depth-2`, with depth 0 as the base. Validate primary, secondary, and tertiary text and focus on every fill. When depths share a fill, set an optional stripe alias to keep alternating rows distinct. For example, `--dn-color-depth-stripe-0` can reference `var(--dn-color-depth-1)`.

Define `--dn-color-item` as a neutral fill for compact objects within a surface, including avatars, neutral badges, keyboard shortcuts, and default indicators. Keep it distinct from depth 0 and verify `--dn-color-text` has at least 4.5:1 contrast on it. Containers and popups retain their surface fills; Avatar corner surrounds match the parent depth.

Each theme defines one complete palette under an exact `data-dn-theme` selector and may set literal `color-scheme: light` or `dark` for native controls. `densityThemes` exposes `id`, `name`, and one descriptive `colorMode`. The checker accepts `--theme <id>`, `--json`, and `--fail-on error|warning|none`; reports identify concrete themes without a mode filter.
