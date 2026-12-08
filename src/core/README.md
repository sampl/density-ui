# Density Core

- [Density UI](../../README.md).

- Native links inside a Density theme or depth scope inherit the surrounding text color and keep their browser underline and focus indicator.
- Custom link styles can override the inherited color.
- Core owns shared attributes, scoped aliases, layout, and interaction styling; Theme supplies appearance values and React supplies component anatomy.
- Depth selects an absolute surface from −3 to 3. Each theme resolves omitted fills one step at a time toward its depth-zero base.
- Inline-style linting accepts color tokens, including named hues, and checks literal colors in color, border, shadow, and other color-bearing properties and token fallbacks.
- Padding is local through `data-dn-padding`: none, sm, md, and lg multiply component-owned insets by 0, 0.75, 1, and 1.5. Native layouts default to no padding; explicit values affect their own anatomy without changing descendant components.
- Shared internal padding lengths cover every step from one through eight sixteenths of the current control height, scaled by the theme padding factor; local padding values apply separately. Standard height-based insets and selected component gaps share these lengths across layouts and component anatomy. Gap-based insets, special message proportions, and fixed control targets retain their own geometry.
- Combining clickable and typable attributes is currently unsupported: both primitives exclude that combination.
- Shared clickable controls and fields reserve a one-pixel border. Keyboard focus replaces that edge with an inset outline, keeping the same footprint and clearing the resting border color beneath it. Selectable cards keep their separate focus outline.
- Surface outlines, edges, and dividers share the regular theme border color. Outlined fields keep their own border variables, referencing the strong border color.
- Focus outlines and resting borders switch immediately to avoid a fading gap when keyboard focus moves. Background, text, and reveal transitions remain independent.
- Density Modern dark mode uses its tertiary neutral for a subtler focus color; applications can override the theme focus color token.
- Text-entry controls use primary emphasis when no emphasis scope is present; ancestor emphasis still applies unless the control overrides it.
- Text-entry placeholders use the theme placeholder color at full opacity, independently of the entered text emphasis.
- Emphasis scopes set primary, secondary, or tertiary prominence.
- Clickable and text-entry controls choose their appearance locally.
- Both default to filled, with secondary emphasis for clickables and primary emphasis for text entry when no scope supplies a tier.
- Filled text-entry backgrounds have independent primary and secondary theme colors for resting, focused, and disabled states. Tertiary uses the secondary filled recipe.
- Field fills are independent of button fills, depth surfaces, and general surface hover colors. Secondary buttons have their own colors for every interaction state.
- Themes choose the field treatment; Density Modern dark uses a lighter gray field on its darker base, while light primary fields keep a light surface and border.
- Filled clickable controls keep a transparent one-pixel border in every state and theme; keyboard focus retains a visible outline.
- Core owns the shared attribute contract and internal aliases and stays framework-independent and icon-free.
- Theme owns the configurable appearance contract.
- Component anatomy CSS stays local until multiple consumers justify a durable shared attribute.
- Core title pairs share compact title and subtitle line heights with a one-pixel vertical gap. `data-dn-title-pair` identifies the wrapper, direct `data-dn-title-pair-title` and `data-dn-title-pair-subtitle` children identify the text, and `data-dn-orientation="horizontal"` switches to baseline alignment with a size-aware gap.
- The utility works on semantic elements without React; components retain wrapping, truncation, weight, interaction, and row geometry.
- Core reveal targets fade in and out on hover.
- Hidden targets that collapse release their space when the fade finishes.
- Keyboard focus reveals content immediately, and reduced motion uses instant changes.

- Debug mode adds CSS-only hover labels listing each element's own known Density attributes inline as suffix=value, without the data-dn- prefix or quotes; empty markers show suffix=.
- Labels use hot pink, 8px browser monospace text over the local theme’s depth-zero background at 80% opacity, without a border or padding.
- Labels prefer the space above each element with a small gap, try below when needed, and flip horizontally near viewport edges. If no placement fits, the browser retains the preferred position.
- Only the deepest hovered eligible element shows a label; excluded native fields and media leave the nearest eligible wrapper label visible.
- Labels use CSS anchor positioning and require browser support for anchor names, scopes, and anchored fixed positioning. Existing debug highlights remain available without it.
- Native form fields, replaced media, void elements, SVG, and MathML cannot host these labels; inspect a surrounding eligible element instead.
- Inspection preserves layout, pointer interactions, and built-in component decoration. Transformed ancestors and stacking contexts can still constrain labels; custom consumer pseudo-elements may conflict.
- CSS cannot enumerate arbitrary attribute names. The explicit supported list covers library attributes and is checked against production source when new attributes are introduced.

## TODO

### Later

Core:

- Let Close and InfoHover use the shared small-padding option when it matches their fixed low target.
- Explore a brand treatment for buttons and consider whether a brand or accent color option should work across appearances.
- Consider selecting clickable colors directly from theme tokens for each appearance, emphasis, and state instead of using color mixes to switch recipes.
- Keep the tertiary fallback to secondary for filled and outline, and consider a dedicated secondary outline border token.
- Revisit shared hover content using the user goals, constraints, and separate agent suggestions in [Hover content exploration](../../plans/HOVER_CONTENT_NOTES.md).
