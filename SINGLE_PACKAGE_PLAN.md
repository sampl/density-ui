# Single-package distribution plan

Status: All five phases implemented and verified on October 30, 2026. The immutable `0.1.2` archive passed isolated core/React consumers and the real Chord Composer integration, including its production build and browser checks. Registry publication remains outside this milestone.

### Agreed direction

- One distributable `density-ui` package, owned by the repository's root `package.json`.
- Library implementation under `src/core/` and `src/react/`, with private helpers kept beside their owning module. Public entrypoints select the supported exports; not every source file is public.
- Explicit `density-ui/core` and `density-ui/react` imports; no root component barrel.
- React component metadata belongs in `src/react/component-api/` and is imported through `density-ui/react/component-api`.
- Token/CSS lint tools belong under `src/core/tooling/`; React lint tools belong under `src/react/tooling/`.
- Supporting projects live at the root as `www/`, `examples/`, and `evals/`. There is no `packages/` or `apps/` wrapper and no nested `density-ui` package folder.
- One consumer skill at `skills/SKILL.md`, with multiple resources. Do not retain separate core and React skills.
- Deliver a versioned local tarball first. No registry publication is part of this milestone.

Explicit stylesheet imports, the build tools, and version `0.1.0` below are recommended implementation defaults. Preserve the agreed architecture while verifying those defaults against real builds. Do not treat settled layout and skill decisions as open questions again.

## 1. Outcome

Ship one versioned Density package that a separate personal project can install from a committed local `.tgz` file. Expose distinct modules for core, React, themes, metadata, and tooling through that package. Neither installation nor deployment should require publishing Density to npm or GitHub Packages, access to this checkout, or consumer overrides for unpublished internal packages.

The first supported integration target is a TypeScript React application using Vite. Also verify framework-neutral core use. Existing Astro documentation must continue working. Do not claim Next.js App Router, React Server Components, CommonJS, or universal SSR support before testing those environments.

Third-party dependencies can still be downloaded from npm. The tarball contains Density's implementation, not an offline copy of its entire dependency graph.

### Done means

- One distributable package manifest, version, tarball, and consumer dependency for Density; supporting private projects may retain their own manifests.
- Public JavaScript and declarations are compiled; consumers do not compile our `.ts` or `.tsx` implementation files.
- Every public export resolves inside the tarball and its installed dependencies.
- Core imports never load React, component code, browser globals, or lint tools.
- React uses the consuming application's compatible React instance.
- A clean consumer installs, type-checks, builds, and renders from the tarball.
- The same consumer can update to another tarball and roll back through Git.
- The website, examples, preview, eval tooling, and repository checks work after migration to the new public paths.
- Installation and update guidance ships with the package and matches reality.

## 2. Starting state and concrete gaps

Before migration, the repository contained two consumer-oriented workspace packages: `density-css` and `density-base-ui`. Examples, website, and evals consume their source through workspace dependencies.

- **Package identity:** Currently, two independent `0.0.0` packages. Required change: one consumer-facing package and release version.
- **React exports:** Currently, `src/index.ts` exports source and imports global CSS. Required change: compiled ESM and declarations; explicit stylesheet contract.
- **Internal dependency:** Currently, the React package depends on `density-css` through `workspace:*`. Required change: resolve internally during build; no old package dependency in artifact.
- **CSS:** Currently, global entry imports normalize, both themes, mechanics, and primitives. Required change: self-contained exported CSS with deliberate order.
- **Component styles:** Currently, imported beside components, plus Command CSS at root. Required change: preserve all anatomy styles in a documented React stylesheet.
- **Tooling:** Currently, two ESLint plugins and one Stylelint plugin. Required change: separate public tooling exports within the single package.
- **Metadata:** Currently, adapter imports generated and annotation JSON. Required change: include or compile every required asset; keep a separate metadata entrypoint.
- **Skills:** Currently, two package-specific skills and relative resource links. Required change: merge them into one `skills/SKILL.md` with focused resources and updated paths.
- **Consumer typing:** Currently, source imports require development-only D3 types. Required change: prove generated declarations resolve without repository dev dependencies.
- **Install guidance:** Currently, source checkout workflow without complete external setup. Required change: document local tarball installation and updates.

The October 30, 2026 review found 531 passing tests and successful examples and website builds, but `pnpm validate` failed on stale generated component API metadata. The preview build separately had ten string-to-boolean padding errors. Recheck these observations when implementation starts; they are a baseline, not permanent assumptions about the checkout.

