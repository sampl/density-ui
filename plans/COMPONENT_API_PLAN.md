# Component API and preview reliability plan

- Status: agreed plan, not implemented by this handoff. User requested this file for a later agent.
- Investigation and visual review: November 5, 2026. Handoff refresh: November 6, 2026.
- Goal: one authoritative, discoverable component API contract, complete API references, and reliable internal preview coverage.
- Read the current root, website, and affected component READMEs before implementation. Use sub-agents to read and understand source code, per the user's instructions.
- The working tree already contains substantial concurrent work. Do not reset, stage, stash, or overwrite unrelated changes. Do not access environment variables.

## Agreed decisions

- TypeScript component definitions remain the authority for accepted props. Metadata describes that API; it must not silently narrow it.
- Website API tabs show Density-owned props normally and inherited native/Base UI props in a collapsible section, collapsed by default, for every component.
- Website Docs tabs keep curated examples. They do not need one example per prop when API references and internal previews cover the API.
- Internal previews retain comparison rows containing live component instances. Do not add a live prop editor.
- Account for every public prop across every public component. The original discussion referred to 76 components; that was the inventory then, not a fixed target.
- Use meaningful examples for appearance and behavior. Demonstrate callbacks through observable interactions and stateful fixtures, rather than function-valued rows.
- Generic DOM integration props, such as `id`, `className`, `style`, and generic events, may be reference-only. Record an explicit reason or shared category rule; do not silently hide unknown props.
- Preserve the current JavaScript metadata entrypoint, explicit generation command, checked-in JSON, and build freshness checks.
- Do not add a raw JSON export or generated Markdown API reference now. Add README TODOs explaining why to consider other formats later.
- Do not implement automatic metadata generation now. Add README TODOs explaining possible triggers and tradeoffs.
- Preserve component behavior and accepted props. This is API discovery, documentation, preview, and verification work.

## Baseline and changes since investigation

- November 5: 76 generated components, 76 built catalog entries, and 76 component documentation pages matched. There were 567 enumerated Density props: 292 with finite values and 275 without automatic finite variation rows. Metadata had 62 passthrough boundaries, 103 described props, and 49 function/object diagnostics.
- November 6 refresh: generated metadata and the built index now contain 74 components; metadata has 588 Density props and still uses schema version 2. Recompute all counts during implementation.
- Component names and APIs have changed. Current examples include MeterLinear, MeterRadial, and Marquee; standalone NumberAnimation and TextAnimation are removed. Do not reconstruct yesterday's catalog.
- Related-component guidance now ships in metadata and powers website See also content and Related tabs. Preserve it alongside the new API fields.
- The root README now describes `pnpm dev` coordinating serialized library rebuilds and restarting preview servers. Earlier findings that development only built at startup describe standalone wrappers, not the new root launcher.
- Command's preview has received other changes, including backdrop options. Recheck the historical filter/fixture findings before applying a fix; preserve newer behavior.
- The freshness and documentation checks passed during the original investigation. That proves the old artifact matched its extractor, not that all effective props were discovered or demonstrated. A November 6 metadata freshness recheck also passed; documentation checks were not rerun for this handoff.

## What we learned about definitions and consumers

