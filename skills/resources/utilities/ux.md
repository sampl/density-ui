# UX

This file contains instructions for establishing an overall page navigation and layout for a design before applying components and more granular design decisions.

First, create an ASCII art sketch of how you suggest we should lay out the page.

- Base the layout based on the type of app they are trying to create. For example, if it's a video editor, use a standard media picker in the upper left, a video preview on the upper right, and a timeline at the bottom.
- Arrange data hierarchy from top to bottom and left to right. For example, place a list on the left and the selected item's details on the right.
- Optimize for dense layouts that show as much relevant data as possible on the same page.
- Default to a layout of resizable panels. Use `ResizeRail` as the default resize affordance between panels.

Once your suggested layout is complete, show it to the user and offer the user these options:

- Approve the suggested layout
- Have you (the agent) suggest additional navigation/layout options
- Browse the [Density examples](https://densityui.com/examples/) for inspiration
- Let the users explicitly specify their preferred navigation/layout

Wait for the user to approve the plan before making UI changes. Once the layout is established, continue to the next step.