## 3. Public API

Keep the repository root package name `density-ui` and turn that manifest into the single distributable package manifest. There is no second package with that name, so no root rename is needed. Registry name availability has not been checked and is not a condition of local packaging.

```tsx
// Application entry: import each stylesheet once, in this order.
import "density-ui/core.css";
import "density-ui/react.css";

import { Button, Dialog, Input, View } from "density-ui/react";
import type { DensitySize } from "density-ui/core";
```

Core-only applications import `core.css` and, optionally, the `core` JavaScript or type exports. They do not import `react.css` or `react`.

- **`density-ui/core`:** Attribute value arrays, constants, and types from the CSS contract.
- **`density-ui/core.css`:** Reset, built-in themes, shared mechanics, primitives, and debug styles.
- **`density-ui/react`:** Components, props, chart types, and browser-safe helpers.
- **`density-ui/react.css`:** Component anatomy and interaction styles.
- **`density-ui/themes`:** Built-in theme metadata.
- **`density-ui/themes/density-modern.css`:** Existing standalone Modern theme tokens.
- **`density-ui/themes/density-acid.css`:** Existing standalone Acid theme tokens.
- **`density-ui/variables`:** Token registries and their declarations.
- **`density-ui/theme-check`:** Theme validation utilities.
- **`density-ui/react/component-api`:** Generated metadata, annotations, adapter functions, and types.
- **`density-ui/eslint/core`:** Existing CSS/token ESLint plugin.
- **`density-ui/eslint/react`:** Existing controlled-component ESLint plugin.
- **`density-ui/stylelint`:** Existing CSS Stylelint plugin.

Use an explicit `exports` map; do not expose arbitrary source or `dist` paths. There is no root `density-ui` barrel for the first release: callers choose `core` or `react`, keeping the dependency boundary visible. Do not export all React components from a framework-neutral root.

Keep the existing standalone theme exports for API continuity. Both themes remain included in `core.css` initially, so consumers do not need additional theme imports for normal use. Splitting themes or making the reset optional is separate future work.

### CSS behavior

- Require explicit `core.css` and `react.css` application imports. Importing a React component must not silently apply the global reset.
- Remove the global `import "density-css"` from the existing React barrel and add explicit CSS imports to all repository application entrypoints.
- Continue allowing component-local CSS imports in authored source. The library build extracts those into `react.css`; compiled JS must not require private CSS source files or duplicate the global core sheet.
- Preserve dependency order, zero-specificity selectors, theme scope behavior, custom properties, overlay styles, and the standalone Command stylesheet.
- Mark CSS as side-effectful in the final manifest. Mark JavaScript as removable only after auditing initialization behavior and verifying production output.
- Test an application with its own global styles, nested scopes, and portals. Size and emphasis do not inherit across portals today; packaging must not promise to solve that existing behavior.

### Keep metadata out of ordinary component imports

The current React barrel re-exports `componentApi`. Move this subsystem to `src/react/component-api/` and expose it only through `density-ui/react/component-api`. For example, the existing `density-base-ui/src/componentApi/index.ts`, which loads generated metadata and provides `getComponentApi`, moves to `src/react/component-api/index.ts`. This prevents documentation assets from becoming an accidental part of ordinary UI imports. Update the website and preview callers that need metadata explicitly.

## 4. Repository layout and ownership

The repository root is the library package. `src/` contains library implementation; the supporting projects, consumer skill, and build scripts live outside it:

```text
density-ui/
  package.json                      single distributable package and root scripts
  pnpm-workspace.yaml               root library and private supporting projects
  README.md                         consumer quick start and repository guidance
  src/
    core/
      index.ts                      public contract values and types
      styles/                       global CSS mechanics and primitives
      themes/                       theme CSS and metadata
      tooling/                      exported token/CSS lint plugins
    react/
      index.ts                      public React components, props, and helpers
      components/                   component source and anatomy CSS
      charts/                       shared chart implementation
      shared/                       private React helpers
      component-api/                metadata adapter, types, annotations, generated data
      tooling/                      exported React lint plugin
  skills/
    SKILL.md                        one consumer-facing Density skill
    resources/                      installation, core, React, theming, updates, etc.
    agents/                         consolidated skill metadata if used
  www/                              private website and documentation
  examples/                         private full-product examples
  evals/                            private evaluation tooling and fixtures
  preview/                          private component gallery (recommended location)
  scripts/                          maintainer build, generation, and validation scripts
  dist/                             generated public ESM, declarations, CSS, assets
  artifacts/packages/               ignored versioned tarballs and verification reports
```

