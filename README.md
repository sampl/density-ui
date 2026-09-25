# Density UI

The main package for Density, a design system for data-dense user interfaces. This README represents docs for the repo itself and general todos; all package-level TODOs live in their respective package README files.

## Packages

- `/density-css` - shared token and attribute-driven presentation API for Density
- `/density-base-ui` - accessible React components that consume Density CSS and own their Base UI-specific anatomy styles
- `/density-base-ui/preview` - Vite source for the internal `density-base-ui` component preview; run `pnpm preview` in `density-base-ui` to inspect every built component and its representative variants
- `/density-examples` - internal Vite development dashboard with complete product-surface examples
- `/density-www` - public marketing website and documentation
- `/density-evals` - private repeatable visual evaluations for Density

The `density-base-ui` preview and `density-examples` are internal development dashboards.

## Setup

`mise.toml` is the source of truth for the local Node.js and pnpm versions. Enable mise in your shell once, then run `mise install` after cloning or whenever its tool versions change. Run `pnpm` commands only after mise has activated the project toolchain.

```bash
git clone https://github.com/sampl/density-ui.git
cd density-ui
mise install
pnpm install
```

Density CSS, Density Base UI, Density examples, the Density website, and Density evals are workspace packages.

## Agent skills

Consumer-facing skills live with the packages they support and are included in
their published package contents:

- `/density-css/skills` — use the Density CSS API, including its tokens,
  attributes, styles, linting, installation, and source-checkout updates.
- `/density-base-ui/skills` — install or update Density in React, use an
  existing component, or build a new component.

Repository-maintainer skills are distinct from these consumer skills. When they
are needed, keep them outside package `files` (for example, under
`/.agents/skills`) so they are not distributed to package consumers.

## Validation

Run the workspace checks from the repository root:

```bash
pnpm ts
pnpm lint
pnpm spellcheck
pnpm format:check
pnpm test
pnpm check
```

GitHub Actions is configured to run this complete validation suite for every
pull request to `main`. The intended `main` branch policy requires the `CI`
check to pass before a pull request can merge.

## Publishing

The documentation website currently publishes through Cloudflare when changes
are merged to `main`; that deployment is not managed by this GitHub Actions
workflow.

Density packages are not published yet. Publishing the package is a required
step before the project can leave its personal-prototype phase.

## File conventions

Use `.mjs` at Node/ESM boundaries: configuration, CLI and build/check scripts, public ESM exports, static-data generation, and Vitest test files that need Node facilities. Use TypeScript for UI and application code.

Every Density package uses Vitest through `pnpm test`; package `pnpm check` commands keep executable validation separate. Keep the package-level Code checks sections current as each linting rule evolves.

---

## TODO

### Private alpha

- Add shared AGENTS.md prompts for each package

### Public beta

- NPM org
- Publish packages to NPM

### Launch

### Later

- Consolidate CSpell into one root config.
  - Merge and deduplicate package dictionaries, while retaining package-specific generated-output ignores; avoid accidentally spellchecking `pnpm-lock.yaml`, Astro output, previews, and eval artifacts.
- Consolidate Vitest execution behind a root command and shared configuration.
  - Base UI tests depend on package-relative working directories, split jsdom/Node environments, and a separate React preview setup; a naïve workspace config can break fixture reads.
- Consolidate ESLint and Stylelint configuration at the root with path-scoped rules.
  - Preserve the different severities and exceptions for CSS, Base UI, examples, previews, and website demos; do not move public `density-css` or `density-base-ui` lint-plugin exports into repository-only tooling.
- Centralize developer-tool versions in root `devDependencies`.
  - Keep runtime dependencies and intentional lint-tool peer dependencies in publishable package manifests; this deliberately trades standalone copied-package checks for simpler monorepo development.
- Keep one root TypeScript policy and reduce package configs to minimal adapters.
  - Package adapters still need source boundaries and special cases such as Astro generated types/aliases, CSS `allowJs`, and preview-specific types; a single flat project would weaken those boundaries.
- Replace repeated package quality scripts with a documented root verification pipeline.
  - Retain focused package contract commands and ensure root orchestration still runs Astro sync before typechecking and does not accidentally include the eval scaffold as an independent quality target.
- Before publishing, verify package contents with `npm pack --dry-run` after each tooling consolidation step.
  - Root-only config files must not leak into published tarballs, while the public lint-plugin implementation files must remain included.
- Break the consumer-facing Density skills into independently installable skill directories when the package installation contract is finalized.
- Add a post-merge CI verification run for `main`.
- Revisit restricting pull requests to squash merges only.
- Enable a GitHub plan that supports private-repository protection, then enforce the `main` policy with a ruleset: require PRs and current `CI`, resolve conversations, and prohibit bypasses, force-pushes, and deletion.
- Review the small runtime `.mjs` utilities in `density-examples` and `density-www` for TypeScript migration where stronger typing would be valuable.
- More headless library support, like React Aria or Radix etc?
  - Add support to the website docs with tabs for each on examples
  - Programmatic index of components that we use to generate comparison tables
