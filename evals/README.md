# Density evals

- [Density UI](../README.md).

- Private, repeatable visual evaluations for AI-generated, UI-only React product surfaces built with Density.
- It is for Density maintainers measuring whether the public package, documentation, and consumer tools enable an agent to create a credible desktop interface—and for identifying whether a discovered issue belongs to the generated implementation, the available guidance, or Density itself.

## Architecture

- Each evaluation combines an immutable v1 prompt, a deliberately bare [React/Vite scaffold](scaffold/v1/README.md), a public-context manifest, the v1 rubric, and a curated reviewer reference set.
- The runner creates an isolated app directory, snapshots the current public root README, invokes caller-provided generator, browser, and reviewer commands, then writes one result record per prompt.

- The suite runs at a fixed 1440 × 900 desktop viewport.
- A generator can make its initial implementation and at most two render-and-revise cycles.
- It must use the installed Density package with local fixture data; networking, persistence, authentication, schemas, data layers, non-Density UI libraries, and ad-hoc visual CSS are outside the contract.

- Hard gates report independently from visual quality.
- They require a production build, Density usage, compliance with the source policy, and a captured fixed-viewport screenshot.
- A reviewer receives the prompt, screenshot, rubric, and references—but not the generator context—and returns a visual verdict (`pass`, `needs_work`, or `fail`), score, issue categories, attributions, and recommendations.
- Attribution distinguishes `agent_prompt`, `consumer_tools_docs`, `density_component_token`, and `unclear`; Density or documentation findings include the affected region, relevant item, impact, and smallest plausible improvement.

Two public contexts are available:

- `bare_density` supplies the public single `density-ui` skill.
- `full_public_consumer_tools` adds the public Density website tools documentation.

- `prompts/v1` contains six development prompts and two held-out prompts. `references/v1` contains the four curated Density examples that calibrate review range.
- Routine generated apps, source snapshots, screenshots, and full result records are ignored under `artifacts/`; compact calibrated baseline records belong in `results/baseline`.

## Development

- Run AI evals on demand to measure downstream agent use of Density's public tools.
- The fixed desktop screenshot supports visual review.
- For browser interaction checks and maintainer code review, see [Developing Density UI](../DEVELOPERS.md).

- Install workspace dependencies and build the root Density package before running an evaluation.
- Keep source policy, usage detection, documentation snapshots, and generated manifests aligned with those public entrypoints.

Run one prompt with explicit generator and reviewer commands:

```bash
pnpm --filter density-evals evaluate -- \
  --generator-command "your-generator-command" \
  --reviewer-command "your-reviewer-command" \
  --prompt crm-customer-wizard
```

- Commands receive exactly one JSON object on standard input and must write exactly one JSON object to standard output.
- The generator receives the prompt, isolated app directory, public-tool context, documentation snapshot, viewport, and revision budget.
- The browser command receives the generated app directory, viewport, and output PNG path; it must write a 1440 × 900 PNG and return its absolute path.
- The reviewer receives the screenshot and review materials.
- Omit `--reviewer-command` to run only generation and hard gates.

For a deterministic local smoke test, use the included fixture adapters:

```bash
pnpm --filter density-evals evaluate -- \
  --generator-command "node adapters/local-generator.mjs" \
  --browser-command "node adapters/local-browser.mjs" \
  --reviewer-command "node adapters/local-reviewer.mjs"
```

- The local browser adapter uses the installed macOS Google Chrome and a temporary loopback Vite server.
- The local reviewer verifies PNG dimensions only and intentionally returns `needs_work`; use a calibrated human or vision reviewer for visual-quality conclusions.

- Each run creates a timestamped group in `artifacts/`.
- Use `--run-name <timestamped-name>` to select the group name, `--retry` to place a rerun under `artifacts/retries/`, or `--artifacts <directory>` to choose another artifact parent.
- Existing prompt directories are immutable; use a new run name to rerun a prompt.

Inspect captured work locally:

```bash
pnpm --filter density-evals gallery
pnpm --filter density-evals preview -- --run <timestamped-run> --prompt crm-customer-wizard
pnpm --filter density-evals demo -- --run <timestamped-run>
```

- `gallery` writes `artifacts/gallery.html`. `preview` serves one generated app. `demo` serves every built app in a run in one loopback-only viewer, keeping their assets isolated.

## Testing

Run the package checks from the repository root:

```bash
pnpm --filter density-evals ts
pnpm --filter density-evals lint
pnpm --filter density-evals spellcheck
pnpm --filter density-evals format:check
pnpm --filter density-evals test
pnpm --filter density-evals check
```

- `check` validates the committed evaluation contracts, including prompt metadata and the six-development/two-held-out v1 split. `test` covers the runner, contracts, policy checks, gallery, demo, documentation snapshots, and local adapters.
- CI runs these checks through root validation.
- The workspace scaffold and local adapters support evaluation diagnostics.
- Package acceptance separately installs the actual archive into clean consumers outside the checkout.

## Notes

- The calibrated baseline is report-only, not a merge-blocking quality gate.
- It records the Density commit and package versions, pinned generator/reviewer configurations, prompt/rubric/scaffold versions, and eight human verdicts.
- Report-only runs make regressions visible while the rubric and reviewer calibration mature.

## Intentionally skipped

- Responsive/mobile, interaction-state, and detailed behavioral evaluation, because v1 evaluates one static desktop rendering.
- Installation into fresh or existing consumer projects, because v1 starts with Density already available in a local workspace scaffold.
- Networking, authentication, persistence, schemas, and data-layer work, because v1 measures UI composition rather than product integration.
- Multiple samples per prompt and a global pass threshold, because v1 uses a single-run calibration baseline.
