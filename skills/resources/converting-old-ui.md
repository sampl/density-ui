# Convert old UI

Use this playbook when replacing existing interface code with Density.

Follow the [UX plan](ux-plan.md) to agree on navigation and layout before making UI changes.

1. Understand the current component's visible behavior, accessibility requirements, state, and integrations before changing it.
2. Select the closest Density primitive and a focused canonical example. Preserve the existing user-facing intent rather than forcing a different interaction model.
3. Replace the old UI incrementally. Keep interactive state controlled by the application and avoid leaking private Base UI anatomy into the public component interface.
4. Verify the converted UI in the browser: visual states, keyboard and focus behavior, and existing app interactions.
5. Report what changed, what was verified, and any behavior that still needs a user decision.

Route reusable CSS attributes, tokens, and theme changes to the core CSS contract.

For older Density themes, replace each family ID plus `data-dn-color-mode` with a single concrete ID such as `density-modern-light` or `density-modern-dark`. Redmond 95 keeps `density-redmond-95`. Update standalone stylesheet imports to the matching ID and load both palettes for runtime switching. Replace catalog `colorModes` arrays with singular `colorMode` metadata; remove Core mode constants/types and validator `mode`/CLI `--mode` usage. Applications retain their own preference UI and map it to theme IDs.