- Actual APIs live in props types beside components, exported through `src/react/index.ts`. Components combine Density declarations with native, Base UI, or other external types.
- `dev/scripts/react/component-api-extractor.mjs` extracts metadata with TypeScript. It is not a manually maintained API list, but its discovery and filtering policies limit completeness.
- `src/react/component-api/componentApiTypes.ts` defines the runtime metadata contract. `componentApiAnnotations.json` supplies editorial descriptions, defaults, DOM mappings, and other guidance. Preserve existing related-component annotations too.
- `dev/scripts/react/generate-component-api.mjs` writes the committed JSON; `check-component-api.mjs` recomputes and compares it without rewriting. Package builds check freshness before compilation.
- `density-ui/react/component-api` exposes `componentApiMetadata`, `getComponentApi`, annotations, and types. Ordinary component imports intentionally exclude metadata assets.
- The JSON source is transformed into JavaScript during packaging. There is no supported raw JSON package subpath. Published declarations and the bundled consumer skill provide additional agent access; package source and maintainer scripts are excluded.
- `skills/resources/finding-and-using-components.md` directs agents to metadata and upstream docs for inherited props. Update this guidance when metadata becomes more complete.
- `www/src/data/componentIndex.json` is an editorial catalog containing built/planned status, routes, categories, aliases, and external documentation links. Planned entries are not public component exports.
- Website navigation/search/catalog and preview membership use the built catalog. Preview implementation also maintains imports, renderer mappings, and default fixtures separately.
- `www/src/components/docs/ComponentApiTable.astro` renders metadata props and currently summarizes inherited APIs in prose rather than individual rows.
- Website MDX pages and literal TSX examples are independently authored. The previous website README requested a focused example for every Density prop, but checks did not enforce that. Update that requirement to the agreed curated-example policy.
- `previews/components/src/componentPreviewVariants.tsx` generates finite rows from `prop.values`, plus handwritten scenarios. Strings, numbers, nodes, collections, and callbacks need explicit samples or interaction recipes.
- `previews/components/src/componentDefaultProps.tsx` supplies fixtures. `ComponentPreview.tsx` chooses renderers and stateful adapters. A fixture can override a demonstrated prop after spreading it, so a row's existence alone does not prove coverage.
- `previews/components/src/Gallery.test.tsx` checked catalog/registry parity and finite variation data, not whether all final rows actually rendered or all props without finite options had a treatment.
- `www/scripts/check-component-docs.mjs` checks export/docs/catalog parity, documentation structure, and selected representative prop contracts. It used regex-based export discovery and did not prove exhaustive example coverage.
- llms.txt and MCP documentation were marked coming soon during investigation; they were not additional authoritative API catalogs.

## Concrete completeness failures to verify and fix

- External props were deliberately represented only as passthrough boundaries. Button metadata listed nine local props while actual accepted props included inherited `disabled`, `children`, events, and render composition. Input similarly omitted key value/change, placeholder, and disabled APIs from individual rows.
- RadioGroup's important value/change APIs were inherited. Its React utility wrapper could also cause the extractor to misclassify a Base UI origin as native.
- Tree's required quoted `"aria-label"` prop was omitted because member collection accepted identifier names only.
- Export discovery required paired component and `NameProps` exports and type-alias conventions. Some unsupported declarations produced diagnostics or were skipped without failing completeness checks.
- AST traversal did not fully handle interface inheritance, mapped/conditional/query types, and other valid TypeScript patterns. Single literal types could lack finite `values` too.
- Finite value extraction required a fully literal union. Having no finite values does not mean a prop is absent or unimportant.
- Metadata lacked readable nested item fields and relationships among union alternatives. Type names such as CommandGroup or TreeItem alone are insufficient API documentation.
- Defaults were collected syntactically from parameter/props destructuring, with editorial overrides. They were not evaluated from CSS, context, or upstream behavior. Do not guess those defaults.
- The extractor filtered selected uncontrolled `default*` names. Document what the effective public type actually accepts; prohibiting such props would be a separate behavioral/API decision.
- Command historically filtered the preview to Default and Text content, hiding generated size/depth/padding/open rows. Its adapter accepted only a few custom fixture props and dropped other API props.
- Choice-card and NumberInput wrappers could force their own items/value/callbacks after incoming props, hiding requested variations.
- Custom rows suppressed generated rows by matching their display labels to prop names. Matching names did not establish that all supported values were demonstrated.
- Button hover visibility needs a reveal host. Rendering a bare Button with that prop set is not a meaningful demonstration even if a coverage test sees the value.

## Implementation plan