`src/` is the home of library implementation, not a promise that each file is directly exported. Internal helpers and component styles belong there too. Public exports are deliberately selected by entrypoints such as `src/core/index.ts` and `src/react/index.ts`; `package.json` maps consumer import paths to the compiled output in `dist/`. The skill, README, and notices also ship, although they live outside `src/`.

Core owns framework-independent tokens, attributes, themes, and their lint tools. React owns components, chart implementation, component metadata, and React-specific lint tools. There is no generic top-level `src/tooling/` or `src/component-api/`. Convenient public paths such as `density-ui/eslint/core` can map to core-owned files without mirroring every internal directory.

Keep `www/`, `examples/`, and `evals/` as private workspace projects with their own manifests and dependencies where useful. Make the existing gallery a private `preview/` project so library source remains separate from preview UI. These are supporting workspace projects, not additional public Density packages. `src/core/` and `src/react/` do not get independent package manifests or versions.

The root manifest must describe the installed library as well as provide repository commands. Put browser/runtime dependencies and optional peers there, retain build/test tools as development dependencies, and keep website-specific dependencies in `www/`. Explicitly allowlist distributable files so packing the root cannot include supporting projects or maintainer material. Keep registry-publication protection in place while implementing local packing. The current private packages can already be packed with pnpm; a local tarball does not require enabling registry publication on the root manifest.

### Source and folder migration

- Move `density-css/contract.ts` into the core module and re-export its public values/types from `src/core/index.ts`.
- Move CSS from `density-css/src/` into `src/core/styles/` and theme CSS into `src/core/themes/`; update CSS import paths and preserve ordering.
- Move theme metadata, variable registries, and theme validation helpers into `src/core/`. Keep their existing capabilities and declarations while assigning clear entrypoints.
- Move the CSS ESLint/Stylelint plugin implementations into `src/core/tooling/` and the React plugin into `src/react/tooling/`. Maintainer check/generation scripts live under root `scripts/`, not in public tooling exports.
- Move `density-base-ui/src/components/`, `charts/`, and `shared/` into the matching directories under `src/react/`. Move the public barrel to `src/react/index.ts` and update relative imports.
- Move `density-base-ui/src/componentApi/` to `src/react/component-api/` and its generated metadata to `src/react/component-api/generated/`. Adjust the adapter, generator, stale-artifact check, and fixtures together.
- Rename `density-www/` to `www/`, `density-examples/` to `examples/`, and `density-evals/` to `evals/`. Move `density-base-ui/preview/` and its Vite entry HTML/configuration into the private gallery project.
- Preserve tests and component READMEs beside their owning source where useful; exclude tests, fixtures, and internal docs from the emitted library and tarball. Move shared test setup deliberately and update fixture paths that assume package-relative working directories.
- Merge the two consumer skills into the single root skill and its resources. Remove the old skill roots once all references are migrated.
- Migrate applicable scripts/configuration into the root library package, preserving core and React validation boundaries. Update workspace membership, filters, CI, and the lockfile; do not let recursive scripts run the root script again and recurse indefinitely.
- Remove the old `density-css` and `density-base-ui` package manifests and directories once their contents and consumers are migrated. Do not keep them as permanent private library packages or add a separate assembly package.

Use moves and updated references rather than creating a second maintained copy of components, contract values, or metadata. Keep file movement and packaging behavior in reviewable steps. Consolidating source into `src/` is part of this milestone; unrelated component redesigns and broad lint/test tooling rewrites are not.

## 5. Dependency policy

- **Internal Density modules:** Compile/bundle into the artifact; rewrite declarations to internal relative references.
- **React and ReactDOM:** Compatible peer dependencies; never bundle private copies.
- **React-specific implementation libraries:** Keep Base UI, Motion, React Aria Components, and D3 as ordinary external runtime dependencies initially.
- **Normalize:** Include its CSS in the built core sheet, preserving applicable notices.
- **ESLint and Stylelint:** Optional peers; their modules load only through tooling exports.
- **Build/test tooling:** Development dependencies only.
- **D3 declaration packages:** Include as a consumer dependency only if emitted public declarations actually reference their types.

Declare React and ReactDOM as optional peers at the top level so importing core does not itself demand React. This does not guarantee a React-free installation: ordinary React-specific dependencies can bring their own peer requirements. Inspect the complete installed dependency graph rather than assuming optional top-level peers solve transitive installation.

