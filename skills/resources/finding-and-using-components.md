# Find and use components

Use this playbook when adding UI with an existing Density primitive.

1. Identify the user-facing behavior, accessibility needs, and interaction state. Choose the documented Density primitive that best matches it; use the smallest matching canonical example when uncertain.
2. Import the primitive by name, for example `import { Button } from "density-ui/react"`. Import `density-ui/core.css`, `density-ui/themes.css`, then `density-ui/react.css` once at the app entry.
3. Render the component with controlled state where it is interactive. Keep app state in the consuming application rather than relying on hidden component state.
4. Verify the result in the browser: appearance, keyboard interaction, focus behavior, and the intended state transitions.
5. Report what was added and any verification result. Route CSS token, styling, or theme questions to the core CSS contract.

Do not assume size or emphasis scopes cross portals or shadow DOM boundaries.

Read the installed version's API data through `density-ui/react/component-api`, separately from components:

```ts
import { getComponentApi } from "density-ui/react/component-api";
const inputApi = getComponentApi("Input");
```

The metadata describes local props and external passthrough boundaries. Consult Base UI documentation when the installed metadata marks props as external. Do not import private source paths from the package.
