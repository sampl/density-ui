# Density borders, rings, and video editor plan

Future implementation plan after the implementation was reset. This document preserves the agreed behavior and the historical recovery inventory; it does not describe changes currently applied to the code.

## Current status

- Before this plan edit, the checkout was clean at `614224835a4a35c501a87d509e962d50e273c7ac`. The saved plans are present, but the border/ring and video-editor implementation below is absent.
- Source still uses the full-border outline, Avatar's color-associated decoration, the media card's custom selected border, caption icons, and the sm timeline ruler. Implement the approved work below in a later task; this review changes only this plan.
- Preserve concurrent work and `plans/VIEW_SCROLL_PLAN.md`. Do not commit, stage, stash, reset, or discard anything as part of implementing this plan.
- Historical library, Core-preview, Avatar/ring, and video-editor test results describe the discarded implementation, not current verification. Run the relevant checks again after implementation. Re-establish any reported unrelated failures, including component-preview `Tabs.listWrapper`, against the then-current baseline before treating them as pre-existing.

## Historical snapshot before reset

- Repository `density-ui`, branch `main`, base commit `4cb256f55763067519738310adf74238ae4c238c`.
- Initially 55 staged files (2,104 insertions, 336 deletions), including five newly added files.
- Six unstaged files (167 insertions, 87 deletions), all in the video-editor example.
- No untracked files were present in the initial snapshot. A separate `plans/VIEW_SCROLL_PLAN.md` appeared while this document was being prepared. It is a concurrent planning document for making View the public scrolling API, migrating ScrollArea consumers, adding opt-in fades, and preserving scrolling layout and performance. It was subsequently staged, bringing the observed staged total to 56 files (2,143 insertions, 336 deletions). Preserve it during any subsequent reset as well.
- Both staged and unstaged diffs passed `git diff --check` (including `--cached`). Test results have not been established in this documentation session.
- These counts and the base commit describe the earlier snapshot, not the current checkout. The file inventory below is a recovery guide, not proof that each change is still needed verbatim.

## Avatar appearance and public API

- Add optional `border`, `ring`, and `ringColor` to Avatar. Export `AvatarBorder` as `DensityBorderSelection` and `AvatarRingColor` as `DensityColor` through the React package.
- Map `border={true}` to `data-dn-border="border"`, false to `none`, and a selection string or array to the corresponding marker (space-separated for an array, omitted when empty).
- Set `data-dn-ring` when enabled and `data-dn-ring-color` to `ringColor ?? color` even when disabled, allowing a caller-provided Core ring marker to use the Avatar palette. `data-dn-color` carries the Avatar palette. Spread native root props last so explicit native data attributes can override generated markers.
- Remove private Avatar ring markers, inline padding and color-triggered border treatment. Pass the caller's style object or style function directly to the primitive.
- Color determines the identity fill and text using resting secondary filled-button tokens, including transparent areas of a loaded image. Use neutral secondary tokens on the root and fallback by default, switching to current scoped tokens only for an explicit Avatar color. This preserves neutral Avatars within palette-colored ancestors and the appearance of opaque images.
- Reuse `--dn-color-clickable-secondary-normal-background` and `--dn-color-clickable-secondary-normal-foreground` for neutral identity paint; explicit color uses the corresponding `--dn-color-current-clickable-secondary-normal-background` and foreground tokens. Do not force emphasis, copy button interaction decoration, or create new color variables.
- Border and ring are independently opt-in. A border paints a neutral 1px native stroke inside the fixed avatar diameter. A ring paints a 2px stroke beyond a 1px gap, increasing the paint diameter by 6px without changing layout. The explicit ring palette wins over the Avatar palette; with neither ringColor nor Avatar color, the ring uses the strong neutral color.
- Preserve the 8–44px size range, inherited default 28px size, full radius, and independent image/fallback clipping. Extra-small sizes reduce initials and corners while stroke and gap stay fixed. The corner surround remains 2px and derives from parent depth.
- Preserve physical upper-left and lower-right corner positions. Offset each corner by -1px on the corresponding actual bordered side, including partial borders and logical side mapping in RTL.
- Migrate existing colored Avatar examples that intended an outer decoration by explicitly enabling `ring` in Election Night, the Avatar color example, and the semantic-color comparison example.
- In Election Night, change only the CandidateAvatar decoration; preserve the independent AnimatedNumber/Stat color prop. The three production callers are `ElectionNightExample.tsx`, `AvatarColorExample.tsx`, and `SemanticColorComparisonExample.tsx`.
- Update the component API annotations and regenerate the component API JSON. Include Avatar and View's new props, types, rendered data attributes, palette values, and description of the border/ring behavior.
- Restore Avatar, React, root, and public website documentation. Document the intentional migration from automatic color-associated decoration, the neutral identity fill, transparent images/logos, and border/ring controls. Update the configuration guide to remove Avatar from the item-token consumers.

