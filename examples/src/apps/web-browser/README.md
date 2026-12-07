# Web browser

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
  A static macOS browser window with rounded tabs, a close button on the active tab, a new-tab button beside the tabs, a profile avatar at the right edge, navigation controls, a centered address bar with a width limit, and a right-aligned group for Pin, Plugins, Meter, and the browser menu.

## User experience

- The window chrome uses recessed depth −1; the navigation toolbar keeps its base surface with a bottom divider, and the new-tab page sits one step deeper at depth −2.
- Tabs keep normal internal padding around their icons and labels; the surrounding chrome supplies the strip inset.
- At narrow widths, the address bar sits on its own row.
- The inset new tab page centers its heading, search field, and favorites vertically as a group.
- Favorites show GitHub, Gmail, AP News, and NYC 311 with their official favicons.
- The icons share the Add shortcut tile surface, and the GitHub mark follows the theme foreground.
- Recent pages are temporarily hidden, with their implementation and sample data retained as comments.

- Custom styles retain browser-specific chrome tracks, pill inputs, favorite tile anatomy, official favicon artwork, and the new-tab page’s responsive proportions. The address and search adornments retain their exact overlay insets; built-in Input slots would change their spacing and field height.
