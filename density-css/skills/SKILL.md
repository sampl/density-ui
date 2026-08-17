---
name: density-css
description: Build and update interfaces with Density CSS. Use when a project needs Density's CSS foundation, tokens, styles, or linting; when installing or updating density-css; or when finding canonical Density style examples.
---

# Density CSS

Use Density CSS as the foundation for any supported web stack. Read only the resource needed for the current task.

## Decision tree

1. Inspect the project manifest and entry styles for `density-css`.
2. If it is not available, read [installing Density CSS](resources/installing-density-css.md). Do not invent package-manager commands: Density is not published on npm.
3. If the request is to refresh the source checkout, read [updating Density CSS](resources/updating-density-css.md).
4. If the request is to build or change styles, read [using Density CSS](resources/using-density-css.md).
5. If the request needs a pattern or reference implementation, read [accessing Density examples](resources/accessing-density-examples.md).

For React components, install and use the separate `density-base-ui` skill. It builds on this CSS foundation.
