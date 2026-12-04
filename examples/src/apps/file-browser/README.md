# File browser

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
  A shared workspace combines desktop favorites and drive navigation with a nested file table and details panel.

## User experience

- Search is centered in the app toolbar beside Upgrade, settings, and the account avatar.
- A folder trail of illustrative buttons and the item count share the compact list header above Type, Sharing, and Time selectors.
- These selectors use tertiary ghost triggers with concise default labels, followed by an illustrative filter icon button in the same style. They keep their displayed values in session state and do not filter the file tree.
- Twenty-eight root entries and each folder’s children start in alphabetical name order; details name the active file in the header above a blank raised document square in a canvas and its Download action, then separate file information from quieter created and modified dates.
- The fixture contains 14 folders and 50 files, including nested research, engineering, marketing, sales, people, legal, and customer success documents.
- Storage progress and the Team drives and Favorites labels use tertiary emphasis. The view picker uses secondary filled controls beside a tertiary ghost details toggle.
- Five named sidebar navigation menus group workspace, shared files, trash, team drives, and saved favorites, with All files marked current.
- Their native buttons remain illustrative, with the largest item-padding preset and small text.
- Navigation groups use gaps without horizontal dividers and scroll between the fixed New and storage controls.
- The illustrative New button sits above navigation; storage usage remains fixed below the navigation groups.
- The details toggle beside the view picker hides or restores the panel in the current session, retaining the active file and saved width.
- Resize the navigation and details panels by dragging their rails or using the keyboard; both widths are remembered across example switches and reloads and fitted to the available space.
- The approved navigation-width style fits the saved size around the file table because Density has no equivalent state-derived sizing option.
- Expand folders, sort siblings, and activate a file row to inspect it.
- The example currently omits checkbox and bulk selection controls.
- Recursive filename search keeps matching files and their ancestor folders visible; a matching folder includes its contents.
- Search temporarily expands results and clearing it restores the previous expansion.
- Navigation and file-management controls remain illustrative; interactions stay in the current session.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **File browser**: The blank document preview uses scoped CSS for its canvas height, square dimensions, and token-based shadow because the current components do not expose those presentation props. Its CSS warnings remain visible pending exception approval.
