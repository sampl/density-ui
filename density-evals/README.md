# Density evals

- Private, repeatable visual evaluations for AI-generated React interfaces using Density.

- This private workspace package lives in the Density UI repository. It snapshots the public `density-base-ui/README.md` and `density-css/README.md` files from the repository root for every evaluation.

- Each evaluation is defined by an immutable prompt, a rubric, a scaffold version, and a reviewer reference set.
- The runner records those inputs, hard-gate results, review output, artifacts, and errors in one result record.
- It deliberately does not contain credentials or call a model provider itself: callers provide explicit generator, browser, and reviewer commands.

- Run `pnpm --filter density-evals check` to validate the committed evaluation contracts and `pnpm --filter density-evals test` for unit tests.
- The scaffold is an independently buildable local-workspace Vite/React package.

## Running an evaluation

- Run the harness from the repository root.
- The generator command receives one JSON object on stdin with the prompt, isolated app directory, public-tool context, fixed viewport, and `maxRevisions: 2`; it must edit that directory and write a JSON object such as `{"config":{"id":"codex-pinned"}}` to stdout.
- A reviewer command receives its own JSON object on stdin and must return a rubric-shaped review JSON.
- Commands must not write non-JSON output to stdout.

`pnpm --filter density-evals evaluate -- --generator-command "your-generator-command" --reviewer-command "your-reviewer-command" --prompt crm-customer-wizard`

- For a deterministic local first pass, use the built-in fixture generator, Chrome capture adapter, and PNG-dimension reviewer.
- These adapters make all eight prompt artifacts and deliberately return `needs_work`: they prove the local capture path, but do not pretend an image-dimension check is a visual-quality verdict.

`pnpm --filter density-evals evaluate -- --generator-command "node adapters/local-generator.mjs" --browser-command "node adapters/local-browser.mjs" --reviewer-command "node adapters/local-reviewer.mjs"`

- The browser adapter uses the explicit macOS Google Chrome path `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- It reserves an available loopback port for a short-lived Vite server, captures that server's reported URL, then terminates it after capture.
- No browser is downloaded and no credentials or environment variables are used.

- Pass `--browser-command "your-browser-command"` when a local capture command is available.
- It receives `output` in its stdin JSON and must create a 1440 × 900 PNG there, then return `{"screenshot":"/absolute/path/to/screenshot.png"}`.
- Without that option the runner uses locally installed Playwright only; it never downloads a browser or contacts a provider.
- Omit `--reviewer-command` to capture and gate a run without a visual review.

- Every invocation creates an ignored timestamped run group such as `artifacts/20260827T221916Z/`.
- Its stable prompt directories contain a source snapshot, the public Density documentation snapshot and SHA-256 record provided to the generator, screenshot, hard-gate output, and `result.json`.
- Render all non-retry groups with `pnpm --filter density-evals gallery`; it writes `artifacts/gallery.html`.

- Use `--run-name 20260827T221916Z-first-round` to choose a timestamped group explicitly.
- This name is the final group directory (rather than another artifacts root), so it can be reused to add different prompts without creating nested timestamp folders.
- Existing prompt directories are intentionally left untouched; choose a new timestamped name to rerun a prompt.
- `--artifacts <directory>` is always the parent artifacts directory; it can be combined with `--run-name` when groups live elsewhere.

- Preview one generated app with `pnpm --filter density-evals preview -- --run 20260827T221916Z --prompt crm-customer-wizard`.
- The command starts a local Vite server for that immutable prompt directory; use the URL it prints and stop it with Ctrl-C.
- The deterministic local generator visibly includes a short fingerprint of the supplied public documentation, so modifying either public package README changes both the recorded hash and generated result on the next run.

- Preview every generated app in one browser window with `pnpm --filter density-evals demo -- --run 20260827T221916Z`.
- It starts a loopback-only viewer with a sidebar for every built app in that run.
- Open the printed URL and stop it with Ctrl-C.
- The viewer serves each immutable built app under its own path, so its JavaScript and styles remain isolated from the viewer and the other evaluations.

- Add `--retry` when rerunning an evaluation to keep temporary timestamped groups in `artifacts/retries/`; the default gallery leaves that nested directory out.
- Use `--artifacts <directory>` to explicitly choose a location, which takes precedence over `--retry`, and `--output <file>` to choose a gallery location.

## Layout

- `prompts/v1` contains six development and two held-out prompts.
- `rubrics/v1.*` defines the versioned reviewer contract.
- `references/v1` contains the four curated reviewer references and their metadata.
- `scaffold/v1` is the deliberately bare React/Density starting point.
- `results/baseline` contains compact, committed calibration summaries; generated screenshots and run records belong under ignored `artifacts/`.

## Boundaries

- The initial suite targets a fixed desktop viewport (1440×900), fixture data, and static visual output.
- It excludes authentication, networking, persistence, schema/data-layer work, mobile layouts, interactions, initial installation, and multiple generated samples.
- Full-tools calibration has eight human verdicts; it is evidence, not a global release threshold.

- The deterministic local generator follows the current public Density component API so its fixtures continue to validate the documentation snapshot it receives.
