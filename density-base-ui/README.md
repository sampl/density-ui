# Density Base UI

React components built with Base UI for Density, a design system for data-dense user interfaces.

## Architecture

- Wraps Base UI components with Density presentation attributes
- Uses `density-presentation`, `density-emphasis`, and `density-size` component props that render to `data-dn-*` CSS attributes
- Imports the allowed Density attribute values from `density-css`, so the component props stay aligned with the CSS contract
- Imports `density-css` so wrapped components receive the shared styles
- Exports `Button`, `Input`, `Textarea`, and `Tabs` components
- `Textarea` uses a native textarea element until Base UI provides a textarea primitive

## API

Density props map directly to Density CSS attributes:

- `density-presentation` renders `data-dn-presentation`
- `density-emphasis` renders `data-dn-emphasis`
- `density-size` renders `data-dn-size`

Controls default to `density-size="md"`. Buttons, inputs, multiline text fields, and `Tabs.Tab` all accept the shared emphasis and size scales from `density-css`.

## TODO

### Private alpha

- Add component: accordion
- Add component: alert dialog
- Add component: autocomplete
- Add component: avatar
- Add component: checkbox
- Add component: checkbox group
- Add component: collapsible
- Add component: combobox
- Add component: context menu
- Add component: dialog
- Add component: drawer
- Add component: field
- Add component: fieldset
- Add component: form
- Add component: menu
- Add component: menubar
- Add component: meter
- Add component: navigation menu
- Add component: number field
- Add component: otp field
- Add component: popover
- Add component: preview card
- Add component: progress
- Add component: radio
- Add component: scroll area
- Add component: select
- Add component: separator
- Add component: slider
- Add component: switch
- Add component: toast
- Add component: toggle
- Add component: toggle group
- Add component: toolbar
- Add component: tooltip

### Public beta

- Redo API to be more high-level
- Compare vs other design systems?
- Set up npm package

## Launch

- Final package QA

## Later
