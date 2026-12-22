# Window

[React](../../README.md)

Desktop application window previews.

## API

- Window uses View for its outer surface and inner body. The outer border defaults to the standard outline, and depth defaults to 0. The body inherits the surrounding surface.
- Padding defaults to `"md"` and controls only the body's inset. The shell and header stay flush; header content owns its own layout, and descendant components keep their own padding.
- Optional header content fills the space beside operating-system controls. Without header content or controls, no header is rendered.
- For a toolbar, supply any combination of start, center and end slots. Use a single custom header when the app owns the full layout.
- The middle group centers on the whole window and shifts only to clear the side groups. When the groups no longer fit, the toolbar scrolls horizontally and the operating-system controls stay fixed.
- Operating-system controls default to none. Mac controls appear at the left; Windows 11 caption controls appear at the upper right. Callbacks report actions without closing, minimizing, resizing, or changing browser full-screen state.
- Mac controls support color and gray treatments, preserving 14 CSS pixel circles and 9 CSS pixel gaps across density scopes and root font sizes. They are available only inside Window.
- Windows controls provide minimize, maximize or restore, and close. Maximized is caller-controlled and changes only the maximize button's icon and label; both actions call the maximize handler.
- Controls use native buttons with customizable accessible labels. Native div props and the forwarded ref apply to the outer window.
