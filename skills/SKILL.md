---
name: density-ui
description: Install and update Density UI, and build or review interfaces that use its core CSS, controlled React components, tokens, and themes.
---

# Density UI

Inspect the installed `density-ui` version and application entrypoint before changing an integration. Use only the resources relevant to the request:

- [Installation](resources/installation.md): install a committed local archive and import styles.
- [Core styling](resources/core-styling.md): use the attribute and token contract.
- [Find React components](resources/finding-and-using-components.md): select controlled components and version-matching metadata.
- [Create a component](resources/making-a-new-component.md): extend the existing primitives when needed.
- [First integration](resources/creating-a-tracer-bullet.md): verify a small working screen.
- [QA flow](resources/reviewing-ui.md): review changed UI for correct use of Density.
- [Migration](resources/converting-old-ui.md): replace existing UI incrementally.
- [Theming](resources/adjusting-the-theme.md): configure token scopes.
- [Updates and rollback](resources/updates.md): move between immutable package snapshots.
- [Examples](resources/accessing-density-examples.md): locate canonical source examples.

Use `density-ui/core` for contract values and `density-ui/react` for components. Import `density-ui/core.css`, `density-ui/themes.css`, then `density-ui/react.css` explicitly once for React applications. Metadata is separate at `density-ui/react/component-api`. Do not invent registry releases or initialization CLIs. Core, Theme, and React are modules of one package and share this skill.
