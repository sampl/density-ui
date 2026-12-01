# Hover content exploration

Handoff from November 6, 2026. The user requested a rollback of this exploration. All prototype code, tests, APIs, examples, and documentation were reverted. This note records goals and possible directions for a later review; it does not authorize implementation or describe a finished design.

## User goals and constraints

- Support contextual content throughout Density with a consistent approach, including content on arbitrary pages outside dedicated components.
- Cover these examples:
  - Tree layers reveal overflow, lock, and visibility controls on hover.
  - Chat messages reveal their time and actions together.
  - Table cells reveal content when their row is hovered, independently of optional row highlighting.
  - Accordion headers reveal leading or trailing content and independent actions.
  - Timeline events reveal contextual content.
  - Resting and hover content can replace each other, including icons and potentially tree disclosure visuals.
- Keep hover regions independent of whether a region is clickable. A message or custom container may reveal content without behaving or looking like a button.
- Use visibility props for caller-owned content. The user explicitly rejected a dedicated `HoverSwap` API and a built-in Tree chevron replacement API. The original icon/chevron use case remains useful context, not approval for either API.
- Prefer collapsing hidden content by default, with reserving its layout space as an opt-in. The prototype called this `hoverLayout="collapse" | "reserve"`; that prop is not part of the restored implementation.
- For ChatMessage, hide and reveal the whole footer together. The user wanted this built into the component rather than an additional visibility prop.
- Accordion actions should be independent controls. The prototype's separate item `actions` slot was provisionally accepted to avoid placing buttons inside the disclosure button; that slot was reverted.
- Current-browser scoped CSS was acceptable during the exploration. This does not settle the exact CSS implementation.
- Review a small documentation/example pilot before repeating similar changes across the component docs. The remaining documentation batch and design editor changes were never completed.
- Keep the website explanation high-level in Key concepts, immediately above Visual debug mode. Put native HTML instructions on the Advanced page. Keep a full technical reference in Markdown in the repository. The user rejected a separate Hover content website page.
- Follow repository AGENTS instructions, including reading relevant READMEs, asking about unclear implementation or business behavior, preserving concurrent work, and avoiding environment variables and migration changes.

## User feedback and provisional decisions

- An early direction distinguished touch actions from swaps through a paired API. The later instruction, “Visibility props only,” superseded that API direction. Do not treat the earlier paired API as approved.
- The most recent provisional state behavior before rollback was:
  - Resting region: `hover` content hidden; `not-hover` content visible.
  - Pointer hover: `hover` content visible; `not-hover` content hidden.
  - Keyboard focus or an open popup: both variants visible.
  - Device without hover: both variants visible.
- During the pilot, the user wanted the resting TypeScript content and hover Select action to occupy the same place, except when tabbing exposes both.
- The user then asked whether a given hover/not-hover pair should be wrapped in a View that can show one variant or both when it contains focus, and whether the approach needed rethinking. This was a question, not approval of a new paired API.
- The user requested a text button and an icon-only button in **both** states so the example would exercise interactive content on either side of the swap.
- Exact focus scope remains unresolved: should focus anywhere in the row reveal both variants, or only focus within the particular pair? Likewise, active-content width versus reserving the pair's maximum width remains unresolved.
- The final instruction was to revert the work and preserve these notes for another agent. Earlier accepted directions remain provisional inputs to that later review.

## Restored implementation facts

- [Core contract](../src/core/index.ts) already exports reveal host/target attribute names and the `always`, `hover`, and `not-hover` visibility values.
- [Reveal CSS](../src/core/styles/reveal.css) is CSS-only. On hover-capable devices it hides targets with `display: none`; focus within the host counts as active and hides `not-hover` content. This differs from the provisional proposal to show both variants on focus.
- On devices without hover, the hiding rules do not apply, so both variants remain visible. Targets without a host also remain visible.
- The shared [row renderer](../src/react/components/List/ListRow.tsx) automatically establishes a reveal host. Text, Button, Badge, View, and Close expose the existing `hoverVisibility` target prop. Standalone [List](../src/react/components/List/List.tsx) also keeps hover-only controls tabbable.
- [View](../src/react/components/View/View.tsx) forwards native attributes, so arbitrary containers can already use `data-dn-reveal`. There is no restored `reveal` prop, `hoverLayout` prop, or public active-state override.
- Tree rows, Table rows, Accordion headers, ChatMessage, and Timeline items do not automatically establish reveal hosts. [Table hover styling](../src/react/components/Table/Table.css) only changes the row background.
- The current descendant selectors do not enforce the nearest host. An outer host can affect targets inside a nested host.
- `display: none` removes hidden actions from layout, keyboard navigation, and the accessibility tree. Focus-within alone therefore does not make a region that cannot itself receive focus and contains only hidden actions keyboard-accessible. A focusable host can already receive focus and reveal its descendants.
- [Accordion](../src/react/components/Accordion/Accordion.tsx) puts its start/end slots inside the disclosure trigger. [Tree](../src/react/components/Tree/Tree.tsx) separates its visual row from the React Aria TreeItem that receives focus. These anatomy differences matter when adding regions or actions.
- [ChatMessage](../src/react/components/ChatMessage/ChatMessage.tsx) already has time and actions in a shared footer outside the bubble. [DropdownMenu](../src/react/components/DropdownMenu/DropdownMenu.tsx) renders its popup through a portal, so pointer/focus in the popup is outside the original row's DOM region.
- The [design editor](../examples/src/apps/design-editor/DesignEditorExample.tsx) has illustrative lock buttons on sample layers, fixed selection/expansion inputs, and no layer-editing behavior. Adding real lock/visibility mutations or menu commands would require business decisions; do not infer them from icons.
- Existing website references are the [Text hover example](../www/src/components/examples/components/text/TextHoverVisibilityExample.tsx), [List swap example](../www/src/components/examples/components/list/ListHoverVisibilityExample.tsx), and [Advanced reveal section](../www/src/content/docs/advanced/index.mdx).

