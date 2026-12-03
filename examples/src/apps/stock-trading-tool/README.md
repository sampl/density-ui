# Stock trading

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A looping stock ticker above the toolbar shows fixed fictional quotes at 40 pixels per second, pausing on hover or keyboard focus.
- Reduced motion shows a stationary, horizontally scrollable strip.
- The raised watch list has sticky column headings, scrolls in both directions, and shows 52 symbols with their companies, prices, sparklines, and signed percentage changes with success and destructive text colors.
- The watch list marks Aster Labs as the current row.
- The toolbar sits above the workspace with top and bottom borders only.
- The inset column holds Aster Labs price and volume charts, with illustrative Buy and Sell buttons grouped beside the company name.
- Below the charts, eight fictional market headlines scroll under sticky column headings beside a fixed featured article preview.
- The news table and article preview have visible borders on all four edges.
- The news table has square corners to sit flush inside its panel.
- A bottom fade covers the clipped article copy and frames its illustrative Read more button, centered at the bottom with standard layout padding.
- The table lists headlines newest first, with hover styling across each row and green ages for stories under an hour old.
- The charts grow to fill the available space above the news.
- At the narrowest widths, the watch list sits above the main workspace.
- An information tooltip beside the footer’s Connected label explains that the connection status and market data are illustrative; it opens on hover or keyboard focus.
- Charts and price readouts show a fixed snapshot by default.
- Enable the local simulation in the example source to update the watch-list sparklines, the main Aster Labs price and volume charts, and their price readouts every three seconds.
- Each sparkline keeps the latest 24 points, and the main charts keep the latest 240.

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Stock trading**: Responsive workspace grid, news row sizing, watch list pane sizing, sparkline width, and chart sizing and header alignment.
