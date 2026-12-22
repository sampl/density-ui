# Design review workflow

Use this playbook to review changes for correct use of Density.

## Workflow

### Identify changed pages

Use the diff to identify changed pages, including pages affected by shared components or styles.

### Run code checks

Run the project's configured type checks, production build, and [Density lint rules](https://densityui.com/docs/tools/code-checks/). Check for the following rules where applicable.

- `density/no-rogue-inline-style-tokens` checks inline styles for token usage.
- `density/no-rogue-tokens` checks stylesheets for token usage.
- `density-react/no-uncontrolled-component-props` checks controlled React components.

### Validate themes

If complete custom themes changed, validate them with `density-theme-check theme.css`, using the relevant CSS file for each theme.

### Review each changed page

Follow the [QA](../utilities/qa.md) checklist for each changed page.

### Report findings

Report findings with file locations, check results, missing Density lint rules, and any checks that could not be run.