### Verification

- Avatar tests cover color alone, all Density palettes, neutral light/dark fill and foreground, neutrality inside colored ancestors, loaded transparent images, fixed size and radius, independent clipping, inherited and explicit sizes, and physical corner positioning for prop-based or native markers.
- Test separate border and ring toggles, `false`/`none`, logical border arrays, raw-attribute override precedence, explicit vs. implicit ring color, and a raw Core ring marker using the Avatar palette.
- Verify the original style callback and object pass through intact, without injected padding or borders. The CSS tests resolve custom properties in JSDOM and mock loaded images.

## Core borders and rings

- Preserve `densityBorders` (`none`, `border`) and the logical border edge vocabulary. Add `densityRingAttribute` (`data-dn-ring`) and shared `DensityBorderSelection` (border value, boolean, logical edge, or readonly edge array).
- Use individual `border`, `ring`, and `ringColor` component props and shared scalar value types. Replace the baseline full-outline border renderer and Avatar-specific decoration with the shared primitives. Do not introduce superseded intermediate designs: a bundled `DensityBorderProps` interface, compatibility gates, `borderStyle`/`borderColor` APIs, or their aliases/metadata. These intermediate APIs are absent from the reset baseline; there is no need to build or remove them first.
- Extract separate `borders.css` and `rings.css` modules, imported after internal styles and before layout in the Core stylesheet.
- Implement a zero-specificity native resting border using `border: 0 solid var(--dn-color-border-edge, var(--dn-color-border))`. Full border sets every width to 1px. Logical sides independently set the corresponding native width to 1px. `none` clears the resting border and omission preserves ordinary geometry and caller styles.
- The nearest Density theme/depth or scoped border context supplies `--dn-color-border`; there is no dedicated border-color attribute or prop. Explicit border markers override clickable/typable resting styles, while interactive controls retain their existing reserved geometry. The explicit `none` case on interactive controls keeps transparent reserved 1px borders; plain View omission or none reserves no space. Keyboard focus uses the existing native 1px outline with -1px offset, replacing only the resting interactive edge, and can coexist with a ring. Fills and theme shadows stay independent.
- Make the ring a presence-only `data-dn-ring` attribute. Color alone has no visual effect. Use a zero-specificity relative positioning default and a pointer-transparent, absolute `::after` pseudo-element with border-box sizing, 2px border and -3px inset, creating a 1px outside gap.
- Compensate for a full native border or clickable/typable reserved perimeter with a -4px inset. For partial logical borders, extend only the corresponding sides by an extra pixel. Ring painting does not change layout.
- Neutral rings use `--dn-color-border-strong`, with the nearest `--dn-color-border-edge` debug override. Explicit per-element `data-dn-ring-color` uses existing hue/semantic tokens for destructive, warning, success, red, yellow, green, blue, and purple. Parent ring palette does not bleed into child rings. The palette affects the ring independently of the border or surface color. Do not add color/geometry variables, intermediate painter markers, or Avatar-specific ring-paint overrides.
- Reset local `--dn-radius-current` to zero at radius/border/ring hosts and map Density radius values, including full radius, to the appropriate radius token. Ring radius is current radius plus 3px. Caller positioning can override the relative positioning default.
- Document the ring boundary: arbitrary CSS radii are not measured, native inputs and replaced elements need wrappers, the host's after pseudo-element must be available, and an overflow-clipping ancestor can clip the ring. Use a suitable visible-overflow wrapper when necessary.
- Debug mode colors the border/ring through `--dn-color-border-edge`, registers ring and ring-color marker labels, and removes private Avatar ring label handling. Register `--dn-radius-current`, `--dn-avatar-scale`, the edge alias, and changed debug keys in the variable manifest.
- Preserve the focus-flicker fix: resting border and focus-outline colors switch immediately, without border-color or outline-color transitions in clickable/typable recipes. Keep unrelated transitions. InputFrame consolidation is explicitly deferred; do not expand this work into input anatomy changes.

