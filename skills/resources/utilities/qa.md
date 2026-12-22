# QA

Review the changed UI against the installed version of Density. Use the diff to identify affected screens, components, and styles.

- Compare component choices and controlled state with the [React component guidance](../workflows/building-new-ui.md). Check whether new custom controls duplicate a Density primitive and whether their state changes follow the documented component API.
- Check new styling against the [Core CSS attributes and tokens](../advanced/custom-components.md#core-css-attributes-and-tokens) guidance, including Density attributes, tokens, and theme scope. Run the project's configured Density lint checks when available.
- When browser access is available, open the affected screens in their supported themes and color modes. Exercise relevant states and interactions, including keyboard navigation and visible focus on changed controls.
- Report actionable findings with file locations, observed behavior, and the relevant Density guidance. Note any checks you could not run.
