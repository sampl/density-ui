# Icon-only navigation for the IDE rail

## Current behavior

- Navigation already supports horizontal and vertical layouts, text labels with optional leading and trailing icons, native buttons and links, and controlled selection through `activeId`. Horizontal items size to their content, and vertical items stretch across the list. The active item uses a filled surface, while inactive items use a ghost surface with primary emphasis. [Navigation](../src/react/components/Navigation/Navigation.tsx#L11) · [Layout](../src/react/components/Navigation/Navigation.css#L30)
- The IDE rail uses six centered, square icon buttons, nominally 36 × 36 px at default density. Each has an accessible name and a native hover label. Files has a selected background, and all six icons use the same primary foreground. Files is fixed as the current view in the example. Settings is a separate button at the bottom. [IDE rail](../examples/src/apps/code-editor-ide/IdeExample.tsx#L664)

## Proposed changes

- Add an `iconOnly` mode that works in either orientation. Use each item's leading icon as the visible glyph and its label as the accessible name. Preserve the IDE's hover labels.
- Center the glyph and make each button or link square using the density-derived control height for both dimensions. Use zero item padding and let the list fit the squares in either orientation. [Button sizing](../src/react/components/Button/Button.css#L23)
- Use primary emphasis for the active icon and secondary emphasis for inactive icons. Keep the ghost selected background and let the icon inherit the control foreground. Tabs already uses this emphasis pairing. [Tabs](../src/react/components/Tabs/Tabs.tsx#L137)
- Replace the IDE's upper icon stack with vertical Navigation. Keep Settings in the rail footer and pass `activeId="files"` for the existing example. Actual workspace switching would require connecting selection to the corresponding views.

## Verification when implemented

- Add unit coverage for accessible names, current state, and selection callbacks on icon-only items. Preserve coverage for text and text-with-icon navigation.
- Check square targets, icon contrast, and the selected background in both orientations and in the IDE rail.
