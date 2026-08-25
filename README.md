# Density UI

The main package for Density, a design system for data-dense user interfaces. This README represents docs for the repo itself and general todos; all package-level TODOs live in their respective package README files.

## Packages

- `/density-css` - shared token and attribute-driven presentation API for Density
- `/density-base-ui` - accessible React components that consume Density CSS and own their Base UI-specific anatomy styles
- `/density-base-ui/preview` - Vite source for the internal `density-base-ui` component preview; run `pnpm preview` in `density-base-ui` to inspect every built component and its representative variants

The `density-base-ui` preview and the root-level `density-examples` package are internal development dashboards. `density-www` is the user-facing Density website and documentation.

## File conventions

Use `.mjs` at Node/ESM boundaries: configuration, CLI and build/check scripts, public ESM exports, static-data generation, and Vitest test files that need Node facilities. Use TypeScript for UI and application code.

Every Density package uses Vitest through `pnpm test`; package `pnpm check` commands keep executable validation separate. Keep the package-level Code checks sections current as each linting rule evolves.

---

## TODO

### Private alpha

- Add shared AGENTS.md prompts for each package

### Public beta

- NPM org

### Launch

### Later

- Review the small runtime `.mjs` utilities in `density-examples` and `density-www` for TypeScript migration where stronger typing would be valuable.
- More headless library support, like React Aria or Radix etc?
  - Add support to the website docs with tabs for each on examples
  - Programmatic index of components that we use to generate comparison tables
