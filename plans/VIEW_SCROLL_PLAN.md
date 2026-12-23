# View scrolling plan

## Goal

- Make `View` the public API for scrolling throughout Density UI.
- Migrate standalone `ScrollArea` consumers, including internal components, to `View`.
- Keep the custom scrolling implementation private to `View`.

## View API

- Retain `scroll`, `scrollbarVisibility`, `scrollAnchor`, and `showReturnToBottom`.
- Add `showFades` and `fadeDepth`, with fades disabled by default.
- Use explicit scroll axes when migrating existing consumers. `scroll={true}` follows the View orientation.
- Preserve existing viewport and content structure, layout behavior, refs, and native overflow behavior.

## Implementation

1. Add View-level tests for the new fade props, then extend View to support them.
2. Migrate Table, DataTable, and Tabs to View.
   - Table: preserve max-height sizing and sticky headers.
   - DataTable: reuse the existing body wrapper as View where possible, preserving body measurement and the fixed footer.
   - Tabs: preserve horizontal and vertical sizing, keyboard focus scrolling, hidden scrollbars, and edge fades.
3. Review these representative migrations before converting the remaining consumers.
4. Migrate examples, gallery, and website, preserving viewport and content hooks used for layout and measurement.
5. Remove ScrollArea and its types from the public API. Keep any types needed by public View or Table props available under their respective APIs.
6. Update relevant READMEs and regenerate API metadata.

## Performance and layout

- Reuse the existing private scroll implementation. A straightforward migration can add one wrapper element and one View render per scroll region, with no additional scroll listeners or resize observers.
- Reuse existing wrappers where possible to avoid extra DOM elements.
- Keep the View root and scroll root separate initially so each can handle its existing sizing, padding, and clipping responsibilities. Combining them can be evaluated separately if the additional wrapper proves problematic.

## Verification

- Test opt-in fades, fade depth, hidden scrollbars, and bottom anchoring as content grows.
- Verify Table sizing and sticky headers, DataTable body sizing and fixed footer, and Tabs sizing and focus scrolling in both orientations.
- Verify bounded flex and grid layouts and representative migrated examples in a browser.
- Run type checks, linting, spell checks, formatting, and unit tests.
