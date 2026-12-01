# Make new component

Use this playbook when an existing Density primitive does not meet the product need.

1. Confirm that no documented primitive is a suitable fit before creating a new component.
2. Define one high-level public component with a small, accessible prop surface. Prefer item objects for repeated content and keep controlled state and accessibility props explicit.
3. Build the React anatomy and interactions in Base UI. Use the the core CSS contract API for reusable public attributes and CSS-variable tokens; do not expose private Base UI implementation details as public props.
4. Add concise component documentation, a component-index entry, and a representative entry in the internal `previews/components/` gallery before marking the component built.
5. Verify the component in the gallery, including interactive, keyboard, and focus behavior. Use `www` for the public documentation experience, not as the primary internal preview. Report the result and any remaining CSS-contract work.
