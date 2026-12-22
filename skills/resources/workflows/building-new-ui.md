# Building new UI

Use this playbook when building new UI with Density.

## Workflow

### Plan the UI

Follow the [UX](../utilities/ux.md) guidance to agree on navigation and layout before making UI changes.

### Choose components

Identify the user-facing behavior, accessibility needs, and interaction state. Choose the documented Density primitive that best matches it; use the smallest matching canonical example when uncertain.

If no suitable primitive exists, follow [Custom components](../advanced/custom-components.md) if the user requests customization.

### Import components and styles

Import the primitive by name.

For example: `import { Button } from "density-ui/react"`.

### Render components

Render the component with controlled state where it is interactive. Keep app state in the consuming application rather than relying on hidden component state.

### Verify

Verify the result in the browser: appearance, keyboard interaction, focus behavior, and the intended state transitions. Follow the [QA](../utilities/qa.md) checklist.

### Report

Report what was added and any verification results.

## Component API reference

Read the installed version's API data through `density-ui/react/component-api`, separately from components:

```ts
import { getComponentApi } from "density-ui/react/component-api";
const inputApi = getComponentApi("Input");
```

The metadata describes local props and external passthrough boundaries. Consult Base UI documentation when the installed metadata marks props as external. Do not import private source paths from the package.