- Extend extraction using TypeScript's resolved properties for effective membership, requiredness, and types. Handle union alternatives explicitly; do not flatten mutually exclusive contracts into misleading combinations. Retain AST inspection where useful for ownership and syntactic defaults.
- Preserve `props` as the Density-owned surface, including shared package-owned props. Add optional `inheritedProps` with source attribution. A local override appears once in `props` with its effective type; an imported value alias such as DensitySize does not determine property ownership.
- Keep metadata schema version 2 for additive optional fields while existing field meanings remain unchanged. Preserve existing JavaScript exports and helper behavior. If implementation requires incompatible semantics, discuss that before proceeding.
- Add optional references and a registry for caller-facing package-owned object/item definitions. Preserve recursive references and union alternatives; keep React nodes, callbacks, DOM objects, and external internals opaque or represented by their signatures as appropriate.
- Validate annotations against the complete contract. Keep extracted versus editorial facts distinguishable where needed; preserve existing descriptions, mappings, defaults, and related guidance.
- Use public component exports as the inventory. Join editorial category/route/planned-component data onto it and validate parity; do not treat planned catalog entries as exports.
- Render Density and inherited groups through the shared website API table, including nested definitions. Keep inherited sections collapsed initially.
- Introduce one internal preview recipe resolver returning final ordered rows, per-prop coverage, and diagnostics. Keep this presentation policy internal rather than publishing it as component API metadata.
- Give rows explicit declarations of the props they demonstrate. Replace label-based suppression with coverage-aware replacement. Preserve automatic finite rows unless a custom/contextual recipe covers the values or records a justified alternative.
- Classify every public prop as an automatic example, custom example, supporting interaction, or reference-only API. Default fixture values and no-op callbacks are not behavioral coverage. Missing or obsolete coverage declarations fail checks.
- Keep existing custom data and layouts where useful: color matrices, bounded scrolling, chart samples, overlays, meter scenarios, separators between content, and contextual wrappers.
- Put renderer selection and stateful adaptation behind the same recipe boundary, eliminating independent row filters that can hide coverage. Forward demonstrated props while deliberately wiring controlled state and callbacks.
- Audit and close gaps for every current public component. Do not leave a baseline of unexplained gaps or only complete the pilot pages.
- Read affected component READMEs and existing examples when choosing samples. Ask about unclear business behavior; do not infer semantics from a prop name. Show representative examples before batch-applying any additional new pattern across 10 or more items.

## Approved before-and-after examples

- The user reviewed schematic visual comparisons, not production screenshots. The agreed behavior is recorded here so implementation does not depend on a machine-local visualization file.
- Input API reference: keep the Density props visible; put other accepted props in a collapsed inherited section. This applies to all components. The mockup showed representative inherited entries, not an exhaustive final list.
- Input preview: retain existing Default, Text content, Add-ons, emphasis, field orientation, and size rows. Add meaningful label/hint/error examples, disabled/read-only/required behavior, and representative input types. Show start/end/both slots. Observe callbacks through live editing rather than isolated callback rows.
- NumberInput: API reference and internal preview must cover numeric bounds, step, empty/zero/decimal values, slots, field content, and appearance/state props. Suggested samples were bounds 0–100 and steps 1, 0.5, and 10, subject to actual component semantics. Coupled props may share a purposeful row with coverage recorded for each. The user explicitly rejected a requirement to reproduce all these examples on the website Docs tab.
- Command preview: retain existing useful rows and add supported size/depth/padding variations, title/prompt, empty results, collection/group/item examples, and controlled opening. Use triggers and interaction recipes rather than many simultaneously open dialogs. Preserve current backdrop support and other newer props.
- Generic DOM plumbing stays discoverable in the reference without mandatory visual rows. Accessibility and callbacks can be demonstrated as supporting behavior; required API inputs must still be accounted for.
- Preserve website Docs prose and examples as curated content. Do not replace copyable literal examples with generic generated prop galleries.

## Verification and acceptance

