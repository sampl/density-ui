# One color mode per theme

## Goal

- Each Density theme supplies one complete palette. Consumers select a concrete theme with `data-dn-theme`.
- Applications own System, Light, and Dark preferences and map them to concrete theme IDs.
- Preserve all 17 existing palettes across the nine current theme families, including light-only Redmond 95.
- Keep palette selection correct before first paint, through hydration, and inside nested scopes and overlays.

## Decisions before implementation

- Confirm theme IDs and standalone stylesheet paths. Proposed IDs include `density-modern-light` and `density-modern-dark`; decide whether Redmond 95 also receives a light suffix.
- Confirm whether to remove the old theme IDs and `data-dn-color-mode` in one breaking release or provide a temporary compatibility layer generated from the same palettes.
- Confirm website demo controls. Proposed behavior is a concrete palette picker wherever themes are selectable; fixed-family demos may retain a Light/Dark shortcut owned by the website.
- Confirm the default palette for consumers that supply no theme. Proposed default is Density Modern light.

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
