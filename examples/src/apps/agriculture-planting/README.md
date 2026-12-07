# Planting console

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A wide in-cab precision planting display for one tractor operator.
- A locally bundled aerial field image with authored overlays takes roughly two-thirds of the workspace and shows the field boundary, completed passes, planned guidance, tractor, and 16-row implement.
- Density Canvas overlays provide large illustrative map controls, compass, location, scale, and auto steer.
- The aerial scene crops to fill the canvas with aligned field overlays.
- The header shows the field name, acreage, crop, farm identity, and a single-line, monospaced clock.
- There is no footer.
- The transparent map scale sits at the bottom center.
- Three camera previews sit in a row under the map and use locally bundled still images.
- The pass uses a tertiary circular heading arrow and shares the compass’s near-north heading.
- The bottom left shows ground speed above a separate auto steer overlay with an icon-labeled toggle and right-of-line offset.
- Auto steer ON uses a secondary green fill; Auto steer OFF uses a neutral secondary outline. Pointer and keyboard activation keep the same local toggle behavior.
- RTK fixed uses a borderless green filled badge with a small green status dot.
- Four button-style tabs with medium internal padding above the compass illustrate map layers with Planting selected. A padded group keeps their surfaces away from the overlay edges, matching the zoom overlay’s single medium inset.
- The zoom overlay contains zoom controls and Center on tractor; layer selection stays in the top tabs.
- The 16 planter row cards are spaced apart.
- Forward field and Side planter use generated stills from the tractor cab and beside the planter row units.
- The rear view uses Michael Trolove’s [Drilling Wheat](https://commons.wikimedia.org/wiki/File:Drilling_Wheat_-_geograph.org.uk_-_1010100.jpg) photograph from Geograph, via Wikimedia Commons, under [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).
- The bundled photo is unmodified and the preview crops it to fit.
- Forward field, Rear planter, and Side planter use Density Camera Preview with pointer-controlled zoom and pan and an illustrative Expand button.
- The tractor is real Three.js geometry rendered with React Three Fiber, with a painted body, glazed cab, four treaded wheels, fixed straight-down orthographic camera, lighting, and shadows.
- It renders on demand without animation, controls, or remote models.
- The tractor stays centered on the active pass at different preview scales, with the separate SVG planter and its 16 row indicators close behind the hitch.
- Only the Examples package adds Three.js and React Three Fiber; the Density library remains independent.
- WebGL is required for the tractor, with a short fallback message when unavailable.
- The field backdrop is public-domain [NAIP imagery](https://catalog.data.gov/dataset/national-agriculture-imagery-program-naip-imagery), downloaded once from the [USGS NAIP image service](https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPPlus/ImageServer) for Iowa bounds −93.720, 41.980 to −93.705, 41.991.
- Credit: USGS, USDA, The National Map: Orthoimagery.
- Field identity, boundary, passes, and readings are fictional sample overlays.
- No runtime network request is required.
- Extra-large button-style Planting and Rx tabs sit in a padded group above the independently scrolling sidebar content. The group inset leaves the tab panels unchanged.
- Planting opens by default, with green field progress first and spacing consistency second, including a 50-point recent seed-spacing chart.
- The Rx tab’s Cedar CX-114 corn prescription shows three zone rates, active and next zones, and prescribed versus actual population, with a static Open prescription button.
- Placement quality shows singulation, skips, and multiples.
- Ground contact shows applied downforce, measured and target margin, and a gauge-wheel contact meter.
- Seed system shows vacuum and remaining seed.
- The 50 spacing distances are fixed and varied.
- The chart uses per-sample success, warning, and destructive colors for authored categories.
- These authored sample readings are illustrative and prescribe no machine behavior or real product recommendation.
- The SVG planter has 16 bright success/destructive row indicators, including blocked row 7.
- A one-pixel gap separates the workspace from the row health strip.
- The compact row health strip omits a visible heading and summary while retaining accessible labels.
- It uses success surfaces for healthy rows and a destructive surface with a warning triangle for blocked row 7.
- Equipment readings use a fixed sample without live data, simulation, or a machine connection.
- Narrow previews scroll horizontally to preserve the wide cab layout.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Planting console**: Wide cab layout, map and field geometry, tractor and implement placement, row health cell styling, the success color on the field progress indicator, and the borderless RTK badge.
