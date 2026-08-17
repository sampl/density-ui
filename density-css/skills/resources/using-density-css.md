# Using Density CSS

Import `density-css` once at the application entry point before using Density styles. Treat Density CSS attributes and tokens as the public styling contract.

Use the documented CSS examples to select existing patterns. Preserve component semantics and keep design changes within the public contract; do not invent `data-dn-*` attributes. Use the optional Density ESLint and Stylelint plugins only when the project is authoring or validating Density styles.

For a React primitive, switch to the `density-base-ui` skill rather than recreating its behavior in CSS.
