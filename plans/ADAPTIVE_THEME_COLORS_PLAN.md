# Reimplement adaptive theme colors

<!-- cspell:words mktemp oklch RGBA -->

**Start from the reset repository.** The previous pilot was deliberately removed. This document preserves the decisions, experiments and measurements. The pilot’s browser scripts, tests, demos and palette edits must be recreated. The original baseline was `5a3564e1a37d987c9ee846d2b69abcbe7f3d0514`. Check the current tree before assuming it still matches.

## Goal and boundaries

- Make outlines, fills, borders and interaction states stay distinguishable across depths −3 through +3 and nested surfaces. Preserve each theme’s depth-zero appearance, hue and direction of contrast. Each theme decides whether a field looks recessed or raised.
- Exact contrast consistency is optional. Readable content on the actual rendered background matters more. Review failures with the user case by case before changing foregrounds, fills or thresholds.
- Keep production logic in [Core](../src/core/README.md) and [Theme](../src/theme/README.md). Preserve production React components, component CSS and public contracts. Tests, previews and documentation are in scope. Avoid new dependencies.
- Follow the user’s agent instructions. Use sub-agents for source inspection, read relevant READMEs, preserve concurrent work and never commit. Confirm unresolved design choices before coding. Show a small sample before batch edits.
- Rebuild Modern dark and light first. Reproduce the separate Onyx placeholder change. Stop for review before rolling out to the remaining 18 palettes, including Onyx surfaces.

## Design the runtime behavior first

**Agreed after the pilot.** Authors should be able to provide opaque source colors. Density should automatically derive transparency and compensate for changes in lightness and saturation. Ordinary CSS overrides must update the result in a running app without rebuilding, reloading or requiring application JavaScript. The old pilot used hand-tuned overlays and did not implement this automation.

