# Convert old UI

Use this playbook when replacing existing interface code with Density UI.

## UX plan

Confirm with the user whether they want to rethink the layout of the page, or keep the page layout consistent but convert to Density UI components.

If they want to reconsider the layout, follow the [UX](../utilities/ux.md) guidance before making UI changes.

## Replace components

Understand the current UI: understand the current component's visible behavior, accessibility requirements, state, and integrations before changing it.

Follow the [component selection and usage](../utilities/components.md) guidance. Preserve the existing user-facing intent rather than forcing a different interaction model.

Replace the old UI incrementally.

## Verify

Verify the converted UI in the browser: visual states, keyboard and focus behavior, and existing app interactions. Follow the [QA](../utilities/qa.md) checklist.

## Report

Report what changed, what was verified, and any behavior that still needs a user decision.