**Recommended tradeoff:** one simple installation may download dependencies for modules a consumer does not use. Importing core must still have no React runtime dependency, and bundling core must exclude React code. Strictly avoiding all React-related downloads would require making implementation libraries optional peers and asking React consumers to install more packages, or returning to multiple distributed packages. Defer that complexity.

Audit the actual public declaration graph for D3 references. Compiling to `.d.ts` can remove implementation-only type requirements, but this must be verified in an isolated TypeScript consumer rather than assumed. Do not move every dependency to peers merely to make the manifest look smaller.

## 6. Build and artifact contract

Use the repository's installed Vite 7 library tooling for ESM/CSS output and TypeScript for declaration emission. Do not combine packaging with a Vite or TypeScript major upgrade. Select any declaration assembly plugin only after a small proof confirms it can resolve the shared core/React contract types and JSON metadata without leaking workspace paths.

The build pipeline should:

1. **Start with a clean build folder.** Remove the root package's previously generated `dist/` files so an old file cannot accidentally make it into the next release. Leave source files and other workspaces untouched.
2. **Check that the component API information is up to date.** The generated descriptions of component props must match the current code. If they are stale, fail with a clear regeneration command. During implementation, regenerate and review them as a separate source change before retrying; packaging should never silently change that information.
3. **Build the JavaScript that applications will import.** Compile each public module, such as core and React, along with any shared Density code. Bring our internal modules together inside the package so consumers no longer need `density-css` or `density-base-ui`. Keep third-party libraries as installed dependencies, including React's JSX runtime, rather than embedding extra copies in our output.
4. **Prepare the stylesheets.** Produce a complete `core.css`, including the normalize reset and all imported core styles. Produce `react.css` separately for component-specific styles, and keep the standalone theme files available. Consumers should receive ready-to-use CSS without needing access to our source folders.
5. **Generate the TypeScript information consumers need.** Create `.d.ts` files for every public JavaScript module so editors can provide autocomplete and applications can check types. All references must resolve within the installed package or its declared dependencies, with no links back to source `.ts` files, this checkout, workspace dependencies, or the old package names.
6. **Include the data used by documentation and developer tools.** Ship the generated component API information and its supporting annotations, either compiled into JavaScript or included as JSON with working import code. These modules must also run in Node without a browser or a CSS loader.
7. **Add the guidance that travels with the package.** Include the single consumer agent skill and its resources, the installation README, and any required license notices so a separate project has the instructions that match its installed version.
8. **Check the assembled package before packing it.** Confirm that it contains only the intended files, every advertised import points to a real file, dependencies are declared correctly, and the stylesheets are complete.
9. **Create the installable file.** Run `pnpm pack` to write the versioned `.tgz` archive into `artifacts/packages/`. This is the file a personal project will copy into its `vendor/` folder and install.
10. **Check what the consumer will actually receive.** Extract and verify the `.tgz` itself to catch files that were omitted or unexpectedly included during packing. A correct build folder alone does not prove that the delivered package is complete.

Follow the existing `.mjs` convention for authored build/check scripts and ESM output. Use `.d.ts` declarations with the package marked `type: module`; verify extension and resolution behavior with the target TypeScript configurations. Ship ESM only initially. Avoid Node-only imports in browser entrypoints.

Allowlist runtime output, consumer docs, skills, and required notices in `files`. Exclude preview, website, examples, evals, fixtures, tests, source implementation, maintainer scripts, caches, and local paths. Preserve notices for any third-party code or CSS copied into the artifact. Keep the existing proprietary/unlicensed position unless a separate license decision is made.

Check source maps before shipping them: either omit them initially or ensure they do not disclose absolute machine paths or unintentionally redistribute excluded source. An artifact check should enforce the chosen policy.

### Proposed repository commands

These names are planned interfaces, not commands that exist today:

```sh
pnpm build:package        # Build and verify distribution files
pnpm pack:local           # Build, verify, and pack; never publish
pnpm test:package         # Install the actual archive into isolated consumers
```

Run packing from the repository root, which owns the distributable manifest. Use one canonical implementation of build/pack orchestration to avoid running the same build through both wrappers and lifecycle hooks. If `prepack` performs the build, the root wrapper should delegate to it. Consumers must not need a `prepare`, `postinstall`, or other install-time build step.

## 7. Migration map

