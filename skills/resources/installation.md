# Install Density

Use an archive already available locally when possible. To get the current alpha, sign in to GitHub with read access to the Density repo and open the [successful CI runs on `main`](https://github.com/sampl/density-ui/actions/workflows/ci.yml?query=branch%3Amain+event%3Apush+is%3Asuccess). Open the newest run with a `density-alpha` artifact, download it, and unzip it. The artifact contains the installable `.tgz` and its checksum file. Artifacts are retained for 30 days.

Verify the download from the extracted directory. Replace `VERSION` with the version in the archive filename.

```sh
shasum -a 256 -c density-ui-VERSION.tgz.sha256
```

Once the checksum check reports `OK`, copy the `.tgz` into the consumer project's `vendor/` directory and keep its original filename. With Node.js 22 or newer, run this from the consumer project root.

```sh
pnpm add ./vendor/density-ui-VERSION.tgz
```

Check that the dependency in `package.json` is a relative `file:` path. Commit the archive, manifest, and lockfile together. Third-party dependencies still download from npm. For an existing Density installation, follow [updates and rollback](updates.md).

React consumers also declare compatible React and ReactDOM dependencies. Import `density-ui/core.css`, `density-ui/themes.css`, then `density-ui/react.css` once at the application entry. Import components from `density-ui/react`; use controlled values and change callbacks. Core-only consumers load `density-ui/core.css`, followed by `density-ui/themes.css` for all built-ins or a chosen standalone theme, and optionally import `density-ui/core`.

`core.css` applies the Core reset and mechanics and excludes theme values. `themes.css` loads all built-in theme definitions. Run the project's production build and render one small screen to verify typography, layout, controls, nested scopes, and portal overlays against the app's own styles.

Load one standalone palette with `density-ui/themes/density-modern-dark.css`, or load all palettes through `themes.css`. To switch between two palettes at runtime, deliver both standalone stylesheets before content paints, then set the concrete `data-dn-theme` ID. Modern light is the default when its stylesheet is loaded and no explicit theme is present; other standalone palettes require their explicit ID.

For static HTML, put `data-dn-theme="density-modern-dark"` on the root before content. For CSR with saved or System preferences, run synchronous preference resolution before the loading shell paints and mount React using that same initial selection. For SSR with a server-readable preference, render its concrete palette ID in the initial HTML; browser-only preferences need an early browser bootstrap. Hydration must adopt that value rather than overwrite it in an effect. Applications own preference storage and live system changes. An attribute-only theme interface falls back to the authored HTML palette when scripts are unavailable; it does not automatically follow System without JavaScript.

The archive includes this skill at `node_modules/density-ui/skills/SKILL.md` for local reading. To register it separately with an agent, run `npx skills add sampl/density-ui` from the consumer project with GitHub credentials that can read the repo.

The supported initial integration is TypeScript React/Vite, plus framework-neutral core use and the repository's Astro docs. Consult the release verification record for tested React versions. Do not claim Next.js/RSC, CommonJS, or universal SSR support.
