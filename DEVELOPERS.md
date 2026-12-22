# Developing Density UI

Use Node.js 24.x and pnpm 9.15.9. Run the commands below from the repository root after `pnpm install`.

## Agent skills

- The consumer skill at `skills/SKILL.md` ships with Density. Its resources cover installation, React components, Core styling, themes, UI review in consumer apps, migration, and updates.
- The [maintainer QA skill](dev/skills/density-qa/SKILL.md) reviews Density itself and reports findings before fixes. It lives in the checkout, outside the package allowlist.

Open an agent session in the checkout and paste this prompt. Replace “current changes” with a commit range or subsystem when needed.

> Read and follow `dev/skills/density-qa/SKILL.md` to review the current changes.

The path tells the agent to load the skill directly from the checkout. Use it for a targeted code review, including browser and accessibility checks when the change can affect the UI.

## Repository checks

- `pnpm validate` runs types, lint, spelling, formatting, tests, and repository contract checks. Use `pnpm ts`, `pnpm lint`, `pnpm spellcheck`, `pnpm format:check`, `pnpm test`, and `pnpm check` to run those stages individually.
- `pnpm test` runs Vitest at the root and in the supporting projects. Tests alongside code in `src/` cover component behavior, Core styling and lint rules, and theme validation and contrast. Tests in `dev/scripts/` cover build and development tooling. Supporting project tests cover their own UI or tooling, including the eval runner and its fixtures. Use `pnpm exec vitest run <test-path>` for a focused root test.
- `pnpm check` verifies repository contracts such as CSS variables, icons, component API metadata, and legacy attributes, along with supporting project checks. `pnpm build:apps` checks the supporting apps' production builds.
- `pnpm check:component-spacing` reports remaining current-gap references in production React components, shared helpers, and charts, with source locations and occurrence/file counts. It runs during `pnpm lint`; findings are warnings and do not fail the check. Tests, generated files, documentation, and Core defaults are excluded.
- [CI](.github/workflows/ci.yml) runs `pnpm validate`, `pnpm build:apps`, and the package acceptance workflow below on pull requests targeting `main` and pushes to `main`.

## Browser QA

- Run `pnpm dev` to build the package and start the component gallery (`previews/components/`), example browser (`previews/examples/`), theme preview (`previews/theme/`), Core catalog (`previews/core/`), and documentation site (`www/`). The launcher prints their local URLs. For one app, run `pnpm --dir <directory> dev`. Restart a standalone preview after library changes so it serves freshly compiled exports.
- The Core catalog runs at `http://localhost:5176`. Its Theme and Debug controls affect only the specimens. Compare the full clickable and typable matrices, then use the separate size, state, layout, inheritance, and reveal sections for focused checks. Exercise keyboard focus and reveal with a pointer, touch, and reduced motion when changing those behaviors. The catalog intentionally preserves repeated appearances where Core attributes have no visual effect.
- Use the relevant preview to exercise the actual change and inspect its rendered accessibility. The gallery isolates component variants, the Core catalog compares native HTML/CSS attribute behavior, the theme preview shows appearance and tokens in context, and the examples and docs show composed interfaces. Run these targeted browser checks on demand, including during maintainer QA.

## Package acceptance

- `pnpm pack:local` builds and inspects the actual archive for allowed files and public exports. It refuses to overwrite an existing versioned archive under `artifacts/packages/`.
- Install Chromium with `pnpm exec playwright install chromium`, then run `pnpm test:package`. This installs the archive in clean consumers outside the workspace and checks builds, declarations, imports, and update and rollback behavior. The [Playwright checks](dev/scripts/package-browser.mjs) cover representative interactions, focus, themes, portals, and charts. The command reuses an existing archive for the current version, so confirm it contains the build you mean to verify.
- CI installs Chromium, packs the current build, and runs package acceptance. Successful pushes to `main` also upload the archive and checksum as `density-alpha`.

## AI evals

- The [eval suite](evals/README.md) measures how well downstream agents use the public package, consumer skill, and documentation to build desktop React interfaces. It checks build, usage, source policy, and screenshot capture, with optional visual review.
- After `pnpm build:package`, run `pnpm --filter density-evals evaluate -- --generator-command "<command>" --prompt crm-customer-wizard` to evaluate one prompt. The eval README documents public contexts, reviewer and browser options, fixture adapters, and the `gallery`, `preview`, and `demo` commands for inspecting results.
- Eval runs are on demand and report-only. CI checks the eval tooling and committed contracts through repository validation.