- **Side-effect `density-css`:** `density-ui/core.css`.
- **`density-css/contract`:** `density-ui/core`.
- **`density-css/variables`:** `density-ui/variables`.
- **`density-css/themes`:** `density-ui/themes`.
- **`density-css/theme-check`:** `density-ui/theme-check`.
- **`density-css/themes/*.css`:** Corresponding explicitly exported `density-ui/themes/*.css`.
- **`density-css/eslint-plugin`:** `density-ui/eslint/core`.
- **`density-css/stylelint-plugin`:** `density-ui/stylelint`.
- **Components/helpers from `density-base-ui`:** `density-ui/react`, plus explicit `core.css` and `react.css` imports.
- **Metadata from `density-base-ui` or its `/component-api`:** `density-ui/react/component-api`.
- **`density-base-ui/eslint-plugin`:** `density-ui/eslint/react`.

Replace old `density-css` and `density-base-ui` imports throughout the migrated library source with appropriate relative imports between source modules. Avoid self-importing compiled `density-ui` exports from its own source, which would make a clean build depend on an existing `dist/`. Supporting projects and public guidance use the new package entrypoints. Do not leave legacy workspace aliases or distribute shim packages for the old names.

Audit more than import statements:

- Root and supporting-project manifests, workspace membership, lockfile, and filtering scripts. Keep the root name `density-ui`.
- Website Astro/Vite configuration, notably its current `noExternal` settings.
- Component gallery and examples application bootstrap CSS.
- Generated API extraction, annotation fixtures, and preview metadata callers.
- Lint configurations, diagnostic wording, and import-sensitive rule tests.
- Evals scaffold dependencies and generated application manifests in the current `density-evals/src/cli.mjs`, moving to `evals/src/cli.mjs`.
- Evals source policy, usage detection, documentation snapshots, and skill context paths in `policy.mjs`, `runner.mjs`, `documentation.mjs`, and `contracts.mjs`; update their tests alongside behavior.
- Public website installation docs, code samples, skills, and resource links.

Use built package exports in repository consumer apps to exercise the same boundary as external users. Add an explicit build-before-dev/build dependency. A watch mode may refresh distribution output for development; a source alias must not become the only reason consumer validation passes.

## 8. Consumer skills and documentation

Ship exactly one consumer-facing skill at `skills/SKILL.md`. It introduces Density and routes the agent to focused resources for installation, core CSS/tokens, React components, finding or creating components, theming, migration, and updates. Merge the current skills' useful content, remove duplicated introductions and conflicting instructions, and preserve valid relative resource links. Consolidate any agent metadata into one `skills/agents/` directory.

Do not create nested `skills/core/SKILL.md` or `skills/react/SKILL.md` entrypoints. Resources can be organized by topic without becoming separately installable skills. Packaging the skill makes it available to read; it does not automatically register it with an editor or agent. Check the packed skill's links and examples against the package's actual exports.

Update guidance to cover:

- One local tarball dependency and the intended directory layout.
- Explicit CSS imports and their order; global reset and built-in theme behavior.
- Controlled component examples and use of the separate metadata entrypoint.
- Required React compatibility, tool peers, and third-party dependency downloads.
- How to locate the one bundled skill, its resources, and version-matching API documentation.
- How to update and roll back a package snapshot without source links.
- Current support limits; omit invented registry versions and unimplemented CLI commands such as `density init` or `density explode`.

Use the root README as the public installation contract and the README shipped with the package. Keep its consumer quick start clear, with repository development instructions in a separate section or linked maintainer document. Reference this plan from the README rather than duplicating its implementation checklist.

## 9. Local installation, updates, and rollback

Propose `0.1.0` for the first usable local release. Use a new version and tarball filename for every delivered change. Never replace an archive in place under an existing version; package-manager integrity and caching depend on stable files.

The consumer commits:

```text
vendor/density-ui-0.1.0.tgz
package.json
pnpm-lock.yaml
```

Its Density dependency is:

```json
{
  "dependencies": {
    "density-ui": "file:./vendor/density-ui-0.1.0.tgz"
  }
}
```

Copy the produced tarball to `vendor/`, run `pnpm add ./vendor/density-ui-0.1.0.tgz`, then verify the manifest records the intended relative file dependency. Run a production build and commit the resulting manifest, lockfile, and archive together. React applications also declare their compatible React and ReactDOM dependencies.