### React integration and other component styling

- View takes the shared `DensityBorderSelection` and optional `ring` and `ringColor` props. Add `ViewRingColor` alias for `DensityColor`. Render the ring presence marker only when enabled, consume the color prop as its Core data attribute, and preserve caller-provided Core marker precedence. Export the public types from the React barrel.
- Use native `border-color` for the Table debug wrapper. Separator uses the regular neutral surface border variable; document the neutral border relation to View.
- Choice cards use native border color in resting, hover, checked, and debug styles, and transition border color. Offset the checked selection pseudo-element by -1px to compensate for the native border and preserve the separate focus outline.
- Update the root, Core/React/View/Separator/Table/theme READMEs, skill references for Core styling and theme adjustment, and website advanced/configuration docs with the implementation. Theme notes will clarify that neutral badges and indicators still use the item fill while Avatar uses secondary filled-button colors and its corner surround uses parent depth.
- Explain the three separate strategies in the Core guidance: layout-participating border, decorative outside ring, and native focus outline. Preserve the wrapper requirement for native inputs/replaced content and the overflow/pseudo-element limitations. Update existing READMEs; do not add new ones.

### Verification

- New Core `BorderStyles.test.ts` and `RingStyles.test.ts` parse the CSS using PostCSS and match its selectors against DOM elements. Test omitted attributes, color isolation, native full and combined edge geometry, clearing, ring independence, exact stroke/gap/insets, radius resets, all supported palettes, nested theme context, and overriding the default positioning.
- Update variable checks to read the border stylesheet and verify 1px logical side widths.
- Extend clickable tests with filled Button explicit borders, focus behavior, and transparent reserved borders. Surface-style utility tests expect a native border rather than a resting outline. View tests assert independent props and caller-supplied data attribute precedence.
- Adapt Accordion, CheckboxGroup, Table, Separator, Window, debug mode, and choice-card tests to the native border model and changed attributes. Window checks absence of the border-style marker. Where DOM CSS support is limited, materialize the variable-based border shorthand or assert the relevant variable/CSS rule directly.
- Verify existing raw-border consumers after outline becomes a real border: Table/DataTable cell dividers and padding, Accordion, choice cards, Window dimensions, and ScrollArea's return button. Preserve their existing semantic roles and behavior; make only adaptations required by the shared geometry change, not a wider migration or colored-cell API.

## Core preview and API coverage

