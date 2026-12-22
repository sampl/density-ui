---
name: density-ui
description: Install and update Density UI, and build or review interfaces that use its core CSS, controlled React components, tokens, and themes.
---

# Density UI

## Verify installation

For applications in the Density workspace, including examples, verify that the configured workspace dependency's compiled public exports are available, then continue to the UI workflow. If they are unavailable, notify the user.

For other projects, inspect the installed `density-ui` version and application entry point. Compare the installed version with the newest `density-alpha` artifact from the [successful CI runs on `main`](https://github.com/sampl/density-ui/actions/workflows/ci.yml?query=branch%3Amain+event%3Apush+is%3Asuccess).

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

- [Custom components](resources/advanced/custom-components.md) when existing component primitives do not meet the product need
- [Custom styles](resources/advanced/custom-styles.md): use the attribute and token contract
- [Custom theme](resources/advanced/custom-theme.md)