For an update, produce a new versioned archive, update the file dependency and lockfile, and recheck the consumer. Remove the superseded archive from the current tree once unused; Git retains history. Roll back the manifest, lockfile, and archive as one change, then reinstall using the restored lockfile.

The consumer's CI uses a frozen lockfile and the committed archive. No absolute path, checkout symlink, sibling repository, or internal-package override is needed. Keep a release record with package version, source commit, archive checksum, and validation results outside the runtime bundle. Byte-for-byte reproducible tarballs are not a first-milestone requirement.

## 10. Validation and acceptance matrix

Run installation tests in a temporary directory outside this workspace, without inherited `node_modules`, TypeScript paths, source aliases, or `NODE_PATH`. Install third-party dependencies normally and use the exact tarball that would be delivered. A network-free test that borrows repository dependencies is useful diagnostically but does not satisfy the clean-install gate.

- **Archive contents:** All export targets exist; no supporting-project files, excluded material, old Density dependency, workspace protocol, or absolute source paths. The artifact contains one consumer skill and all of its referenced resources.
- **Core-only consumer:** No direct React dependency; contract/constants and CSS build; no React or UI-library imports in core output.
- **React TypeScript consumer:** Strict type-check succeeds without separately installing Density's development-only types.
- **Type resolution:** Test bundler resolution and NodeNext resolution for Node-importable core/metadata/tooling exports.
- **React compatibility:** Test advertised React 18.2 and React 19 ranges; narrow claims if dependencies cannot support them.
- **Production consumer build:** Named component imports compile from installed ESM with no source-transpilation exception.
- **Runtime interactions:** Button action, controlled input update, dialog open/close/focus, and a measured chart work in browser.
- **Styles:** Light/dark and both themes, sizes, component anatomy, portal content, CSS order, and reset coexistence verified.
- **Tree shaking:** Core bundle excludes React; small component bundle excludes unrelated chart/animation implementations and metadata.
- **Node tooling:** Metadata/core helpers import without DOM/CSS; lint plugins work with supported tool peers and remain optional otherwise.
- **Update/rollback:** Two different archive versions can be installed successively and the original restored with its lockfile.
- **Repository consumers:** Website, examples, preview, and eval smoke checks work through new paths.

Measure packed size and representative built JS/CSS sizes and save a baseline. CSS may initially contain all React anatomy styles; selective per-component CSS is not required. Investigate unexplained JS size increases before setting a budget. If unused chart or animation code cannot be removed from a small React import, fix the build boundary rather than hiding the result with a larger limit.

Run the existing validation suite after functional changes. Include preview typechecking/build in the packaging gate because the current root typecheck does not catch its padding errors. Add a PR CI job that builds, packs, inspects, and installs the artifact; it must not publish or commit generated tarballs. Separate ordinary checks from the slower React-version compatibility matrix if needed, but both must pass before delivering a local release.

## 11. Ordered implementation phases

### Phase 1: establish the baseline

- [x] Read the agreed direction above and preserve it. Verify recommended CSS/build defaults, ESM-only scope, and installation-size tradeoff against the implementation requirements; do not reopen the settled source layout or single-skill decisions.
- [x] Fix preview padding usage against the boolean API.
- [x] Inspect and regenerate stale component metadata, reviewing the actual diff.
- [x] Run the baseline validation and preview checks; record remaining failures.

Exit: a trustworthy baseline and a recorded implementation approach consistent with the agreed public contract. No packaging work is hidden inside unrelated component redesigns.

### Phase 2: migrate source and prove the root package build

- [x] Move core and React library source under `src/`, including owned tooling and `src/react/component-api/`. Update tests, metadata generation, and imports.
- [x] Make the existing root `density-ui` manifest the distributable manifest; merge library dependencies and scripts without introducing another package layer.
- [x] Prove compiled core and React output, separate CSS, declaration assembly, and a small external Vite consumer before completing ancillary exports.
- [x] Audit D3 type resolution, React identity, CSS side effects, and unused JS.
- [x] Complete metadata, themes, registries, validators, and tooling exports.
- [x] Add export/asset/dependency checks and remove the superseded core/React package manifests once source migration is complete.

Exit: one self-contained installed package with no dependency on old package names, and all advertised entrypoints resolve.

### Phase 3: migrate repository consumers and guidance

- [x] Rename supporting projects to `www/`, `examples/`, and `evals/`; extract the private gallery into `preview/`. Update workspace/configuration paths and migrate their imports to the root library.
- [x] Establish build/watch ordering without relying on consumer source aliases.
- [x] Merge both old skills into one `skills/SKILL.md` and its resources; rewrite installation/update instructions and verify resource links.
- [x] Update the root consumer/repository README and public website installation docs. Remove old package paths from guidance and lint configurations.
- [x] Run package checks and all application production builds.

