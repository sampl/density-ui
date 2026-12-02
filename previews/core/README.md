# Density Core preview

- [Density UI](../../README.md).

- The Core catalog is a single-page visual API reference with a sidebar outline of section and matrix headings.
- Native HTML and CSS specimens cover supported Core values, interaction states, inheritance, layouts, title pairs, reveal behavior, and debug mode.
- React and Density components provide only the surrounding controls; specimen rendering remains independent of them.
- Core clickable matrices compare every color, emphasis, and appearance; typable matrices compare the nine emphasis and appearance combinations with one note that color has no effect.
- Size has its own comparison section with eight native input/button pairs, all eight shared padding lengths, and local theme-factor comparisons. States stay with each primitive.
- Native fixture controls use the shared theme-scaled inset. Layout specimens compare local padding values separately, preserving the named gap API.
- Ordinary ghost clickables also remain neutral.
- Fixture CSS supplies geometry separately from the Core behavior under test.
- Theme selection and Debug affect the catalog without replacing edited fields; interactive token and color editing stay in the theme preview.
- Typography compares font family, size, and emphasis on ordinary text.
- Dedicated title-pair comparisons show title-only, subtitle-only, and combined content in horizontal and vertical arrangements.
- Core catalog unit tests check specimen coverage and native rendering boundaries.
- For typable color neutrality in Chromium, run `pnpm build:package`, `pnpm exec playwright install chromium`, then `pnpm check:core:browser`.
- This isolated CSS check covers all themes, color scopes, emphases, appearances, and field states without an app server.
