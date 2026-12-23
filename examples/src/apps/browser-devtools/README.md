# Browser developer tools

- [Package guidance](../../../README.md).
- A developer tools workspace for inspecting a fictional stationery catalog. Available in the public examples gallery and internal example browser.

## User experience

- The workspace opens directly to the tool strip with Elements selected. The tool, inspector, and console drawer tabs support selection while the inspection panels retain their fixed content. The tool and inspector strips scroll horizontally when their tabs exceed the available width.
- The DOM tree opens with a product card selected. Select another element to inspect its CSS declarations, source location, and box model.
- The breadcrumb beneath the DOM tree follows the selected element's ancestors with compact tag, class, or ID labels.
- Expand or collapse branches to explore the fixed, syntax-highlighted HTML document. The DOM filter shows matching markup and its ancestors, then restores the previous expansion when cleared.
- The styles filter matches selectors, CSS properties, and values for the inspected element. Its toolbar includes illustrative appearance, rule, and hover controls.
- Beneath the indented CSS declarations, the inspector tabs open to Layout and display a compact box model with distinct theme-aware colors for its layers.
- The console drawer has Console and Agent tabs and shows the catalog's initial page-load messages and a warning beneath its raised toolbar. Its Console tab displays the warning count, and the toolbar includes illustrative filter, level, and clear controls. The prompt accepts input without executing expressions.
- The drawer can collapse to its toolbar and expand again, keeping the chosen tab, expression, and pane height.
- The inspector and console panes can be resized with the pointer or keyboard. Their sizes persist across preview visits.
- The example uses deterministic sample page structure and logs.
