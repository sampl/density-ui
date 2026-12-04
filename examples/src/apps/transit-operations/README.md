# Transit operations

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A fixed subway dispatch snapshot with 15 trains across Lower Manhattan and nearby Brooklyn.
- The table and map share the same train data.
- A geographic map shows real subway alignments and station locations, and fictional train positions.
- Station and train markers keep their descriptive labels when the server-rendered map hydrates.
- The sidebar lists eight fictional service alerts.
- The train table separates location and next station, with delays, headways, loads, relative last updates, and fixed last-arrival, next-arrival, and terminal estimates.
- Only signal-held trains show an illustrative Release action; it does not change the snapshot.
- The [MTA logo](https://commons.wikimedia.org/wiki/File:MTA_NYC_logo.svg) sits beside citywide subway statistics.
- Land uses the raised theme surface; water derives from that same theme color with lower perceptual lightness, keeping land lighter in dark and light palettes. A subtle wave pattern distinguishes the water. Land outlines stay transparent so subway route casings stand out.
- The initial map is enlarged by about 32% around its center, retaining geographic labels and the distance scale.
- A-071 keeps its ordinary train marker and delay dot without an additional selection halo or text callout.
- The map starts directly below the shared header, takes 60% of the workspace height, and leaves 40% for the full-width train table.
- The train table uses its built-in viewport for both axes, with sticky column headings.
- The alert sidebar scrolls independently inside the fixed console.
- On narrow previews, the sidebar narrows proportionally and the shared header and status bar can scroll sideways within their own rows.
- The header also scrolls vertically in short frames to leave space for the map and table.
- Density Canvas, overlays, and scale frame the map; round route badges, map markers, route strokes, table, and alerts share fixed official MTA route colors.
- Table rows reuse shared warning backgrounds for delays of at least three minutes, and on-time delay cells use success backgrounds and text.
- Table loads show estimated occupancy as compact meters alongside percentages.
- Map overlays add no padding around their controls.
- Scroll containers handle the shell minimum widths; the workspace keeps explicit shrink bounds for its implicit grid column, and station labels share one SVG typography rule.
- Scoped custom-style exceptions preserve the official route palette, SVG map drawing and labels, saved pane tracks, and narrow-console behavior.
- The map layer picker in the upper-right corner hints at other modes with Subway selected, without a separate layer-stack icon.
- The footer identifies the operator and map source and shows the fixed snapshot time on the right in Eastern time.
- Everything works offline, with no live data, simulation, or operational connection.
- Citywide figures come from the [MTA subway rider guide](https://www.mta.info/guides/riding-the-subway) for route count, the [2025–2029 Capital Plan](https://www.mta.info/document/174186) for fleet size, and the [2024 weekday performance report](https://www.mta.info/document/168286) for on-time performance, average monthly terminal delays, and additional train time.
- Route palette: [MTA Colors](https://data.ny.gov/d/3uhz-sej2), verified November 5, 2026, with the [MTA brand color reference](https://www.mta.info/document/168976).
- Exact published hex colors stay fixed across themes; summary health colors remain separate.
- Subway geometry: [MTA Subway Service Lines](https://data.ny.gov/d/s692-irgq), version updated December 8, 2025, and [MTA Subway Stations](https://data.ny.gov/d/39hk-dx4f), retrieved November 5, 2026, under [OPEN NY terms of use](https://data.ny.gov/api/views/77gx-ii52/files/ef0c1840-ad54-4240-92fd-6397c49fde46?filename=OPEN-NY_20Terms_20of_20Use.pdf).
- Credit: Metropolitan Transportation Authority.
- Base map: NYC Department of City Planning [borough boundaries](https://data.cityofnewyork.us/City-Government/Borough-Boundaries/gthc-hcne), under [NYC Open Data terms](https://cityofnewyork.github.io/opendatatsm/publicpolicies.html).
- Data is projected, simplified, and bundled as static vectors; full route and borough extents continue beyond the initial view to fill responsive canvases.
- New Jersey peripheral land uses generalized public-domain U.S. Census Bureau [2024 state geometry](https://www2.census.gov/geo/tiger/GENZ2024/kml/cb_2024_us_state_500k.zip) with [2026 TIGERweb areal water](https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Hydro/MapServer/1) removed.
- No official map artwork or endorsement is used.

## TODO

### Later

- **Transit operations**: Add optional static bus and ferry layers with bundled source geometry; label NYC Ferry as a separate operator.

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Transit operations**: Desktop console grid, geographic map geometry, route styling, station labels, and vehicle markers.
