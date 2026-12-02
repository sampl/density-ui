# Inline title and subtitle defaults

## Goal

- Prefer inline title/subtitle pairs in selected compact components, using the existing `horizontal` orientation terminology.
- Planning only. Implementation is not authorized by this document.

## Agreed scope

- Legend, List, and Timeline: default title/subtitle pairs to horizontal; retain an explicit vertical option.
- CameraPreview: provide an explicit orientation option with horizontal as the default. Its caption already looks inline through local styling; reconcile that styling with the shared title-pair behavior.
- InfoHover: provide horizontal title/subtitle layout for its rich popover content by passing an orientation option through the embedded header. Keep tooltip-only content unaffected.
- Select and Combobox: default selected-value touch targets to horizontal title/subtitle layout, with the selected item's before/after content. Popup options keep stacked title/subtitle defaults. See [Shared menu item presentation](SHARED_MENU_ITEM_PLAN.md) for shared anatomy, slots, and Combobox editing behavior.
- Heading keeps its current vertical default. Keep the shared Core default vertical too.

## Not yet selected

- DropdownMenu, ContextMenu, and Command keep stacked title/subtitle defaults. They participate in the related private menu item plan, but List's horizontal default must not change their orientation implicitly.
- Other components retain their current defaults, including general Popover, dialogs, drawers, chart headers, alerts, toasts, choice controls, cards, and empty/error states.

## Decisions to resolve before implementation

- Resolve how Select and Combobox expose an explicit vertical override for selected-value targets without unintentionally changing popup orientation. The target defaults and popup scope are settled in [Shared menu item presentation](SHARED_MENU_ITEM_PLAN.md); do not introduce a public orientation prop without agreement.
- Confirm the public orientation API for CameraPreview and InfoHover. InfoHover needs header forwarding without changing Heading or general Popover defaults.
- Decide how constrained horizontal pairs divide space. Shared list rows currently truncate both title and subtitle with ellipses without explicit title priority; there is no automatic switch to vertical at narrow widths.
- Check long Legend pairs, Timeline metadata, and trailing controls for width competition. Avoid inventing responsive stacking or new truncation rules without agreement.

## Implementation sequence

1. Recheck the relevant source and READMEs; other work may have changed the audited behavior.
2. Resolve the remaining orientation API and constrained-layout questions above before writing code. Coordinate Select/Combobox work with the shared menu item plan rather than implementing their selected-value content twice.
3. Show a few representative comparisons before any batch of ten or more similar changes: a List row, a Legend value pair, and a Timeline event. Include narrow widths, long copy, and trailing content; separately review Select/Combobox touch targets and InfoHover.
4. Add focused unit tests for horizontal defaults, explicit vertical overrides, and orientation forwarding. Implement only the agreed component changes; keep Heading and unrelated consumers unchanged.
5. Review existing examples and add explicit vertical settings where stacked presentation is intentional. Update relevant READMEs, website documentation, API annotations, and generated metadata together.
6. Run type checks, linting, spelling, formatting, unit tests, and metadata freshness checks. Visually verify narrow layouts, text scaling, clipping, and touch-target geometry; preserve keyboard behavior and accessible names/descriptions.

## Completion criteria

- Selected components use the agreed horizontal defaults and expose a vertical override.
- Select/Combobox targets show inline selected title/subtitle and before/after content; popup rows remain stacked by default, with the editing behavior specified in the shared menu item plan.
- Heading, Core, and unrelated component defaults remain unchanged.
- Documentation and metadata match the implemented defaults, with readable constrained layouts and passing required checks.
