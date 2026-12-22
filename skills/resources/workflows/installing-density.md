# Installing Density

These are the instructions for installing a Density archive in a consuming project for the first time.

For an existing Density installation, follow [Updating Density](updating-density.md).

## Get the archive

Use an archive already available locally when possible. To get the current alpha, sign in to GitHub with read access to the Density repo and open the [successful CI runs on `main`](https://github.com/sampl/density-ui/actions/workflows/ci.yml?query=branch%3Amain+event%3Apush+is%3Asuccess). Open the newest run with a `density-alpha` artifact, download it, and unzip it. The artifact contains the installable `.tgz` and its checksum file. Artifacts are retained for 30 days.

## Verify the download

Verify the download from the extracted directory. Replace `VERSION` with the version in the archive filename.

```sh
shasum -a 256 -c density-ui-VERSION.tgz.sha256
```

## Install the archive

Once the checksum check reports `OK`, copy the `.tgz` into the consumer project's `vendor/` directory and keep its original filename. With Node.js 22 or newer, run this from the consumer project root.

```sh
pnpm add ./vendor/density-ui-VERSION.tgz
```

Check that the dependency in `package.json` is a relative `file:` path. Commit the archive, manifest, and lockfile together.

## Configure code checks

Check which applicable [Density lint rules](https://densityui.com/docs/tools/code-checks/) the project already runs. Ask the user whether to add any missing checks.

If approved, follow the linting documentation to install compatible ESLint and Stylelint development dependencies as needed, enable the applicable Density rules, and add or extend the project's code check scripts in `package.json`. Include the checks in existing code check workflows where applicable and preserve the project's existing lint configuration.

Run the configured Density checks and report any warnings or errors. If the project runs no Density checks, warn the user and continue.

## Choose a theme

Ask the user to choose one of these options:

- Use the default Density Modern Dark (`density-modern-dark`)
- Choose a theme from the [Density theme gallery](https://densityui.com/themes/)
- Create their own theme (advanced)

If they choose to create their own theme, follow [Custom theme](../advanced/custom-theme.md).

Configure the selected theme and replace the example theme IDs and stylesheet names below with those of the selected theme.

## Import and verify styles

React consumers also declare compatible React and ReactDOM dependencies. Import `density-ui/core.css`, `density-ui/themes.css`, then `density-ui/react.css` once at the application entry. Import components from `density-ui/react`; use controlled values and change callbacks. Core-only consumers load `density-ui/core.css`, followed by `density-ui/themes.css` for all built-ins or a chosen standalone theme, and optionally import `density-ui/core`.

`core.css` applies the Core reset and mechanics and excludes theme values. `themes.css` loads all built-in theme definitions. Run the project's production build and render one small screen to verify typography, layout, controls, nested scopes, and portal overlays against the app's own styles.

## Set up theme and dark mode

Load one standalone palette with `density-ui/themes/density-modern-dark.css`, or load all palettes through `themes.css`. To switch between two palettes at runtime, deliver both standalone stylesheets before content paints, then set the concrete `data-dn-theme` ID. Modern dark is the default when its stylesheet is loaded and no explicit theme is present; other standalone palettes, including Modern light, require their explicit ID.

For static HTML, put `data-dn-theme="density-modern-dark"` on the root before content. For CSR with saved or System preferences, run synchronous preference resolution before the loading shell paints and mount React using that same initial selection. For SSR with a server-readable preference, render its concrete palette ID in the initial HTML; browser-only preferences need an early browser bootstrap. Hydration must adopt that value rather than overwrite it in an effect. Applications own preference storage and live system changes. An attribute-only theme interface falls back to the authored HTML palette when scripts are unavailable; it does not automatically follow System without JavaScript.

## Check visual debug mode

Check whether the application has integrated Density's [visual debug mode](https://densityui.com/docs/tools/debugger/) through the `data-dn-debug-mode` attribute on `<body>` or the React debug helpers. If it is missing, warn the user and continue. Refer to the linked documentation for setup instructions.

## Add skills

The archive includes this skill at `node_modules/density-ui/skills/SKILL.md` for local reading. To register it separately with an agent, run `npx skills add sampl/density-ui` from the consumer project with GitHub credentials that can read the repo.

## Run a tracer bullet

Use a tracer bullet to prove the Density integration before a broader conversion.

- **Choose the first component** - Choose the first component to convert with the user. Suggest a button when there is no stronger candidate.
- **Render the component** - Import the Density primitive and render it in the application. For example: `import { Button } from "density-ui/react"`.
- **Verify the component** - Verify the component in the browser, including the interaction it represents.
- **Report the result** - Report a clear success or failure result and identify the next issue if verification fails.

## Ask the user to make a git commit

Ask the user to make a commit. This lets the existing CI/CD build, if any, validate the integration and confirms the app can be deployed to production.
Do not create the commit or deploy without the user's explicit authorization.

## Report progress

Report on what's been installed

## Share next steps

Tell the user they can now have Density do things like:

- Convert an existing page or component to Density
- Create new Density-themed components
- Create a custom theme
- Run inference-based UI design QA as scheduled tasks or CI/CD checks