Exit: repository examples demonstrate the same import and stylesheet contract external users will use.

### Phase 4: pack, install, and exercise the artifact

- [x] Add canonical local packing and isolated consumer-test commands.
- [x] Inspect archive contents and execute the acceptance matrix.
- [x] Verify update/rollback and frozen-lockfile installation.
- [x] Add the artifact verification gate to CI and record size baselines.

Exit: clean installation of the real tarball succeeds without checkout access.

### Phase 5: deliver the first personal-project release

- [x] Produce the first versioned archive and its release record.
- [x] Install it in the selected personal project and implement one small screen.
- [x] Check actual project styles, interaction behavior, and production build.
- [x] Resolve integration blockers and document known limitations.
- [x] Mark the README packaging milestone complete only after this real use.

Exit: a separate project can install, use, update, deploy, and roll back Density from its own committed files. Registry publication remains separate work.

## Implementation record — October 30, 2026

- Source and supporting projects now follow the agreed root layout. There is one distributable manifest and one consumer skill; no legacy library package, source alias, or install-time build is required.
- The baseline had 531 passing tests. Preview padding now uses the boolean API, stale metadata was regenerated and reviewed, and the root verification run includes the gallery's 23 tests: 554 tests pass in total. Type checks, linting, spelling, formatting, generated-data checks, and repository checks pass. Existing warning-only component/example lint findings remain warning-only.
- Preview and examples production builds pass; the Astro production build generated 95 pages. Supporting apps use the compiled public exports with explicit build ordering.
- The build uses Vite 7.3.6 and TypeScript 5.9.3 without a declaration assembly plugin. Vite preserves ESM module boundaries and extracts separate core/React stylesheets; TypeScript emits declarations with explicit relative `.js` references. The artifact check verifies every relative JS/declaration reference, public target, declared dependency, stylesheet boundary, and consumer-skill link. Source maps and implementation source are excluded.
- The final archive is `artifacts/packages/density-ui-0.1.2.tgz`: 108,417 bytes, 203 files, SHA-256 `790b7c87ce7f6b8746a99b8bdb44a7ec49c30b866178fe62e0af1a25764070f0`. Earlier immutable `0.1.0` and `0.1.1` candidates were used to diagnose metadata/declaration and verification-harness issues; they are not the delivered snapshot.
- `pnpm test:package` passed normal registry installs outside this checkout for core without a direct React dependency, React 18.2.0, and React 19.3.0. Strict Bundler and NodeNext checks passed without separately installing D3 declarations. Optional tooling passed with ESLint 9 and Stylelint 16; workspace CSS checks also run against Stylelint 17. React and ReactDOM remain optional compatible peers.
- Both React versions passed button action, controlled input, dialog opening/dismissal/focus restoration, and measured-chart checks in Chromium. Browser checks cover Modern/Acid, light/dark modes, nested size scopes, actual portal theme inheritance, and application styles loaded after Density. Existing portal size/emphasis boundaries are unchanged.
- JavaScript initialization was reviewed for the side-effect declaration: ordinary library modules define constants, helpers, and component factories; metadata and lint initialization stay behind separate exports. Rendered-module inventories confirm core excludes React and a Button import excludes chart, animation, and metadata implementations. The core-only representative bundle is 137 bytes; Button bundles including React/Base UI are 91,945 bytes with React 18.2 and 70,100 bytes with React 19.3. The delivered core and React stylesheets are 207,341 and 75,228 bytes respectively. These are measured baselines, not size budgets.
- Frozen-lockfile installation, update to a distinct verification archive, and rollback to the original archive/manifest/lockfile passed. Checksum, dependency graphs, rendered-module inventories, browser measurements, and results are saved in `artifacts/packages/density-ui-0.1.2.verification.json`; the adjacent release record identifies the source commit and any uncommitted changes. PR CI builds apps, installs Chromium, packs, inspects, and exercises the actual archive without publishing it.
- The user-selected real project is `/Users/sampiercelolla/Repos/directed/chord-composer/chord-composer-app`. It installs the exact `0.1.2` archive from its own `vendor/` directory with a relative file dependency, matching SHA-256, and updated lockfile. Its existing Settings surface now uses controlled Density Dialog/Button components, explicit stylesheet ordering, and the app's body color-mode preference. The user approved upgrading its old Vite 2.9 toolchain to Vite 7.3.6 after current Base UI 1.9 `#prehydration` imports exposed an older resolver incompatibility. App-owned scoped styles keep settings controls readable in both modes and preserve the wide dialog layout with a fully visible close control.
- Chord Composer's type check, Vite 7.3.6 production build, spelling (76 files, zero issues), changed-file formatting, frozen filtered installation, and whitespace checks pass. Six production-browser checks pass with zero page errors: Settings tabs/account actions, stable light/dark contrast of at least 4.5:1, an 800×500 dialog without clipped controls or overflow, close/Escape focus restoration, tempo/playback controls, and the piano controls. Only the expected large-chunk build warning remains. No deployment or registry publication was performed.
- The Directed dependency change adds 593 lockfile lines and removes five. Only Chord Composer's existing importer changed; all preexisting package and snapshot data remains unchanged, with additional required dependency records added. Concurrent staged and unstaged work, including files staged by another actor, was preserved. The agents did not stage, commit, or stash anything.
- Support remains ESM, framework-neutral core, the tested React/Vite 7 consumers, and this repository's Astro site. Vite 2.9 is not supported by the tested current Base UI dependency graph. Next.js App Router/RSC, CommonJS, and universal SSR remain unverified.

