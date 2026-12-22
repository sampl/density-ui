---
name: density-qa
description: Review Density UI's source for code and architecture quality.
metadata:
  internal: true
---

# Density maintainer QA

Please do a QA pass at the Density code and report findings to me.

## Work style

- While working on finding issues, please queue up a batch of findings and report them to me.
- Prefer to find issues in large batches that can be fixed all at once. An example would be "10 examples have unnecessary `position: relative` tags". Find categories of issues based on how many errors we can fix at once, more is better.
- Keep a round-robin list of sub-agents working on fixing the findings I approve so we're never blocked on waiting for an agent to finish their work. That way, you and I can quickly review the proposals, make decisions, and I can review agent work.
- Regularly keep me updated with a table list of what's been proposed and the status of each sub-agents work on the answer.
- Don't report back updates to me about how many tests are passing etc (except for reporting in the table). Focus instead on reporting new issues for me to consider.

Confirm with me (the user) what we should start reviewing before starting. Common things to review:

## Modules to review

### Theme

Run `pnpm check:theme-types`, `pnpm check:semantic-colors`, `node dev/scripts/theme/check-variables.mjs`, `pnpm exec stylelint "src/theme/**/*.css"`, and `pnpm exec vitest run src/theme dev/scripts/theme`. Report theme contract errors, Stylelint warnings and errors, and failed tests.

Ensure there are no large lists of duplicate theme colors.

Try to find other places where it would make sense to have theme variables inherit their value from other variables using the theme module's existing fallback logic.

### CSS core

Run `node dev/scripts/core/check-variables.mjs`, `pnpm exec eslint src/core dev/scripts/core`, `pnpm exec stylelint "src/core/**/*.css"`, and `pnpm exec vitest run dev/scripts/core`. Report Core contract errors, ESLint and Stylelint warnings and errors, and failed tests.

Make sure the API surface for the CSS core is small and focused.

### Components

Run `pnpm ts:library`, `pnpm check:component-api`, `pnpm exec eslint src/react dev/scripts/react`, `pnpm exec stylelint "src/react/**/*.css"`, and `pnpm exec vitest run src/react dev/scripts/react`. Report type and component API errors, ESLint and Stylelint warnings and errors, and failed tests.

Check overall consistency across comparable public component APIs, including prop names, types, defaults, and callback conventions. Use the same names for the same concepts; for example, equivalent title pairs should consistently use `title` and `subtitle` rather than `title` and `description`. Preserve intentional semantic differences and ask me when the distinction is unclear. Report inconsistencies and proposed changes before making fixes.

Identify styles that should live in Density Core (CSS) instead of being defined in the component CSS.

When you find a candidate for using core styles instead:

- If it is worth a custom component style, add a comment to prevent future agents from catching it along with an explanation from me (the human user).
- If it's not, we should either remove it or extend the core CSS API to support the style. Make a suggestion to me, and if you suggest a Core CSS API change, suggest what it would be called.

Please make sure the component preview has at least one example for all density-specific props.

Ask me about this before starting: I may want to go line-by-line for each component in other open source design libraries and compare each component to my equivalent component in Density. Please confirm the library I want to compare it to with me. If there are any missing parts or styles in Density that appear in the other library, please queue them up in a plan to add them to Density. If you’re unsure if something should be migrated, please ask me.

### Examples

Run `pnpm --dir examples ts`, `pnpm --dir examples test`, `pnpm --dir examples exec eslint . --format json`, and `pnpm --dir examples exec stylelint "src/**/*.css" --formatter json`. Report type errors, failed tests, lint warnings and errors, and separate counts for CSS blocks (`examples/no-custom-styles`), raw-style reports (`examples/no-raw-styles`), and distinct examples affected by either rule.

Check to make sure styles in examples are defined in the same way, either via CSS modules paired with each example or inline in a css style tag (which one?)

Ensure we have lint rules to encourage examples use idiomatic component props rather than custom styling

Try to remove custom styles from examples, even t when ignored by a lint rule.

- Run `pnpm --dir examples lint:css:audit --formatter json` and `pnpm --dir examples exec eslint . --no-inline-config --format json` to surface styles hidden by inline suppressions.
- Use those results as a starting point, then inventory styles from the source, including stylesheets, inline styles, and style blocks.

- **Remove** declarations that duplicate component defaults, restate inherited or shared styles, or have negligible effect. Check what the declaration actually changes before recommending removal.
- **Use existing options** when a Density component prop, or Density CSS Core layout primitive gives a close result.
- **Propose a component prop** when a style meaningfully changes a component and could be reused for other components. Identify the owning component, suggest a prop name and values, and note other examples that would benefit.
- **Keep** styles that serve an example-specific purpose or preserve a meaningful behavior with no suitable replacement. Only keep examples that are relevant to this example only. Get user approval before keeping.
