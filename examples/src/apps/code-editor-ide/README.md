# IDE

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
  A code workspace with independently scrolling files, changes, and commit-history accordion sections, editor tabs, terminal, and agent chat.

## User experience

- New file and Refresh changes sit beside their disclosure buttons in the accordion headers, keeping the server-rendered controls valid for hydration.
- Header actions and editor tab actions use tertiary ghost buttons; Chat comes before Toggle sidebar in the window toolbar, which has no bottom border.
- The Files section opens with 33 sample files in expanded folders, and the active editor shows 63 lines of sample code.
- The eight fixed editor tabs retain their filename widths and normal internal padding while scrolling horizontally. The tab list stays flush with its parent edges; actions stay at the right.
- The file tree starts without a highlighted row; clicking a file selects its row without changing the fixed editor.
- Edge fades indicate overflow and the tab strip has no visible scrollbar.
- A quieter breadcrumb shows the open file and its parent folders on the same inset surface as the code editor.
- Color file-type icons are consistent across tabs, the breadcrumb, Files, and Changes.
- Changes uses static lists with individually tabbable checkboxes labeled Unstage for staged files and Stage for unstaged files.
- Commit history uses tertiary emphasis and larger padding, with each hash and date beside its commit title.
- The agent transcript has internal padding and independent scrolling above its composer, which pairs a tertiary ghost model picker with a primary send button.
- A compact 12px context meter near Send uses a 2px stroke and shows sample usage on hover or keyboard focus.
- The terminal toolbar applies a small inset to both the tabs and the action buttons.
- Terminal action icons use a ghost appearance and secondary emphasis.
- An outline encloses the workspace and status bar below the window toolbar.
- Live collab and Connect sit at the right of the status bar beside notifications.
- The status bar leaves more space between items than between each icon and its label.
- The diagnostic summary gives screen readers the error and warning counts.
- Shared bundled file and folder icons come from [Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme/tree/ced21b9b5241c1efa502a8c46ec7363a690a7058) and ship with its [MIT license](../../assets/ide/LICENSE).

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **IDE**. Toolbar search sizing, resizable tracks, sidebar and editor dimensions, footer and file-row alignment, accordion insets, and tab action padding. Editor and terminal typography, scroll viewport bounds, code and line number layout and selection, and syntax and diagnostic colors. Agent pane dimensions and composer border.
