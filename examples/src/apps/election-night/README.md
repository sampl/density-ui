# Election night

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
  A fictional U.S. presidential election dashboard fixed at 11:06 PM ET.

## User experience

- The masthead has two rows, illustrative category links including More, a Log in demo dialog, and an illustrative Subscribe button.
- Category links do not open menus, change the URL, or scroll to additional pages; the dashboard contains only election coverage.
- All race tabs are operable, and the preview keeps President selected and the presidential dashboard visible. Medium internal padding and gaps keep the top tabs comfortably spaced without another inset around the list.
- The electoral vote meter tracks calls toward 270, with each candidate’s electoral total below their name and party and their popular vote total and share beneath the meter.
- The title row shows the No winner called badge and the snapshot time.
- Standard Density padding and uniform gaps space the masthead, title, and results; the two masthead rows remain joined.
- The forecast, reported vote leads, polls, and recent news provide separate context.
- The election desk shows 15 timestamped stories.
- A Density legend distinguishes called states, states with a reported lead, and states that have yet to report.
- The borderless map canvas matches the page surface, follows the map’s proportions, and has working zoom controls and an illustrative Expand map button.
- The map uses outlined, two-letter MapMarker labels for 47 states.
- Delaware, New Jersey, Rhode Island, and the District of Columbia have too little room for labels and still show their results on hover or focus.
- On wide layouts the map and election desk sit beside the forecast and state returns.
- The forecast has a raised surface, padded heading and body, and a stacked meter for both candidates’ odds.
- The table shares the dashboard’s scroll area, orders the 50 states by absolute reported vote margin, and places states awaiting returns last.
- Results show precinct reporting as percentages and progress bars.
- The Polls view includes available battleground averages and a scrubbable synthetic polling trend for every state.
- Hover over or focus a map state to inspect candidate vote totals, vote-share bars, and precinct reporting.
- Selecting a state on the map pins its card.
- In the table, hover over a row or focus its state name to open the same details beside the row.
- Press Escape on the state name to close the card and Enter to reopen it.
- Candidate portraits from the shared catalog sit at opposite ends of the forecast.
- The bundled SVG map uses U.S. Census Bureau 2017 state boundaries from [U.S. Atlas v3.0.1](https://github.com/topojson/us-atlas/tree/v3.0.1) under its [ISC license](https://github.com/topojson/us-atlas/blob/v3.0.1/LICENSE).
- The masthead uses the unmodified [Chomsky webfont](https://github.com/ctrlcctrlv/chomsky/blob/30d941bc825bdb488e36622e86ed913271fe1837/dist/Chomsky.woff2) by Fredrick R. Brennan, bundled under the [SIL Open Font License 1.1](assets/chomsky-OFL.txt).

- Custom styles retain the newspaper typography, editorial dimensions, SVG election graphics, pinned state cards, compact returns table, and responsive column placement. Their scoped lint exceptions explain the presentation that Density cannot express.
