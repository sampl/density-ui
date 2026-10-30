# Install Density

Copy a maintainer-provided, verified archive to `vendor/density-ui-0.1.2.tgz` (use its actual version), run `pnpm add ./vendor/density-ui-0.1.2.tgz`, and commit the archive, manifest, and lockfile together. Check that the recorded dependency is a relative `file:` path. Third-party dependencies still download from npm.

React consumers also declare compatible React and ReactDOM dependencies. Import `density-ui/core.css`, then `density-ui/react.css` once at the application entry. Import components from `density-ui/react`; use controlled values and change callbacks. Core-only consumers need just `core.css` and optionally `density-ui/core`.

The CSS applies a global reset and includes both built-in themes. Verify typography, layout, controls, nested scopes, and portal overlays against the app's own styles. Start with one small screen. The installed skill is readable at `node_modules/density-ui/skills/SKILL.md`; registration with an editor is a separate action.

The supported initial integration is TypeScript React/Vite, plus framework-neutral core use and the repository's Astro docs. Consult the release verification record for tested React versions. Do not claim Next.js/RSC, CommonJS, or universal SSR support.
