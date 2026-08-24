# Accessing Density previews

For source-checkout work, run `pnpm preview` in `density-base-ui`. Its Vite source is isolated in `density-base-ui/preview/`. It is the internal component gallery and the preferred way for agents to preview a component change: it follows the built component index and shows each component's representative finite prop and state variations.

When source context is needed, use:

- `density-www/src/content/docs/components` for component guidance.
- `density-www/src/components/examples/components/<component>` for focused runnable examples.
- `density-examples` for complete application implementations, including AI chat, CMS, DAW, database admin, IDE, metrics, trading, and video editor examples.

The `density-base-ui` preview and `density-examples` are internal development dashboards. `density-www` is the user-facing website and documentation surface; use it to understand the public documentation, not as the primary preview workflow for a Base UI change.

Use the smallest matching example and preserve its named imports, public props, and CSS foundation.