- Start with focused tests for the changed behavior. Test the extractor and shared recipe boundary rather than duplicating implementation details.
- Extraction cases: quoted/required props, inherited native/Base UI props, wrappers, local overrides, shared Density props, interfaces, finite literals, nested objects, recursion, and union alternatives. Ensure unsupported discovery cannot silently drop a public component.
- Compatibility cases: existing `props` consumers still work; inherited additions have no duplicate names; metadata remains deterministic and avoids machine paths; related-component guidance survives.
- Inventory cases: exported components, metadata, built catalog, docs, and preview renderers match in both directions, without hard-coding yesterday's component count.
- Coverage cases: every prop has a disposition; unknown and removed recipe keys fail; all finite values survive custom replacement; ordinary fixture defaults cannot satisfy behavioral coverage.
- Render final preview rows and assert their identifiers reach the page. This must catch the former Command filter issue.
- Observable interaction cases: Input edits and field states; NumberInput bounds/stepping/nullable values; Command open/filter/empty/select/close; context-dependent reveal and overlay fixtures. Do not count a prop assignment alone as proof of behavior.
- Website cases: own/inherited separation, initially collapsed inherited sections, readable nested definitions, and every component page using the shared renderer. Keep Docs examples curated.
- Run explicit `pnpm generate:component-api`, then `pnpm check:component-api`. Build the package once before checking apps against its compiled exports; coordinate with the root dev launcher to avoid concurrent distribution cleanup.
- Available checks at handoff: `pnpm ts:library`, `pnpm --dir previews/components ts`, `pnpm --dir www ts`, `pnpm lint`, `pnpm spellcheck`, `pnpm format:check`, affected library unit suites, `pnpm --dir previews/components test`, `pnpm --dir www test`, and `pnpm --dir www check`. Confirm current scripts before running.
- Use focused Vitest library suites rather than blindly running `pnpm validate` or all library tests for a unit-only check. The lint-plugin suite includes an package archive extraction and separate consumer test, and `validate` also invokes package builds. Full isolated package/browser checks are separate and were not requested for this change.
- Preview tests currently use the `.test.tsx` suffix. Website type checking uses Astro sync and TypeScript, not Astro's complete checker. Website lint does not cover every Astro/MDX file; review those changes directly.
- Visually check representative API references and internal previews, including Input, NumberInput, Command, one contextual prop, and nested item documentation. Preserve responsive comparison-row behavior.

## README and consumer-guidance updates during implementation

- Update existing root, website, and affected component READMEs only where behavior or intent changes. Do not add new README files or rewrite unrelated documentation.
- Explain the complete reference, collapsed inherited group, nested item API, preview dispositions, and curated website examples. Keep future work in existing README TODO sections.
- Update the bundled component-discovery guidance to describe both Density and inherited metadata, while preserving separate metadata imports.
- TODO: consider a supported raw JSON export for agents and non-JavaScript tools that should not need to execute imports. Note schema/export compatibility and package verification costs. Generated readable Markdown was discussed but not selected as an additional output now.
- TODO: consider automatic generation before package builds/startup to remove the manual regeneration chore. Decide whether output remains committed and reviewable; if builds rewrite it, CI must check freshness before regeneration to avoid masking stale commits.
- TODO: evaluate continuous metadata refresh in light of the root serialized dev watcher that now exists. Metadata must stay aligned with compiled components; TypeScript erasure prevents ordinary browser runtime reflection. Do not add a duplicate watcher based on the earlier startup-only finding.

## Reference map

- Public components: `src/react/index.ts`; contracts and intent: `src/react/components/*` and their existing READMEs.
- Metadata implementation: `src/react/component-api/`; extraction and checks: `dev/scripts/react/component-api-extractor.mjs`, its unit tests, `generate-component-api.mjs`, and `check-component-api.mjs`.
- Build/package boundary: `dev/scripts/build-package.mjs`, `dev/scripts/check-package.mjs`, and the root `package.json` exports.
- Agent guidance: `skills/resources/finding-and-using-components.md`.
- Preview: `previews/components/src/componentPreviewRegistry.tsx`, `componentDefaultProps.tsx`, `componentPreviewVariants.tsx`, `ComponentPreview.tsx`, `Gallery.test.tsx`, and `componentIndex.ts`.
- Website: `www/src/data/componentIndex.json`, its TypeScript helper, `www/src/components/docs/ComponentApiTable.astro`, `ComponentGrid.astro`, component MDX pages, TSX examples, and `www/scripts/check-component-docs.mjs`.
- Primary-source background: [TypeScript type erasure](https://www.typescriptlang.org/docs/handbook/2/basic-types.html), [Storybook inferred APIs plus overrides](https://storybook.js.org/docs/api/arg-types), and [Storybook JSON manifests](https://storybook.js.org/docs/ai/manifests). These informed the discussion, not a decision to adopt Storybook. Its AI manifest schema was documented as preview during the investigation.
