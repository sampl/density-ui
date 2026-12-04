# Employee directory

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- An info control beside the title explains the directory on hover or keyboard focus.
- A SaaS access workspace with an icon navigation rail, sortable table with medium cell padding for 50 synthetic employees, raw-date start-date sorting, named managers, automatic pagination, controlled checkbox selection, status badges, row menus, search, and Maya Chen’s fixed profile.
- The profile table vertically centers labels, values, and action buttons between row dividers. It has screen-reader-only column headings, clipboard buttons that briefly show a checkmark after a successful copy, and illustrative edit icons.
- The table marks Maya’s profile row as current independently of checkbox selection.
- Her profile fills the right-hand third of the desktop workspace beside the table and its toolbar.
- The profile divider meets the top bar, and the profile stacks below the table in narrow previews, with each pane retaining its own scrolling.
- Compact avatars appear in the table and top bar.
- The table and padded profile scroll independently inside a fixed workspace; the shared parent and toolbar do not scroll.
- The profile shows a larger portrait, identity details, attributes, and eight history events.
- The workspace top bar spans the navigation rail and content, with a separate background surface behind the workspace.
- A single status column separates neutral Active employees, Invited employees waiting for acceptance, Setup required employees needing HR action, and Suspended employees.
- A fixed-height list toolbar pairs the employee count or selected-row actions with search and leaves an inset between the search field and the profile, so selection keeps the table and automatic pagination in place.
- Narrow layouts reserve two fixed control rows.
- Invitation actions are local demonstrations; bulk resend affects only selected Invited employees and shows their eligible count.
- Resend feedback uses Toast.
- The destructive Remove employee menu item and profile edit icons are illustrative; they do not change employee data.
- Clipboard and invitation actions remain local interactions.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Employee directory**: Responsive two-thirds/one-third profile grid and narrow stacking, profile divider on narrow layouts, large profile avatar, compact name button, and screen-reader-only table headings.
