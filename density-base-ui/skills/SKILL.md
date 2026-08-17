---
name: density-base-ui
description: Build and update React interfaces with Density Base UI. Use when a React 18.2+ or React 19 project needs Density components, when installing or updating density-base-ui, or when finding canonical Density component examples.
---

# Density Base UI

Use Density Base UI for React components. It depends on the Density CSS foundation; use the separate `density-css` skill for CSS contract, tokens, and styling questions.

## Decision tree

1. Inspect the project manifest for `density-base-ui`, `density-css`, `react`, and `react-dom`.
2. If Base UI or its CSS foundation is unavailable, read [installing Density Base UI](resources/installing-density-base-ui.md). Support React 18.2+ and React 19 only.
3. If the request is to refresh the source checkout, read [updating Density Base UI](resources/updating-density-base-ui.md).
4. If the request is to add or change a UI primitive, read [adding a Density component](resources/adding-a-density-component.md).
5. If the request needs a pattern or reference implementation, read [accessing Density examples](resources/accessing-density-examples.md).
