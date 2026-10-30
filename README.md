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

Use Node.js 24.x and pnpm 9.15.9 for development.

```bash
git clone https://github.com/sampl/density-ui.git
cd density-ui
node --version
pnpm --version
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

Density packages are not published yet. The next distribution milestone is a
repeatable installation in a separate personal project using a local tarball;
publishing to npm or GitHub Packages can wait.

## TODO

- Implement [the single-package distribution plan](./SINGLE_PACKAGE_PLAN.md). Track packaging tasks and acceptance checks in the plan.

## File conventions

Use `.mjs` at Node/ESM boundaries: configuration, CLI and build/check scripts, public ESM exports, static-data generation, and Vitest test files that need Node facilities. Use TypeScript for UI and application code.

Every Density package uses Vitest through `pnpm test`; package `pnpm check` commands keep executable validation separate. Keep the package-level Code checks sections current as each linting rule evolves.
