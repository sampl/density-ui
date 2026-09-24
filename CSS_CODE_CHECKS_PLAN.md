# CSS code-check migration plan

## Goal

Make Stylelint the supported way for Density maintainers and consumers to validate CSS token use and static theme files. Keep non-Stylelint tooling only for package-wide contracts and runtime CSS-string validation. Publish supported Stylelint and ESLint presets.

## Boundaries

- Stylelint owns CSS-local custom-property namespace, registry membership, permitted literals, `var()` token references, and static theme completeness.
- ESLint owns JS, TS, and TSX inline-style token use and UI text-style overrides.
- A variable-contract module and CLI own cross-tree registry-to-core-CSS completeness and definition-only token reporting.
- `theme-check.mjs` remains the public runtime validator for CSS strings.

## Implementation

1. Extract a pure variable-contract inspection module. It should return structured diagnostics for registry variables absent from the complete `src/**/*.css` core tree and for definition-only declarations. Keep `check-variables.mjs` as the CLI wrapper, including `report:variables` output.
2. Add Vitest fixtures for every contract outcome and one integration test against the actual core CSS. Keep `pnpm check:variables` wired to the CLI so maintainers have an explicit package-contract command.
3. Expand the Stylelint plugin, using the PostCSS AST and the registry, to enforce the `--dn-` namespace, registered declarations, valid `var(--dn-*)` references, literal/convention policy, and per-theme public-token completeness.
4. Run the expanded Stylelint rules across core CSS and tests. Make `pnpm lint` the CSS-local policy command. Remove duplicated CSS-local validation from the contract CLI only after equivalent Stylelint coverage is proven.
5. Add an internal ESLint flat config and script for the existing inline-style rules, with rule and configuration tests.
6. Export and document consumer Stylelint and ESLint presets, including rules, options, peer-dependency compatibility, and examples. Keep direct plugin configuration available as an escape hatch.
7. Update the Density CSS README's code-check guidance and complete the related TODOs. Run unit tests, linting, type checks, spellcheck, formatting, and the variable-contract command.

## Success criteria

- Core CSS violations receive ordinary Stylelint diagnostics.
- Consumers can lint static theme files through a supported Stylelint preset.
- Registry-to-core-CSS omissions and definition-only inventory remain checked and reported by the CLI, with Vitest coverage for the inspection logic.
- Runtime validation of consumer-provided theme CSS remains public and tested.
- Each check has one clear owner, without duplicate failure reporting.

## Non-goals

- Do not force the definition-only report into Stylelint.
- Do not replace the runtime theme-validation API with Stylelint.
