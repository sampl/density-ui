# Density Base UI

React components built with Base UI for Density, a design system for data-dense user interfaces.

## Architecture

- Wraps Base UI components with Density presentation attributes
- Uses `density-presentation`, `density-emphasis`, and `density-size` component props that render to `data-dn-*` CSS attributes
- Imports the allowed Density attribute values from `density-css`, so the component props stay aligned with the CSS contract
- Imports `density-css` so wrapped components receive the shared styles
- Exports wrappers for Base UI controls plus a small native `ButtonGroup`
- `Textarea` uses a native textarea element until Base UI provides a textarea primitive
- `ButtonGroup` uses a native `div` because Base UI does not provide a button group primitive
- `MacTrafficLights` uses native button elements for macOS-style window controls
- `StatusBar` uses the Base UI toolbar primitive for bottom-of-page status surfaces
- `Tree` composes the accordion wrapper for simple nested disclosure lists

## API

Density props map directly to Density CSS attributes:

- `density-presentation` renders `data-dn-presentation`
- `density-emphasis` renders `data-dn-emphasis`
- `density-level` renders `data-dn-level`
- `density-size` renders `data-dn-size`

Controls default to `density-size="md"`. Button-like controls default to `density-presentation="button"`, button and toggle groups default to `density-presentation="button-group"`, and input-like controls default to `density-presentation="input"`.

`Toolbar.Root` defaults to `density-level="3"` and `density-size="lg"`. Toolbar buttons and inputs default to `density-size="lg"`.

`StatusBar.Root` defaults to `density-level="3"` and `density-size="sm"`. Status bar buttons and inputs default to `density-size="sm"`.

Supported components:

- `Accordion`
- `AlertDialog`
- `Button`
- `ButtonGroup`
- `Checkbox`
- `CheckboxGroup`
- `ChatMessage`
- `Combobox`
- `ContextMenu`
- `Dialog`
- `Drawer`
- `Input`
- `MacTrafficLights`
- `Popover`
- `PreviewCard`
- `Radio`
- `Select`
- `Slider`
- `StatusBar`
- `Switch`
- `Tabs`
- `Textarea`
- `Tree`
- `Tooltip`
- `Toolbar`
- `Toggle`
- `ToggleGroup`

## TODO

### Private alpha

- Decide where component-owned styles live, then migrate overlay and popover surface styles into `density-css` or `density-base-ui` instead of website examples
- Add component: autocomplete
- Add component: avatar
- Add component: collapsible
- Add component: field
- Add component: fieldset
- Add component: form
- Add component: menu
- Add component: menubar
- Add component: meter
- Add component: navigation menu
- Add component: number field
- Add component: otp field
- Add component: progress
- Add component: scroll area
- Add component: separator
- Add component: toast

### Public beta

- Redo API to be more high-level
- Compare vs other design systems?
- Set up npm package

## Launch

- Final package QA

## Later
