# Density Base UI

React components built with Base UI for Density, a design system for data-dense user interfaces.

## Architecture

- Wraps Base UI components with Density presentation attributes
- Uses `density-presentation` and `density-hierarchy` component props that render to `data-dn-*` CSS attributes
- Imports `density-css` so wrapped components receive the shared styles
- Exports `Button`, `Input`, `Textarea`, and `Tabs` components
- `Textarea` uses a native textarea element until Base UI provides a textarea primitive

## TODO

### Private alpha

- Add component: popover
- Add component: field
- Add component: checkbox
- Add component: select
- Add component: menu
- Add component: dialog
- Add component: tooltip
- Add component: switch
- Add component: radio
- Add remaining Base UI components

### Public beta

- Compare vs other design systems?
- Set up npm package

## Launch

- Final package QA

## Later
