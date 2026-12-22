# Density examples preview

- [Density UI](../../README.md).
- The shell opens in Density Modern dark regardless of the OS appearance; theme selections affect the specimens.

- This internal development dashboard is for checking complete product examples only, not individual component changes or styles.
- At widths of 1300px and above, choose an example from the sidebar.
- Below 1300px, the example picker is the first toolbar control.
- Both controls share the selected example and group examples under the same Public and Secret headings.
- Link directly with `?example=<example-id>`, such as `?example=agriculture-planting` or `?example=mars-rover`.
- Both controls update the URL while preserving other query parameters and the fragment; refreshing and browser Back/Forward retain the URL's selection.
- Missing or unknown IDs show the first example.
- Secret examples support these internal links and remain excluded from the public website.
- The Example preview toolbar groups example selection and frame controls on the left.
- Theme and Debug sit on the right.
- The palette picker groups Dark then Light, retaining theme family order within each group.
- The toolbar, sidebar, and frame controls use Density Modern and follow the operating system appearance.
- Selecting a palette changes only the preview frame.
- Opening a different example loads its dark default palette, including when using the browser's Back and Forward buttons.
- Acid remains selectable but is never an example default.
- Debug enables Density’s visual diagnostics across the preview page.
- Hidden themes appear in this development picker only on localhost or loopback addresses.
- Every light theme except Density Modern light, plus Studio and Sculpted, uses draft visibility; existing [DRAFT] name markers remain.
- Explicit defaults still render elsewhere, and visitors can switch to a published palette.
- Website pickers omit drafts on every host.
- The top bar’s zoom dropdown changes the example’s layout width and zoom together so it fills the same preview width.
- For example, 50% gives the app twice the layout width.
- Resizable examples also keep the same displayed height.
- The preview opens at 66% zoom with a fitted 16:9 frame.
- Drag its right or bottom edge or its corner to change the dimensions, or use the keyboard on a resize handle.
- Switching examples keeps the current zoom and frame dimensions.
- Reset appears beside the zoom dropdown after changing zoom or resizing and restores the starting fit and 66% zoom.
- The preview scrolls when the frame exceeds the available space.

## Screenshot generation

- Run `pnpm build:package`, then `pnpm generate:example-previews` from the repository root to capture every example. Playwright Chromium must be installed.
- Pass example IDs to regenerate selected screenshots, such as `pnpm generate:example-previews -- company-wiki transit-operations database-administration`.
- The command starts its own temporary server on port 5184, without changing an existing preview session.
- Captures use a clean default state, the example's default palette, a fixed clock, and a 1200×675 frame without preview chrome. Fonts, images, and chart layout settle before capture; failures stop generation.
- Public screenshots go to `../../www/public/example-previews/`; secret screenshots stay in `screenshots/`, outside the public website.
- Run `pnpm generate:example-previews -- --check` to verify every catalog entry has a correctly sized PNG. Selected IDs also work with `--check`.
- Regenerate frequently after visual work and inspect the results; regeneration is not required after every edit.