- Add independent top-level Border and Ring navigation groups. Remove Border from the Surfaces group and revise navigation tests. Retain neutral borders on the existing depth, radius, shadow, and nested-depth examples.
- Border/Sides presents unset, none, full border, all logical edges, and combined block-end + inline-start at depth -3.
- Ring/Presence demonstrates unset, ring only, and border + ring. Ring/Color demonstrates every exported Density color at depth -3 without setting a surface color.
- Ring/Composition demonstrates square/full-radius blue rings, partial logical borders with ring/radius md/shadow md/depth -3, and an absolutely positioned child within a relative parent.
- Ring/Focus demonstrates a native clickable with border and ring and a native typable inside a ring wrapper. Add a native clickable icon marker specimen as well.
- Replace the manually maintained finite catalog coverage with a derived Core API coverage test. Recursively follow relative CSS imports from `src/core/styles/index.css` with PostCSS. Exclude debug CSS (covered through the app's separate toggle) and private semantic-surface/clickable semantic-ghost recipes. Extract CSS selectors containing `data-dn-*` attributes, validate them with DOM `matches`, and fail on unsupported selector parsing.
- Check every public CSS attribute against actual mounted `.core-fixture-sample` roots/descendants and matrix `[data-catalog-combination]` controls/descendants, excluding headings and app chrome. Match atomic attribute selectors with `Element.matches`, preserving exact values, token matching (`~=`), and case flags; do not require unrelated selector conditions to be active simultaneously. Keep an independent attribute-name inventory so unsupported parsing cannot silently omit a new API.
- Discover exported finite value arrays dynamically. Map normal export plurals to attributes and document the semantic/irregular aliases for Emphases, EmphasisTiers, Hues, BorderEdges, Radii, FlexModes, Justifications, Alignments, and HoverVisibilities. Do not infer aliases by comparing value subsets. Historical counts of 29 attributes and 20 finite arrays are not a hardcoded completeness target.
- Regression cases prove the coverage detects new CSS APIs without enums, including case-insensitive selectors, a missing ring despite its heading, a missing blue ring despite a blue surface sample, invalid combined colors, and incorrectly counting headings as specimens.
- Catalog tests separately assert independent edges and rings, neutral context for all ring palette examples, preserved positioning, and keyboard focus. Update the Core preview README to explain the independent sections, automatic coverage, exclusions, and native-element boundary.
- Keep the native Core specimen boundary independent of React component imports and source aliases; React remains available for surrounding preview controls. The only public-API inventory exclusions are debug CSS, private `data-dn-semantic-surface`, and the private clickable `semantic-ghost` value. Include the public native `data-dn-icon` helper rather than excluding it.

## React component preview gallery

- View page gains Border and ring (unset, border, ring, both), Ring and effects (blue ring with and without border, depth -3, shadow md, radius lg and keyboard-focusable Open project), and Ring boundaries (square ring with visible and hidden overflow, full-radius absolutely positioned ring within a relative parent).
- View border/ring fixtures use recessed depth -3 inside a depth-zero surround with enough visible space for the outside gap, padding md, radius sm, maximum width 16rem, and Project details. Add combined inline-start/block-end border variant and rename Full outline to Full border. Keep View comparisons on the View page; do not add an Avatar comparison to that page.
- Avatar Color and perimeter compares neutral/blue secondary filled 3xl buttons with a neutral border, color-only Avatar, color + border, neutral ring, blue fill + explicit purple ring, and blue fill with neutral border + ring. Reference buttons demonstrate the shared resting foreground/background.
- Compare photo Avatars with corner success Indicator to circular Views at 3xl with border, ring and both. Include 5xs compact and inherited 3xl photo sizes, blue ring and indicator.
- Rename Ring spacing to Ring sizes, showing md/lg photos with explicit `ring: true`. The gallery's ringColor variants for View and Avatar explicitly enable the ring so the selected palette is visible; ringColor alone must not enable a ring in the component API.
- Gallery tests scope each scenario to the appropriate component page and cover combined border/ring, effects and focus, clipping and absolute placement, compact/inherited sizing, no default border, blue ring with neutral border, button styling reference, explicit palette override, and the absence of an old borderColor variant.
- Update the component preview README to describe the comparative scenarios.

## Video editor example

### Media pool

- Preserve the existing `aria-pressed` semantics for selection. Add a presence-only Core ring marker to the selected media button and set `data-dn-ring-color="yellow"` on all media buttons. The inactive buttons have no ring because color alone is inert.
- Remove the custom selected border color and remove overflow clipping on the card so the outside ring is visible. Move image clipping to `.video-editor-thumb`, inheriting the top logical corner radii. In list mode, clear the start-end radius and inherit the end-start radius for the leading edge.
- Remove the Film icon from captions and use tertiary `Text` at xs in both thumbnail and list modes.
- Extend tests to assert the selection ring moves after rerender and across thumbnail/list modes, with tertiary captions and no caption SVG.
- Keep native buttons and their focus, labels, click, and selection behavior. Core attributes are the intended public API for these editor-local elements; do not add a View wrapper merely to use a typed ring prop. Verify the scrolling bin's existing padding leaves room for the outside ring while resizing and scrolling.

### Approved timeline UI changes

- Reduce the one Ruler from sm to its minimum 2xs. There are no Separator components in this example; the three ResizeRails already paint 1px hairlines and have no size prop. Do not change their hit areas or resize behavior.
- Move the program timecode and sequence duration displays from the ruler rail beside Split at playhead, Add/Remove bookmark, and Cursor type. Wrap the button group and Timeline timing group in a View with role group, label Timeline editing controls, and gap lg. Keep gap xs within the three-button row and preserve the time displays' typography. Keep Zoom on the right outside that group after the flexible spacer.
- Keep the now-empty ruler corner, existing attributes, and rail ref for the zoom anchor. Mark it aria-hidden and explain the need for a measurable corner in a comment.
- Update timeline tests for the 2xs ruler, timing group within editing controls, lg gap, exactly three editing buttons, and Zoom outside the group. Preserve the existing split/bookmark and logical ruler test coverage.
- Update the video-editor README to describe selection, captions, toolbar placement, and small ruler.
- Preserve time formatting, playhead/selection behavior, transport logic, zoom anchoring, and track coordinates.

### Pending timeline selection-ring decision

- Timeline selection migration is not approved. The scope question—media cards only or both media and timeline clips—was asked but not answered. Keep the existing selected blue SVG stroke until the user resolves it; the approved toolbar/ruler changes above are independent.
- SVG clip rectangles cannot host the Core pseudo-element ring. A candidate for discussion is an always-present HTML overlay matching duration-weighted picture clips: preserve native cue buttons, tooltips, and scrub handlers when `onFrameChange` exists; use non-interactive presentation spans when it is absent so read-only selection remains visible.
- If approved, replace only the selected blue SVG perimeter with the blue Core ring; keep neutral 2px seams and all existing selection logic. Do not introduce title/audio selection or multiple selection.
- Discuss any inset/gutter or track-padding change before implementing it. The outside stroke can be clipped at horizontal viewport edges or beneath sticky labels; browser verification must settle that geometry rather than silently changing clip hit extents or scrolling.

## Deferred contrast exploration

- Translucent neutral-border defaults and scroll-scrubber contrast across depths remain follow-up exploration, not approved theme/token changes in this implementation. Use the existing regular and strong border tokens for the agreed primitives.
- Keep backgrounds and shadows theme-owned and independent of border, decorative ring, and focus outline. Validate their composition now; any new theme-specific response to borders or a new shadow API will need a separate design discussion.
- Keep InputFrame consolidation and the separate View/ScrollArea plan outside this implementation.

## Suggested future implementation order

1. Recreate and test the Core border/ring modules, public exports, variable manifest, and debug styling.
2. Restore the React View and Avatar APIs and CSS, native border adaptations, and their component tests. Verify clickable/typable focus behavior and styling composition.
3. Regenerate component API metadata from its annotations and public types. Restore the Core catalog and its derived coverage, then the React component gallery and its comparisons.
4. Restore explicit rings in the existing Avatar consumers and implement the approved video-editor improvements against the new Core ring contract. Leave timeline selection migration pending the separate scope/geometry decision.
5. Restore the changes to all existing READMEs, skill reference documents, and website docs alongside the relevant implementation steps. Existing documentation and comments are part of the recovery scope.
6. Run repo-supported type checks, lint, spell checks, formatting checks, and unit tests. Inspect light/dark previews for actual border/ring geometry, native focus handoff, simultaneous border/ring/shadow, palette isolation, clipped versus visible overflow, Avatar transparent photos/corners, and the video editor's layout. Record fresh results rather than treating historical passes as verification.

### Development and checks

- Use the existing root `pnpm dev` launcher when previews are needed: components 5173, examples 5174, themes 5175, Core 5176, and website 7210. Do not run a competing package build while its watcher is rebuilding. Wait for server readiness and refresh the in-app browser after example edits if HMR shows stale content.
- Run `pnpm ts`, `pnpm lint`, `pnpm spellcheck`, `pnpm format:check`, and `pnpm test` for required checks, coordinating the build in `pnpm ts` with the watcher. Use focused units during implementation; the video boundary is `pnpm --dir examples test src/apps/video-editor`.
- Verify generated component metadata and Core/theme variable contracts with `pnpm check:component-api` and `pnpm check:variables`. Do not use integration tests as a substitute for unit checks.
- Browser-check media thumbnail/list selection and focus, clipped image corners, sidebar resizing, the new timing/control group, zoom on the right, narrow toolbar wrapping, and zoom/playhead alignment. Retain the user's theme and preview scale when comparing before/after.

## Historical recovery file inventory

### Previously staged (55 files)

- Modified `README.md`
- Modified `examples/src/apps/election-night/ElectionNightExample.tsx`
- Modified `previews/components/README.md`
- Modified `previews/components/src/Gallery.test.tsx`
- Modified `previews/components/src/ViewPreviewFixture.tsx`
- Modified `previews/components/src/componentPreviewScenarios.tsx`
- Modified `previews/components/src/componentPreviewVariants.tsx`
- Modified `previews/core/README.md`
- Modified `previews/core/src/CorePreview.test.tsx`
- Modified `previews/core/src/catalog/catalog.test.ts`
- Modified `previews/core/src/catalog/catalog.ts`
- Added `previews/core/src/catalog/coreApiCoverage.test.ts`
- Modified `scripts/core/check-variables.test.mjs`
- Modified `skills/resources/adjusting-the-theme.md`
- Modified `skills/resources/core-styling.md`
- Added `src/core/BorderStyles.test.ts`
- Modified `src/core/README.md`
- Added `src/core/RingStyles.test.ts`
- Modified `src/core/index.ts`
- Added `src/core/styles/borders.css`
- Modified `src/core/styles/debug.css`
- Modified `src/core/styles/index.css`
- Modified `src/core/styles/internal.css`
- Added `src/core/styles/rings.css`
- Modified `src/core/variables.mjs`
- Modified `src/react/ClickableStyles.test.tsx`
- Modified `src/react/README.md`
- Modified `src/react/SurfaceStyleUtilities.test.tsx`
- Modified `src/react/component-api/componentApiAnnotations.json`
- Modified `src/react/component-api/generated/component-api.json`
- Modified `src/react/components/Accordion/Accordion.test.tsx`
- Modified `src/react/components/Avatar/Avatar.css`
- Modified `src/react/components/Avatar/Avatar.test.tsx`
- Modified `src/react/components/Avatar/Avatar.tsx`
- Modified `src/react/components/Avatar/README.md`
- Modified `src/react/components/CheckboxGroup/CheckboxGroup.test.tsx`
- Modified `src/react/components/Separator/README.md`
- Modified `src/react/components/Separator/Separator.test.tsx`
- Modified `src/react/components/Table/README.md`
- Modified `src/react/components/Table/Table.css`
- Modified `src/react/components/Table/Table.test.tsx`
- Modified `src/react/components/View/README.md`
- Modified `src/react/components/View/View.test.tsx`
- Modified `src/react/components/View/View.tsx`
- Modified `src/react/components/Window/Window.test.tsx`
- Modified `src/react/debugMode.test.tsx`
- Modified `src/react/index.ts`
- Modified `src/react/shared/choiceCard.css`
- Modified `src/react/shared/choiceCard.test.tsx`
- Modified `src/theme/README.md`
- Modified `www/src/components/examples/components/avatar/AvatarColorExample.tsx`
- Modified `www/src/components/examples/styles/SemanticColorComparisonExample.tsx`
- Modified `www/src/content/docs/advanced/index.mdx`
- Modified `www/src/content/docs/components/avatar.mdx`
- Modified `www/src/content/docs/introduction/configuration.mdx`

### Previously concurrent plan (one file)

- Added `plans/VIEW_SCROLL_PLAN.md`

### Previously unstaged video changes (six files)

- Modified `examples/src/apps/video-editor/README.md`
- Modified `examples/src/apps/video-editor/VideoMediaPool.test.tsx`
- Modified `examples/src/apps/video-editor/VideoMediaPool.tsx`
- Modified `examples/src/apps/video-editor/VideoTimeline.test.tsx`
- Modified `examples/src/apps/video-editor/VideoTimeline.tsx`
- Modified `examples/src/apps/video-editor/video-editor.css`
