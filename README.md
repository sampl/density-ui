# Density UI

Density provides CSS foundations and controlled React components for data-dense interfaces. One private, versioned `density-ui` archive contains compiled ESM, declarations, CSS, metadata, optional lint plugins, and a consumer skill. Registry publication is not required.

## Install a local snapshot

Obtain a verified archive from the maintainer, copy it into your project's `vendor/` directory, and install it:

```sh
pnpm add ./vendor/density-ui-0.1.2.tgz
```

Commit the archive, `package.json`, and lockfile together. The dependency should read `"density-ui": "file:./vendor/density-ui-0.1.2.tgz"`. Third-party runtime dependencies download from npm. No checkout links or overrides are required.

React applications declare React and ReactDOM compatible with the package's peer ranges. Import the styles once at the application entry in this order:

```tsx
import "density-ui/core.css";
import "density-ui/react.css";
import { useState } from "react";
import { Button, Input, View } from "density-ui/react";
import type { DensitySize } from "density-ui/core";

export function Search() {
  const [value, setValue] = useState("");
  return (
    <View>
      <Input value={value} onValueChange={setValue} />
      <Button onClick={() => setValue("")}>Clear</Button>
    </View>
  );
}
```

Core-only applications import `density-ui/core.css` and optionally `density-ui/core`. Core imports do not load React. The global stylesheet includes the normalize reset, Modern and Acid themes, shared mechanics, and primitives. React CSS contains component anatomy styles. Check integration with existing global styles, nested theme scopes, and portals; size and emphasis do not inherit across portals.

## Public modules

Use explicit entrypoints; there is no root component barrel.

- `density-ui/core`: attribute values and types.
- `density-ui/react`: components, props, chart types, and browser-safe helpers.
- `density-ui/react/component-api`: version-matching metadata, annotations, and adapters.
- `density-ui/themes`: theme metadata.
- `density-ui/themes/density-modern.css` and `density-ui/themes/density-acid.css`: standalone theme tokens.
- `density-ui/variables` and `density-ui/theme-check`: token registries and theme validation.
- `density-ui/eslint/core` and `density-ui/eslint/react`: optional ESLint plugins.
- `density-ui/stylelint`: optional Stylelint plugin.

Tool consumers install the compatible ESLint/Stylelint peer shown in `package.json`; applications do not need them. Metadata and tooling load only through their own entrypoints.

## Agent guidance and updates

The single bundled skill is `node_modules/density-ui/skills/SKILL.md`; its topic resources cover installation, React, core styling, themes, migration, and updates. Packaging makes it readable but does not register it with an agent automatically.

Each delivery uses a new package version and filename. Copy the new archive into `vendor/`, update the dependency and lockfile, and verify the production build. Remove an unused old archive from the current tree. Roll back the archive, manifest, and lockfile together through Git, then run `pnpm install --frozen-lockfile`. CI needs only the committed files and ordinary third-party registry access.

The initial target is TypeScript React with Vite, framework-neutral core use, and this repository's Astro documentation. Next.js App Router, RSC, CommonJS, and universal SSR are not verified. See the generated release report for the compatibility checks actually run.

## Repository development

- Use Node.js 24.x and pnpm 9.15.9 for development; the package requires Node.js 22 or newer.
- Library implementation lives under `src/core/` and `src/react/`.
- Private projects are the [website](www/README.md), [examples](examples/README.md), component gallery at `preview/`, and [evaluations](evals/README.md). The gallery and examples are internal development dashboards.
- Core owns the shared token and attribute contract and stays framework-independent and icon-free. Component anatomy CSS stays local until multiple consumers justify a durable shared attribute.
- React exposes single-component APIs with controlled interactive state, data-driven collection items, and explicit overlay triggers. Keep compound Base UI parts private.
- Component API metadata combines compiler-proven props with editorial runtime annotations. Regenerate it explicitly with `pnpm generate:component-api`; builds check freshness without rewriting it.
- Repository-maintainer skills stay outside the package file allowlist. The root `skills/` directory contains the one consumer skill.

```sh
pnpm install
pnpm build:package
pnpm --dir examples dev
pnpm --dir preview dev
pnpm --dir www dev
pnpm validate
pnpm pack:local
pnpm test:package
```

- Authored Node/ESM scripts and configuration use `.mjs`; generated library ESM uses `.js` under `type: module`. UI and application source use TypeScript.
- Vitest tests run through `pnpm test`; `pnpm check` keeps executable validation separate.
- GitHub Actions validates pull requests to `main`, including package installation checks. The intended branch policy requires the `CI` check to pass before merging.
- Cloudflare publishes the documentation website on merges to `main`; GitHub Actions does not manage that deployment.

Apps consume compiled exports; rebuild the package after source changes. `pack:local` performs one canonical build, verifies exports, and inspects the actual archive. Versioned archives and release records are ignored under `artifacts/packages/`. No install-time build or registry publication runs.

The migration and real-project acceptance checklist is tracked in [SINGLE_PACKAGE_PLAN.md](https://github.com/sampl/density-ui/blob/main/SINGLE_PACKAGE_PLAN.md) in the repository. Release records identify the exact verified archive and its consumer checks; the plan tracks real-project acceptance. The local tarball milestone is verified in Chord Composer on Vite 7.
