# Navigation

## Intended use

App and page navigation menus.

## Implementation details

- Navigation uses a native `nav` landmark and a list of native anchors or buttons for app and page menus.
- It owns horizontal and vertical layout, controlled active state, disabled items, and leading or trailing item content.
- Horizontal items hug their contents, while vertical items fill the navigation width.
- Default item gaps follow size and the theme padding factor, with a larger gap for vertical navigation. Explicit gap values and physical tabs retain their own spacing; item padding does not scale the gap.
- Active items use filled appearance and secondary emphasis. Inactive items use ghost appearance and primary emphasis.
- Standalone SVG icons that follow the text color use one lower neutral contrast step in either slot. Disabled icons share the control foreground.
- Items with `href` keep normal anchor behavior while still notifying `onActiveIdChange`; items without `href` render buttons.
- Its `tabStyle` defaults to `button` and accepts the shared `physical-tab` and `underline-tabs` presentations.

- Padding defaults to `"md"` and controls each navigation item's local inset without changing nested controls.

## TODO

### Later

- Add advanced vertical Navigation patterns for nested, collapsible, or richer sidebar menus.

### Maybe

- Standardize Accordion and Tree interaction presentations with Navigation, List, and Button.
