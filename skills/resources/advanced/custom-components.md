# Custom components

Use this playbook when the user requests an application-specific component that existing Density primitives cannot provide.

When a React primitive already provides the necessary behavior, use it by following the [React component guidance](../utilities/components.md).

## Workflow

1. Confirm that no documented primitive or composition of existing primitives is a suitable fit.
2. Define the component in the consuming application with a small, accessible prop surface. Prefer item objects for repeated content and keep controlled state and accessibility props explicit.
3. Compose public `density-ui/react` components where available and use semantic HTML with the [Core CSS attributes and tokens](#core-css-attributes-and-tokens) for custom anatomy. If a custom interaction is needed, implement its state and accessible behavior in the application.
4. Document and test the component in the consuming project as appropriate to its existing conventions.
5. Verify the component in the application, including visual states, keyboard interaction, and focus behavior. Report the results and any remaining needs.

## Core CSS attributes and tokens

### Imports and contract

Import `density-ui/core.css`, followed by `density-ui/themes.css` for every built-in theme or a chosen `density-ui/themes/density-modern-dark.css`, once at the application entry point. Treat Density CSS attributes and tokens as the public styling contract.

Use the documented CSS examples to select existing patterns. Preserve component semantics and keep design changes within the public contract; do not invent `data-dn-*` attributes. Use the optional Density ESLint and Stylelint plugins only when the project is authoring or validating Density styles.

Use `density-ui/core` for exported contract arrays and types, `density-ui/theme` for theme IDs, palette metadata, and their validation relationships. Prefer existing `data-dn-*` values from that contract rather than ad hoc styling. For example, `data-dn-size="sm"` scopes size and `data-dn-theme="density-acid-dark"` selects Acid dark. Each theme ID selects one complete palette; applications map their own System, Light, or Dark preferences to concrete IDs. `core.css` contains mechanics and primitives; theme values load separately.

### Surfaces and borders

Depth selects a themed surface, including its optional gradient and shadow layers. Use 0 for the base, negative values for inset surfaces, and positive values for raised surfaces, within the range −2 to 2. Pass numeric React props such as `depth={-1}`, or use a DOM attribute such as `data-dn-depth="-1"`. Depth is absolute within the theme and does not change layout dimensions. Each nested surface selects its own level; omission leaves a wrapper transparent. Studio light/dark and Sculpted dark demonstrate dimensional depth, while existing flat palettes keep their appearance.

Use `data-dn-shadow` to select an explicit outer elevation while keeping the theme's edge shadows. `data-dn-shadow="none"` clears all shadows. Themes author composable shadow layers with a transparent zero shadow as their neutral value; see [Custom theme](custom-theme.md) before customizing these values.

Use `data-dn-border="border"` for a layout-neutral outline or `data-dn-border="none"` to clear it. Use logical edges such as `data-dn-border="block-end inline-start"` for one-pixel borders that participate in layout.

### Layout and padding

Set `data-dn-flex="fill"` on a flex item to grow and shrink from a zero basis, or `data-dn-flex="grow"` to start from its automatic flex basis. A direct Density flex parent removes the main-axis minimum for either value. Use `data-dn-flex="fixed"` to keep the automatic flex basis without growing or shrinking.

Use `data-dn-padding="none"`, `"sm"`, `"md"`, or `"lg"` to select 0, 0.75, 1, or 1.5 times each component’s size- and theme-derived inset. Padding controls the component’s own inset; nested React components keep their own local values. React components expose the same values through `padding`: View defaults to `"none"`, while components that normally own padding default to `"md"`. Use explicit `padding="md"` for a normally padded View surface. Size continues to inherit through DOM ancestry.

### Typography

Use `data-dn-title-pair` on a wrapper with direct `data-dn-title-pair-title` and optional `data-dn-title-pair-subtitle` children. Pairs stack vertically with compact line heights and a one-pixel gap by default. Add `data-dn-orientation="horizontal"` for baseline alignment with a size-aware gap. The title uses the current font size; the subtitle defaults to a smaller, lower-contrast font. Keep semantic elements, text weight, wrapping or truncation, and interactive behavior with the consuming component. React components expose this arrangement as `textOrientation`, separately from collection orientation and field layout.

Supporting text in Heading, ChatMessage, List, Toast, and Field follows its main text by one neutral contrast step: primary to secondary, secondary to tertiary, and tertiary stays tertiary. Explicit emphasis establishes a context; omitted emphasis inherits it. Supporting text does not establish another contrast context. Preserve component defaults: ChatMessage bodies, Field labels, and neutral Toasts retain primary text. Disabled List row text shares the disabled foreground, status Toast text shares the status foreground, and Field errors retain destructive color. This behavior needs no additional props or theme tokens.

### Linting

ESLint token rules are available at `density-ui/eslint/core`; CSS validation is at `density-ui/stylelint`. Install compatible tool peers only when using those integrations. TypeScript tool configurations also need the usual Node.js types required by ESLint/Stylelint.
