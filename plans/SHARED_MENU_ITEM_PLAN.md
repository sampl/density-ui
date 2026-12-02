# Shared menu item presentation

## Goal

- Introduce private shared menu item presentation for DropdownMenu, ContextMenu, Select, Combobox, and Command.
- Reuse content anatomy in selected-value targets without giving those targets popup interaction styling.
- Coordinate with [Inline title and subtitle defaults](INLINE_TITLE_SUBTITLE_PLAN.md). Planning only; this document does not authorize implementation.

## Agreed design

- Keep the component private. Existing collections retain their data-driven public APIs; do not export a standalone MenuItem.
- The five components already share private List-row anatomy, rather than public List. Separate neutral content anatomy from popup presentation instead of treating List as a menu or renaming its entire row helper.
- Place shared private presentation in React's existing shared module. Ordinary List rows retain neutral behavior and styling.
- Use Core's title/subtitle utility for text, typography, and orientation. Popup rows default to vertical; Select and Combobox selected-value targets default to horizontal. Keep these defaults independent of List's proposed horizontal default and leave Core's default vertical.
- Share before/after slots and title/subtitle anatomy between popup items and targets. Keep the popup row surface separate from content so targets retain their existing control appearance, padding, and interactive root.
- Unify popup spacing, typography, hover, keyboard highlight, selected, and disabled styling using existing menu tokens. Highlight wins over selection while highlighted; disabled rows receive no hover/highlight treatment.
- Preserve existing semantic item colors, native links, submenu arrows, and Command icon/shortcut precedence. Do not add selection indicators.
- Parent components and Base UI continue owning focus, keyboard navigation, selection, filtering, activation, and dismissal. Shared presentation must not duplicate that behavior.
- Command defaults to `lg` across its popup, search field, and results. An explicit size remains exact.

## Slots and selected-value targets

- Use the established public names `childrenStart` and `childrenEnd`, not singular aliases. Add Select's missing trailing slot and both Combobox slots; retain existing menu and Command slot contracts.
- Keep slots display-only. Preserve accessible names/descriptions and existing decoration treatment while adding subtitle and trailing content.
- Select target order: component-level leading content, selected item's start content, inline title/subtitle, selected item's end content, disclosure caret. Keep the caret independently controlled and preserve custom labels, equality handling, and existing multiple-value formatting.
- Combobox target order: selected item's start content, editable title/input with inline subtitle, selected item's end content. Keep the actual Base UI input editable; formatted content cannot go inside an input element. Reuse shared input framing where practical without nesting interactive roots or adding popup-row padding.
- Single-select Combobox shows subtitle and slots when its displayed input matches the committed selection's formatted label. A different query hides them; selecting an item or restoring the selected label reveals them. Highlighting another option must not substitute its content.
- Use the committed option and effective input text, respecting controlled values, custom label formatting, equality handling, and canceled changes. Base UI retains input restoration; closing the popup alone must not reveal decorations before the label is restored.
- No selection means no selected-item decorations. Multiple-select Combobox receives popup slots only and keeps its existing input presentation; do not introduce chips or a new multiple-value layout.

## Remaining decisions before implementation

- Coordinate the explicit target-orientation override with the inline title/subtitle plan. Keep popup orientation independently controllable; confirm the public API before adding props.
- Resolve constrained horizontal text allocation through the inline plan. Do not invent title priority, responsive stacking, or new truncation rules as part of extraction.

## Implementation sequence

1. Recheck source and relevant READMEs, including concurrent changes. Preserve existing comments and current Core sizing/padding utilities; do not restore stale row-height formulas.
2. Resolve the remaining decisions above, then add focused unit tests before implementing shared content and popup presentation.
3. Migrate the five popup consumers, add missing slots, and reuse content anatomy in Select/Combobox targets. Preserve ordinary List behavior and each parent's interaction contract.
4. Update relevant existing READMEs, examples, website documentation, API annotations, and generated metadata with the implemented behavior. Keep this coordinated with the inline plan.
5. Run library type checks, linting, spelling, formatting checks, unit tests, and component API freshness checks. Visually inspect narrow widths, long text, text scaling, both slots, and disabled/selected/highlighted states.

## Completion criteria

- All five popup consumers share presentation, with stacked defaults and deterministic disabled, selected, and highlighted states.
- Selected-value targets show inline title/subtitle and both item slots without duplicate interaction styling or padding.
- Combobox tests cover initial selection, editing, clearing, choosing another item, Escape/blur restoration, custom labels, controlled input, canceled changes, and multiple-mode preservation.
- Regression tests cover slots, orientation overrides, Select custom labels/equality and multiple values, native links, submenus, disabled activation, and Command alias precedence.
- Command defaults to `lg`; explicit sizes remain exact. Ordinary List behavior and unrelated component defaults remain unchanged.
- Documentation and metadata match the implementation, required checks pass, and keyboard behavior and accessible names/descriptions remain correct.
