# UX plan

Before applying Density, propose the overall page navigation and layout using ASCII art.

Offer the user these options.

- Approve the plan.
- Have you (the agent) suggest more plausible navigation/layout options.
- Browse the [Density examples](https://densityui.com/examples/) for inspiration.
- Let the users explicitly specify their preferred navigation/layout.

Wait for the user to approve the plan before making UI changes.

## Layout principles

- Arrange data hierarchy from top to bottom and left to right. For example, place a list on the left and the selected item's details on the right.
- Optimize for dense layouts that show as much relevant data as possible on the same page.
- Optimize for small windows and resizable panels. Use `ResizeRail` as the default resize affordance between panels.
