# Remaining padding and spacing

## Goal and baseline

- Standardize ordinary component spacing; preserve typography, geometry, and public gap contracts.
- Baseline: 117 current-gap references across 45 files: 53 gaps, 17 padding, 13 margins, 26 offsets, seven dimensions, one motion value. Recount before implementation; these are not all defects.

## Settled constraints

- Keep current-height and inherited size context. Preserve Core default gaps and explicit named gap APIs.
- Internal padding steps 1–8 equal current height × step/16 × theme padding factor.
- Component gaps may use these lengths. Do not add the padding-prop multiplier to gaps; retain existing prop multipliers for insets. Do not apply the theme factor twice.
- Select a fixed step nearest the medium-size spacing: control height 28px and current gap 6px at a 16px root font.
- Preserve explicit gap overrides, physical-tab exclusions, and accessibility behavior.

## Approval gates and sequence

1. Approve the implemented examples before the remaining batch of 10+ similar changes: menu-group gaps use step 1; Checkbox/RadioGroup label gaps use step 3.
2. Migrate agreed ordinary spacing. Gap multipliers map as follows: `.25` → step 1; `.5` → 2; `.75` and `1` → 3; `1.25` → 4; `1.5` → 5; `2` → 7. Consumers include Field, InputFrame, Select, Stat, Legend, chart tooltips, empty states, cards, and pagination. Review negative margins and alignment offsets separately.
3. Decide Content prose policy: retain its documented gap rhythm, or extend the contiguous scale to 1–16. Four-gap heading/rule spacing is 24px at medium; nearest step 14 is 24.5px.
4. Review Timeline spacing with marker widths, colored insets, and connecting-line endpoints. Review other offsets, dimensions, motion, typography-relative spacing, ChatMessage proportions, and fixed control anatomy individually before changing them.
5. Coordinate with [shared menu items](SHARED_MENU_ITEM_PLAN.md) and [inline title/subtitle](INLINE_TITLE_SUBTITLE_PLAN.md). Keep their proposed size, orientation, and API/default changes separate.

## Verification and completion

- Add focused unit tests before changes; test observable spacing and preserve explicit overrides.
- Verify all supported sizes, theme factors, local padding values, nested scopes, narrow layouts, and affected geometry in live previews.
- Update affected existing READMEs. Run types, lint, spelling, formatting, appropriate unit tests, and `pnpm check:component-spacing`.
- Record the new warning count and retained cases. Completion means approved spacing is standardized and protected behavior verified; do not force warnings to zero.
