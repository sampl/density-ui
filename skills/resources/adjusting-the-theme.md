# Adjust the theme

Use this playbook to create or revise a Density theme or configuration.

1. Identify the user-facing visual goal and the scope of the theme: application-wide, section-specific, or component-specific.
2. List the CSS variables that define the configuration, including each variable's purpose and intended value. Reuse Density tokens where they already express the goal.
3. Apply the variables at the narrowest appropriate scope and avoid changing unrelated global styles.
4. For a complete theme, use `density-ui/theme` to inspect required values and relationships, then run `density-theme-check theme.css`. Validate every supplied appearance. Private helper variables are allowed outside the `--dn-*` namespace; partial overrides are not accepted by the complete-theme checker.
5. Verify the themed UI in the browser across the relevant component states and contrast-sensitive content.
6. Report the CSS-variable configuration, its scope, and the verification result.

Use the [core styling guidance](core-styling.md) for the current CSS API and token contract.

The `density-ui/theme/validate` JavaScript API returns the same structured findings as the CLI. Theme checks validate declared color relationships without rendering; verify actual component states separately. Resolve unsupported checks explicitly rather than treating them as passing.

Define red, yellow, green, blue, and purple hue tokens in every appearance. Density derives palette states and categorical chart slots from the five hues. Provide a translucent `--dn-color-modal-backdrop` for Dialog, AlertDialog, Drawer, and Command. Use a transparent mix with the theme text color when the backdrop should follow text color changes.

Define all five depth fills, from `--dn-color-depth--2` through `--dn-color-depth-2`, with depth 0 as the base. Validate primary, secondary, and tertiary text and focus on every fill. When depths share a fill, set an optional stripe alias to keep alternating rows distinct. For example, `--dn-color-depth-stripe-0` can reference `var(--dn-color-depth-1)`.