## Agent suggestions and prototype lessons

These are agent proposals and observations, separate from the user's requirements. None of the reverted APIs below are currently supported.

- Extend the existing region/target model before introducing component-specific visibility props. Add automatic regions at logical boundaries: individual tree/table rows, accordion headers, messages, and timeline events. Keep background highlighting independent.
- A small generic View host prop could make custom regions easier to discover while preserving the native attribute contract. Scope targets to their nearest region, including when an element is both a target of its parent and a host for its own descendants.
- Caller-owned Views with inverse visibility props can group alternative content without introducing `HoverSwap`. The pilot's unwanted gap came from opting the hover action into reserved space; changing the groups to default collapse improved the same-slot demonstration. This did not settle focus scope or pair sizing.
- Preserve a keyboard path into hidden actions. The prototype explored visual clipping/opacity for interactive targets while hiding passive content from assistive technology. Custom widgets, disabled controls, and caller-supplied focus behavior still need careful validation.
- Opacity and `pointer-events: none` alone were insufficient: descendants can restore pointer events. Clipping the hidden subtree prevented those hit targets in prototype checks. Treat this as an implementation finding to reassess, not a mandated solution.
- Scoped CSS needs to handle the target-plus-host case. A naive boundary at the nested host can exclude that host from responding to its parent; the prototype scoped the boundary below the nested host instead.
- Keep content available while its popup is open, including portalled menus. Prefer actual overlay-open state over `aria-expanded`, which would also keep expanded trees and accordions revealed. A custom explicit active override was explored but reverted.
- Avoid using inherited custom properties as the sole way to restore display: targets can originally be flex, grid, inline, or table content. Any generic hiding mechanism should preserve their original geometry.
- Keep exceptional anatomy changes small: an independent Accordion actions area and a ChatMessage footer treatment were more appropriate than proliferating visibility props on every slot.
- A possible full-reference destination is the existing [core styling Markdown resource](../skills/resources/core-styling.md), with concise conceptual material in Key concepts and native examples in Advanced. This documentation refinement was investigated but not implemented.

## Later reviewer checklist

- Re-read the current baseline and these user requirements before proposing code. Confirm unresolved pair focus and width behavior with the user using a small concrete example.
- Demonstrate text and icon-only buttons in both states; test a row with multiple independent pairs, a nested tree inside an accordion, and focus entering either variant.
- Check rest, pointer hover, keyboard focus, no-hover devices, selected/disabled rows, popup opening and dismissal, focus return, and nested-region isolation. Check both collapsing and reserved geometry.
- Verify hidden descendants cannot receive pointer hits while keyboard and assistive-technology access follow the agreed behavior. Test custom controls rather than assuming native button detection covers them.
- Verify Tree focus mapping, independent Accordion actions, and whole-footer ChatMessage behavior at their public boundaries.
- Verify React Aria's tree keyboard model, including any interaction mode needed to enter embedded controls. Keeping a button focusable does not guarantee every tree action appears sequentially in the page's Tab order.
- Keep essential actions available on touch. Do not describe two independently visible targets as an exclusive swap in every input mode unless that behavior is explicitly agreed.
- Review the pilot before expanding documentation or changing the design editor. Do not reintroduce the rejected APIs or invent editing behavior.
- Build the compiled package before previewing website changes; apps consume public package exports. In this exploration a stale Vite dependency optimizer caused hydration failures. A production build/preview avoided that dev-server issue; it was not a source API defect.
- Run the relevant type, lint, spelling, formatting, and unit checks, plus focused browser interaction checks. Ensure generated package/preview assets also reflect the intended baseline or proposed changes.
