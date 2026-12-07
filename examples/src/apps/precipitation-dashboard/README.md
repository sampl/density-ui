# Precipitation dashboard

- [Package guidance](../../../README.md).
- The base map shows country and regional borders for Canada, Mexico, and the contiguous United States. The fixed view frames the lower 48 states with room around the borders. The map uses the theme’s first raised surface for land, its deepest surface for water, and its strong border color for state and country boundaries, with state boundaries at half the opacity of country boundaries. The rain legend and transparent map scale sit at bottom left. The compass sits with the map controls at bottom right.
- Made with [Natural Earth 5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2), using the public-domain 1:10m country outlines, boundary lines, and lake shapes.
- The weather sidebar uses independent accordion sections for temperature, precipitation, humidity, and wind speed. In wide previews, expanded sections scroll independently below the fixed Atlanta heading. In narrow previews, forecast sections scroll with the dashboard. Temperature and precipitation start open. Expanded sections show 48 hourly values and five days of daily values. Weather values are fixed sample data.
- Drag the divider or use the arrow keys while it is focused to resize the weather sidebar in a wide preview. The browser remembers the chosen width.
- The map options group unavailable data under Precipitation, Atmosphere, Soil, and Insights. Map options, the image, and the weather sidebar stack in narrow previews. Weather remains readable when the local map image is unavailable.
- The map has a north compass, an approximate scale in miles, and a sample rain intensity legend. The zoom and current location buttons show their interaction states while the map view stays fixed.
- Map and Forecast navigate within the dashboard. Search on the map and Add location in the toolbar are static controls.
