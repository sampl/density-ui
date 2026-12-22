---
name: density-ui
description: Install and update Density UI, and build or review interfaces that use its core CSS, controlled React components, tokens, and themes.
---

# Density UI

## Verify installation

Inspect the installed `density-ui` version and application entry point. Compare the installed version with the newest `density-alpha` artifact from the [successful CI runs on `main`](https://github.com/sampl/density-ui/actions/workflows/ci.yml?query=branch%3Amain+event%3Apush+is%3Asuccess).

- If Density is not installed, notify the user and ask for approval to install it. If approved, open [Installing Density](resources/installing-density.md).
- If Density is out of date, notify the user and ask for approval to update it. If approved, open [Updating Density](resources/updating-density.md).
- If the latest version cannot be verified, notify the user.

Once Density is installed and up to date, or the user declines an update, continue to the next section.

## Select a UI workflow

Determine which workflow matches the user's request and open the relevant file.

- [Building new UI](resources/building-new-ui.md): select controlled components and version-matching metadata.
- [Reviewing UI](resources/reviewing-ui.md): review changed UI for correct use of Density.
- [Converting old UI](resources/converting-old-ui.md): replace existing UI incrementally.

Use `density-ui/core` for contract values and `density-ui/react` for components. Import `density-ui/core.css`, `density-ui/themes.css`, then `density-ui/react.css` explicitly once for React applications. Metadata is separate at `density-ui/react/component-api`. Do not invent registry releases or initialization CLIs. Core, Theme, and React are modules of one package and share this skill.

## Optional customization

Use these optional workflows only if the user requests customization.

- Before building or converting UI, follow the [UX plan](resources/ux-plan.md).
- Use [Examples](resources/accessing-density-examples.md) to locate canonical source examples.
- [Making a new component](resources/making-a-new-component.md) when existing component primitives do not meet the product need. Also [Custom styling](resources/core-styling.md): use the attribute and token contract.
- [Custom theme](resources/adjusting-the-theme.md)
