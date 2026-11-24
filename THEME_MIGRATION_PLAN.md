# One color mode per theme

## Goal

- Each Density theme supplies one complete palette. Consumers select a concrete theme with `data-dn-theme`.
- Applications own System, Light, and Dark preferences and map them to concrete theme IDs.
- Preserve 16 palettes across the nine current theme families, including dark-only Acid and light-only Redmond 95.
- Keep palette selection correct before first paint, through hydration, and inside nested scopes and overlays.

## Approved contract

- Use concrete `-light` and `-dark` theme IDs and matching standalone stylesheet paths. Acid keeps only `density-acid-dark`; its light variant is removed. Redmond 95 keeps `density-redmond-95` without a suffix.
- Remove old family IDs, `data-dn-color-mode`, and the mode-selection API in one breaking migration. Do not ship a compatibility layer.
- Each theme has one `colorMode` property (`light` or `dark`), descriptive metadata rather than application preference state.
- Use one theme picker grouped into Light then Dark, preserving existing family order within each group. Remove separate demo mode controls.
- Keep the website's saved System, Light, and Dark preference; the website maps the resolved preference to concrete Modern themes.
- Default to Density Modern light when no theme is supplied. Explicit themes on the root must win.

## Implementation status

- Implementation complete: selectors, Core boundaries, catalog/validator/CLI, package exports, previews, website, bundled guidance, and migration documentation use concrete palettes.
- All retained authored palette tokens are preserved by 16 fingerprints. Verification covers the built standalone exports, explicit roots, all nested palette pairs in both stylesheet orders, local text/focus aliases, and first paint.
- Package acceptance uses a fresh temporary archive and clean Core/React consumers; the repository's existing immutable archive and version are unchanged. Full repository validation still reports the pre-existing Gallery DataTable example-coverage failure.

- All 16 palettes now have complete, independently loadable stylesheets, concrete catalog entries, matching package exports, and aggregate imports.
- Redmond 95 now uses its exact original selector and declares the native light appearance. Its tokens remain unchanged.
- Keep token values and existing explanatory comments. Standalone output includes foundation values so it needs no shared stylesheet import.
- The public catalog replaces the old supported-mode list with singular metadata:

```ts
export type DensityThemeColorMode = "light" | "dark";

export interface DensityTheme {
  readonly id: string;
  readonly name: string;
  readonly colorMode: DensityThemeColorMode;
}

// Representative entries from the 16-palette catalog.
const themes: readonly DensityTheme[] = [
  {
    id: "density-modern-light",
    name: "Density Modern light",
    colorMode: "light",
  },
  { id: "density-modern-dark", name: "Density Modern dark", colorMode: "dark" },
  { id: "density-redmond-95", name: "Redmond 95", colorMode: "light" },
];
```

- The existing Density Select supports labeled groups. Preview pickers use this shape; native website selectors use matching `optgroup` elements:

```tsx
const themeItems = (["light", "dark"] as const).map((colorMode) => ({
  label: colorMode === "light" ? "Light" : "Dark",
  items: densityThemes
    .filter((theme) => theme.colorMode === colorMode)
    .map(({ id, name }) => ({ value: id, label: name })),
}));

<Select
  aria-label="Theme"
  items={themeItems}
  value={themeId}
  onValueChange={setThemeId}
/>;
```

- Representative examples were approved before the full batch. Native appearance support in the validator is limited to literal `color-scheme: light` or `dark` without `!important`.

## Implementation sequence

1. Define the public contract and regression tests.
   - Replace the theme catalog's supported-mode lists with concrete palette entries. Retain enough palette metadata to establish native browser appearance without making Density resolve application preferences.
   - Cover standalone imports, explicit document-root themes, nested opposite palettes, and generated token defaults before changing selectors.
   - Show a few representative theme and documentation conversions for approval before applying repeated changes across 10 or more items.
2. Split theme identities and update Core boundaries.
   - Give every palette its own exact theme selector. Keep shared typography, spacing, radii, and shadow geometry authored together where practical.
   - Set native `color-scheme` with each palette. Explicit themes on the document root must override the default tokens and native scheme.
   - Reestablish semantic aliases, categorical colors, surface calculations, stripe defaults, and shared shadow recipes at each palette boundary so nested scopes use local values.
   - Update the semantic-color generator and regenerate its output. Migrate or retire Core's mode attribute and exported mode constants according to the compatibility decision.
3. Update validation and package delivery.
   - Update catalog types, generated declarations, standalone CSS exports, aggregate imports, and build copying for concrete theme IDs.
   - Validate completeness and contrast per palette. Replace mode-based filtering and reporting in the validator and CLI according to the new contract.
   - Adjust validator restrictions if palette CSS supplies `color-scheme` or uses shared imports. Keep supported authoring patterns explicit.
4. Migrate previews and the website.
   - Replace separate Theme and Color mode controls with one palette picker in Component Preview, Examples Preview, and Theme Preview. Keep the Debug control independent.
   - Key Theme Preview declaration data by palette ID. Preview chrome can follow the OS through an application-owned Modern palette mapping.
   - Keep the website's saved System, Light, and Dark preference and map its resolved value to two concrete themes.
   - Apply the website palette at the existing shell boundary before its children render. Preserve independent example scopes and deliberate portal inheritance.
   - Update the homepage showcase, initial example HTML, demo controls, and copied examples to use concrete palettes.
5. Update consumer guidance and verify delivery.
   - Update relevant existing READMEs, theme reference, installation and configuration guidance, bundled consumer skill, and migration instructions.
   - Describe both single-palette imports and loading both palettes for runtime switching. Include static HTML, CSR, and SSR initialization examples.
   - Resolve the relevant README TODOs only after implementation and verification.

## First paint and hydration

- Deliver all switchable palette CSS with the initial stylesheets. A single CSS bundle can contain multiple independently named themes.
- For the static Astro website, keep synchronous preference resolution before visible shell content. Resolve saved overrides or the system setting and apply the concrete palette before paint.
- For SSR with a server-readable preference, render the selected palette ID in the initial HTML. For browser-only preferences or System mode, resolve appearance in the browser before content paints.
- For CSR, theme the initial background and loading shell before mounting the application. Avoid choosing the initial palette in a post-render effect.
- Hydrated components must adopt the initial selection without overwriting it with a default. Keep server and initial client markup consistent wherever the framework owns the themed element.
- If JavaScript-free system selection is required, define a CSS interface for applying palette tokens under a media query. An attribute-only interface needs an explicit fallback when scripts are unavailable.
- Keep actual SSR support claims limited to verified consumers. This migration does not itself establish Next.js or universal SSR compatibility.

## Acceptance and checks

- Every existing palette retains its colors and contrast relationships. Shared non-color values and native controls render correctly in each palette.
- Explicit root themes win over defaults. Nested light and dark palettes work in both nesting orders and stylesheet orders, including semantic colors, shadows, links, stripes, and charts.
- Check overlays portalled to the body and overlays contained within a themed specimen against their intended scope.
- Verify cold first paint under light and dark OS settings, saved overrides opposite to the OS, unavailable storage, delayed hydration, and live OS changes while System is selected.
- Inspect early browser frames as well as settled styles. Existing preference unit tests and package browser tests do not establish first-paint correctness.
- Run `pnpm validate` for types, lint, spelling, formatting, unit tests, and repository contracts; run `pnpm build:apps` for production builds.
- Before release, verify the actual archive through `pnpm pack:local` and `pnpm test:package`, following the version and archive rules in `DEVELOPERS.md` and `README.md`.
