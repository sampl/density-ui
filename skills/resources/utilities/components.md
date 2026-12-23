# Component selection and usage

Use this guidance when building UI with Density React components.

If no suitable component exists, follow [Custom components](../advanced/custom-components.md) if the user requests customization.

## Choose component(s)

Identify the user-facing behavior, accessibility needs, and interaction state. Choose the Density primitive from the [component documentation](https://densityui.com/docs/components/) that best matches it. Use the smallest matching canonical example when uncertain.

Read the installed version's API data through `density-ui/react/component-api`, separately from components:

```ts
import { getComponentApi } from "density-ui/react/component-api";
const inputApi = getComponentApi("Input");
```

The metadata describes local props and external passthrough boundaries. Consult Base UI documentation when the installed metadata marks props as external. Do not import private source paths from the package.

## Import component(s)

Import the primitive by name.

For example:

```ts
import { Button } from "density-ui/react";
```

## Render component(s)

Render the component with controlled state where it is interactive.

Keep app state in the consuming application and avoid leaking private Base UI anatomy into the public component interface.

## Notes

- Do not show notices that we're using sample data.
- Use the Navigation component for navigation. Do not use buttons for navigation.
- There are some inconsistencies about when we use secondary versus primary or outline versus filled styles. We should consider making those inherited or ensuring that all forms use the same styles for the various components.
- Tables
  - Use the default inline title and subtitle layout for tables.
  - Generally do not show borders on tables unless the user specifically requests them.
- Do not add badges to navigation in general.
- By default, buttons should be ghost buttons with tertiary emphasis.
- Badges should be filled by default. Only use outline for badges and buttons if the user specifically requests it.
- Use primary emphasis sparingly. Most buttons should be ghost, but buttons we want the user to focus on should be filled.