**First question for the user.** Must overrides work on any descendant, or only at explicit theme or override boundaries? Arbitrary descendants were suggested but never agreed. [CSS resolves variable references before inheritance](https://www.w3.org/TR/css-variables-1/#cycles). A derived value computed at the root can retain its original source when a child overrides that source.

**Proposed architecture, pending approval**

- Theme owns original colors and optional calibration. Core owns reusable CSS transformations, defaults by role and layering. Build tools may generate rules and validate results. Existing components consume public paint variables directly. Consider separate optional inputs so direct paint overrides still win. Ask before adding public variables or attributes.
- Treat the opaque color as a target over the reference surface. For each sRGB channel, a starting point is `overlay = base + (target - base) / opacity`, using opacity from 0 to 1. If a channel falls outside gamut, try more opacity before clipping. For placeholders the reference is the painted field. Preserve explicit alpha, intentional transparency and opaque exceptions. Avoid double compensation.
- Test relative CSS colors with an opaque fallback. Lowering opacity alone can erase contrast. A blanket chroma multiplier cannot restore a cool hue to near-white text. Verify the actual CSS parser and browser separately. The pilot’s validator struggled with relative OKLCH nested inside `color-mix()`.
- Prototype one track, field, hover and placeholder. Change the source and base independently, then remove each override. Inspect the local panel, sibling panel, nested light theme, default root and explicit dark theme. Check saturated colors, all seven depths and a colored surface.

## Recreate the visual decisions

- Adapt clickable and typable outlines, secondary and tertiary fills where present, field fills, disabled fills, neutral items, borders, dividers, gridlines, hover, pressed, active and selected surfaces. Account for Core’s resting outline emphasis and existing opacity.
- Keep depth backgrounds, enabled primary clickable fills, focus rings, sticky headers and surfaces that must conceal content opaque. The shared hover surface paints tooltips. Use the separate translucent treatment for overlays. Preserve intentional gradients, shadows and bevels.
- Use the following Modern trials as visual references. The user asked to try the stronger tracks and brighter focus ring. Their final appearance still needs review. Do not copy the percentages wholesale into other themes.

| Role                         | Modern dark        | Modern light                         |
| ---------------------------- | ------------------ | ------------------------------------ |
| Regular and strong borders   | 9% and 40% opacity | 11% and 20% opacity                  |
| Secondary button, resting    | 6% of `#c1d7ed`    | 11% of `#132549`                     |
| Filled fields                | 6% of `#c1d7ed`    | 50% white primary, 5% navy secondary |
| Neutral item and meter track | 10% of `#c1d7ed`   | 8% of `#0f234b`                      |
| Secondary focus fill         | 16% of `#ccdcf3`   | Preserve palette-specific treatment  |
| Focus ring                   | Opaque `#b2b9c5`   | Keep existing opaque ring            |

- Dark regular border contrast across depths narrowed from 1.11–1.70 to 1.24–1.27. Secondary fill narrowed from 1.01–1.55 to 1.13–1.16. The original dark item trial at 6% and light at 5% looked faint. Stronger tracks reached about 1.28 and 1.17 at depth zero.
- The shared item color affects radial and linear meters, progress, sliders, spinners, stacked segment separators, badges, avatars and choice controls. The user accepted the double-painted rim on checked secondary switches. Preserve it unless asked otherwise.
- **Placeholders.** The user chose primary text at 50% opacity for Modern dark. Preserve entered and tertiary text. Filled-field contrast at depth zero fell from 4.53 to 3.99. All 1,680 ordinary and table placeholder comparisons passed, minimum 3.15. Onyx dark separately used `#808793`, reaching 4.02 on neutral filled fields and 3.23 at worst.
- **Color still under review.** The user noticed less saturation in placeholders and possibly hover states. Nearly white text lost the original blue-gray cast. An unapproved experiment is `oklch(from var(--dn-color-text-tertiary) calc(l + 0.17) c h / 60%)`. Estimated contrast was 4.02 at depth zero and 3.08 on warning. Compare a cool tint with white ghost hover. The DAW’s Verse flag uses local 55% opacity beside an 86% label and predates the pilot. Changing the example was never approved.

## Preserve the approved table behavior

- In [Core styles](../src/core/styles/internal.css), apply a 12% semantic hue to the row or cell background only. Keep inherited semantic backgrounds opaque for nested buttons and toasts. Changing the shared alias dropped button contrast as low as 1.42.
- Colored rows and colored cells over neutral rows may show the underlying surface. Keep a colored cell’s depth-based opaque tint over a colored row or the active row (`aria-current="true"`). The cell wins even for matching hues. Checking a box alone does not activate the row. The user reviewed and liked this behavior.
- Match both Table and DataTable, direct body cells including `td` and `th`, stripes, hover and active state. The pilot registered a private Core alias in [variables](../src/core/variables.mjs), reset it at every nested theme and enabled it for the default root and explicit Modern palettes. Test opt-in and isolation directly. Merely checking color priority can miss an entirely opaque table.
- Active-row protection resolved 150 of 163 new table comparisons. The brighter dark focus ring resolved 11 more. Two dark destructive text cases at depth −3 still measured 4.42 over stripes and 4.34 on hover. Review those with the user.

## Rebuild validation and previews

1. **Capture the baseline before edits.** Save copies of `src/core/styles` and `src/theme/themes` as sibling `styles/` and `themes/` directories outside the repository. Compare identical scenarios against both the original and the immediately preceding experiment. Save rendered results before changes too.
2. **Write tests first.** Extend [theme validation](../src/theme/validate.mjs) and [contrast math](../src/theme/contrast.mjs) to composite translucent item and primary button fills across all seven depths. Treat missing backdrops as unresolved. Measure rendered text against the composited fill. Composite whole-control opacity once after painting foreground and fill, including disabled fields at 0.7. Preserve the existing validation gates.
3. **Recreate the layered browser report.** The removed `dev/scripts/theme/contrast-browser.mjs` accepted optional palette IDs, `--baseline <folder>` and `--json`. Use Chromium computed styles, actual table selectors and the winning row color once. Cover enabled text, placeholders and focus across appearances, emphases, hover, focus, pressed, selected, selected-active and disabled states where applicable. Include neutral, success, warning and destructive rows, colored cells, nested controls, stripes, hover and activation together.
4. **Separate findings.** Label original scenarios, additional table cases and hypothetical active-surface stacks separately. Report new, existing, resolved and worsened failures by palette, state and depth. Counts include repeated scenarios. The final dark trial still had 117 newly failing synthetic comparisons, with a 2.50 placeholder on an active surface over warning. Verify real uses before tuning to these.
5. **Recreate the rendered checks.** The removed `dev/scripts/theme/contrast-rendered.mjs` used real Tab navigation and Chromium screenshots. Sample straight focus edges and adjacent pixels on both sides, avoiding corners. Sample the band behind gradient button text across states. Keep these review reports separate from the package validator. Test the sampling logic independently.
6. **Review targets.** Enabled text 4.5:1, placeholders 3:1 by explicit Density exception, focus 3:1 against each side. Disabled content and decorative contrast spread are diagnostic. All 2,520 outer focus checks and 378 gradient text samples passed in the pilot. Pale primary buttons still had low inner contrast. The brighter ring reduced dark inner contrast from 2.05 to 1.59. Light measured 1.94. Discuss this tradeoff before changing the ring.
7. **Restore the demos.** In [Core preview](../previews/core/README.md), add Surfaces → Controls by depth with filled and outlined buttons, a real placeholder, a populated outline field and visible borders across all seven depths. Use a responsive grid with 8rem minimums. In [Components preview](../previews/components/README.md), add DataTable → Overlapping colors with neutral, striped and three semantic rows, neutral labels and three colored columns. Test hover, row activation, switching rows and checkbox independence.
8. **Verify and hand back.** Rebuild previews per [developer instructions](../DEVELOPERS.md). Inspect Switch, the theme preview and the Metrics dashboard with Modern explicitly selected. Update affected READMEs and test fixtures, including RGBA expectations and palette fingerprints only after visual checks. Run `pnpm ts`, `pnpm lint`, `pnpm spellcheck`, `pnpm format:check`, `pnpm test` and `pnpm check:variables`. Report unrelated generated-file failures separately.

After user review, plan the remaining palettes in small groups. Paired themes are One Dark, Solarized, Gruvbox, Dracula, Catppuccin, Nord and Studio. Single palettes are Acid dark, Onyx dark, Redmond 95 and Sculpted dark. Check gradients and bevels especially carefully in Studio, Sculpted and Redmond 95. Recheck unaffected palettes after each change to shared Core rules.
