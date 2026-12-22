# Custom components

Use this playbook when the user requests an application-specific component that existing Density primitives cannot provide.

1. Confirm that no documented primitive or composition of existing primitives is a suitable fit.
2. Define the component in the consuming application with a small, accessible prop surface. Prefer item objects for repeated content and keep controlled state and accessibility props explicit.
3. Compose public `density-ui/react` components where available and use semantic HTML with the [Core CSS attributes and tokens](custom-styles.md) for custom anatomy. If a custom interaction is needed, implement its state and accessible behavior in the application.
4. Document and test the component in the consuming project as appropriate to its existing conventions.
5. Verify the component in the application, including visual states, keyboard interaction, and focus behavior. Report the results and any remaining needs.
