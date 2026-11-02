# Using Density CSS

Import `density-ui/core.css` once at the application entry point before using Density styles. Treat Density CSS attributes and tokens as the public styling contract.

Use the documented CSS examples to select existing patterns. Preserve component semantics and keep design changes within the public contract; do not invent `data-dn-*` attributes. Use the optional Density ESLint and Stylelint plugins only when the project is authoring or validating Density styles.

For a React primitive, switch to the [React component guidance](finding-and-using-components.md) rather than recreating its behavior in CSS.

Use `density-ui/core` for exported contract arrays and types, `density-ui/variables` to inspect registered CSS variables, and `density-ui/themes` for theme IDs. Prefer existing `data-dn-*` values from that contract rather than ad hoc styling. For example, `data-dn-size="sm"` scopes size, `data-dn-color-mode="dark"` selects dark tokens, and `data-dn-theme="density-acid"` selects Acid. Both built-in themes ship in `core.css`.

Supporting text in Heading, ChatMessage, ListItem, Toast, and Field follows its main text by one neutral contrast step: primary to secondary, secondary to tertiary, and tertiary stays tertiary. Explicit emphasis establishes a context; omitted emphasis inherits it. Supporting text does not establish another contrast context. Preserve component defaults: ChatMessage bodies, Field labels, and neutral Toasts retain primary text. Disabled ListItem text shares the disabled foreground, status Toast text shares the status foreground, and Field errors retain destructive color. This behavior needs no additional props or theme tokens.

ESLint token rules are available at `density-ui/eslint/core`; CSS validation is at `density-ui/stylelint`. Install compatible tool peers only when using those integrations. TypeScript tool configurations also need the usual Node.js types required by ESLint/Stylelint.
