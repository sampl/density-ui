# Metrics dashboard

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- Icon-led operational navigation, time-range controls, compact request and latency distribution charts, a P95 latency comparison by service, a segmented network utilization dial, stacked disk storage with a matching chart-color legend, a 20-entry alert timeline, and a 22-row service health table.
- The toolbar uses an icon-only Refresh action and a search icon inside its field. The error action and network utilization dial use yellow.
- Network utilization and Disk storage share their card without an intervening divider. The network dial keeps its 180px diameter and explicit large stroke thickness.
- The body scrolls in a Density ScrollArea on either axis, with the top toolbar and status bar fixed in the preview.
- Chart content uses its intrinsic grid sizing. Scoped custom-style exceptions retain minimum dashboard tracks, spanning panel placement, the fixed network dial, and alert foregrounds unavailable through Indicator color presets.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Metrics dashboard**. Control columns and right padding, scroll bounds, main dimensions, and the six-column metric layout. Chart columns and dimensions, resource sizing, resource and alert card placement, and alert colors by severity.