## 12. Decision summary and deferred work

- **Public name and ownership — agreed:** `density-ui`, using the existing root package manifest; no root rename or nested distribution package.
- **Root component import — agreed:** Omit; use explicit `/react` and `/core` modules.
- **CSS integration — recommended default:** Explicit `core.css`, then `react.css`.
- **Source layout — agreed:** `src/core/` and `src/react/`, with owned tooling below each module and component metadata below React. Root supporting projects are `www/`, `examples/`, and `evals/`. A private root `preview/` for the existing gallery is the recommended additional location.
- **Metadata import — agreed:** `density-ui/react/component-api`.
- **Consumer skill — agreed:** One `skills/SKILL.md` with multiple topic resources.
- **Third-party dependencies — recommended default:** Ordinary runtime dependencies; accept extra downloads.
- **Initial compatibility — recommended default:** ESM, React/Vite and existing Astro; verify advertised React versions.
- **Local release numbering — recommended default:** Start at `0.1.0`; immutable versioned archives.
- **Legacy package names:** Migrate internal consumers; no separately distributed shims.

Defer registry accounts/publication, unrelated source refactors beyond the agreed layout migration, CommonJS, CDN bundles, strict offline installation, per-component installs, automatic init/explode CLIs, new lint presets, optional-reset redesign, and additional framework adapters. Add Next.js/RSC support as a named follow-up if the first personal project needs it; that requires deliberate client boundaries, directive preservation, CSS rules, and framework-specific tests.

### Handoff instructions

- Implement this plan in reviewable phases and update its checkboxes and any observed limitations as work progresses. The old package and directory names in the migration sections describe starting locations, not the target architecture.
- Preserve existing component behavior and the current CSS API while moving files. Recheck metadata/fixture paths, package-relative test assumptions, and root script recursion after each migration step.
- Treat a passing workspace build as necessary but insufficient: the release gate is installation and use of the actual root-package tarball outside the repository.
- Report unresolved decisions with a concrete recommendation and supporting evidence. Remaining implementation choices include the exact declaration assembly tool, final optional peer ranges, and compatible build configuration; they do not include restoring separate skills or an assembly workspace.
- The user-selected Chord Composer app completed actual installation, production build, and browser verification. Any future delivery requires a new immutable archive version and the same acceptance checks; do not overwrite `0.1.2`.

## References

The proposal uses established package mechanisms; exact configuration must be checked against the repository's installed versions during implementation.

- [Node.js package exports](https://nodejs.org/api/packages.html#subpath-exports): explicit public subpaths and private implementation boundaries.
- [npm package manifest](https://docs.npmjs.com/cli/configuring-npm/package-json/): package files, dependencies, peers, and optional peer metadata.
- [pnpm pack](https://pnpm.io/cli/pack): local tarball creation. Verify flags with the repository's pinned pnpm 9.15.9 rather than assuming newer CLI features.
- [Vite library mode](https://vite.dev/guide/build.html#library-mode): ESM library output, dependency externalization, and CSS extraction. Current online docs may describe a newer Vite than the repository's Vite 7; use matching options.
