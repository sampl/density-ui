---
name: density-ui
description: Install and update Density UI, and build or review interfaces that use its core CSS, controlled React components, tokens, and themes.
---

# Density UI

## Verify installation

First, verify that Density is installed:

- Verify the setup against the [installation documentation](https://densityui.com/docs/introduction/installation/):
  - Check that `package.json` declares a relative `file:` dependency on a `density-ui` archive in `vendor/`, and that the archive and installed package are present.
  - Check that the application entry point imports `density-ui/core.css` once, followed by `density-ui/themes.css` or the standalone stylesheets for the selected themes. React applications also import `density-ui/react.css` afterward.
  - Verify that the application's `data-dn-theme` matches a loaded theme. Modern light is the default when its stylesheet is loaded and no theme is set.
  - Compare the installed package version with the newest `density-alpha` artifact from the [successful CI runs on `main`](https://github.com/sampl/density-ui/actions/workflows/ci.yml?query=branch%3Amain+event%3Apush+is%3Asuccess).
- For any project with Density installed, check that applicable [Density lint rules](https://densityui.com/docs/tools/code-checks/) are enabled and run by the project's code checks, such as scripts in `package.json`. If none are being run, warn the user and continue.
- Check whether the application has integrated [visual debug mode](https://densityui.com/docs/tools/debugger/). If it is missing, warn the user and continue.

Then determine the next step:

- If Density is not installed, notify the user and ask for approval to install it. If approved, open [Installing Density](resources/workflows/installing-density.md).
- If Density is out of date, notify the user and ask for approval to update it. If approved, open [Updating Density](resources/workflows/updating-density.md).
- If the latest version cannot be verified, notify the user.

Once Density is installed and up to date, or the user declines an update, continue to the next section.

## Select a UI workflow

Determine which workflow matches the user's request and open the relevant file.

- [Building new UI](resources/workflows/building-new-ui.md): select controlled components and version-matching metadata.
- [Converting old UI](resources/workflows/converting-old-ui.md): replace existing UI incrementally.
- [Design review](resources/workflows/design-review.md): check changed UI for correct use of Density. Good for CI/CD checks.

Use `density-ui/core` for contract values and `density-ui/react` for components. Import `density-ui/core.css`, `density-ui/themes.css`, then `density-ui/react.css` explicitly once for React applications. Metadata is separate at `density-ui/react/component-api`.

## Optional advanced customization

Use these optional workflows only if the user specifically requests customization.

- [Custom components](resources/advanced/custom-components.md) when existing component primitives do not meet the product need, using the attribute and token contract
- [Custom theme](resources/advanced/custom-theme.md)
