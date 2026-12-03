# Mars rover

<!-- cspell:ignore NAIP USGS Orthoimagery Petar Milošević singulation downforce Trolove Geograph ProtoLang -->

- [Package guidance](../../../README.md).
- A dense scientific desktop console with a rover integrated into an offline Mars landscape, picture-in-picture cameras, a top-down route map, and completed and upcoming collection stops.
- The main rover view, camera strip, and route map share a Density ScrollArea.
- Header sizing uses Density layout props.
- Scoped custom-style exceptions preserve the terrain and route artwork, compact telemetry without column headers, bounded panels, and responsive control geometry.
- The drive overlay pairs a large four-button direction pad with obstacle avoidance and a numeric speed limit.
- A borderless table below the inputs shows ground speed, steering, and wheel slip.
- Speed, waypoint distance, and elevation sit at the bottom right.
- The right sidebar combines independently scrolling route tasks with a Three.js robotic arm preview in its travel pose, a mode selector in its heading, fixed telemetry, power, and communication status.
- The arm panel shows a fallback when WebGL is unavailable.
- Science payload readings occupy their own scrolling panel in the right sidebar, leaving all three camera views unobstructed.
- Info controls beside science payload, heading, and power and thermal readings explain the visible telemetry on hover or keyboard focus.
- A thin, winding traverse route follows the cover-cropped terrain image.
- Density map markers identify the landing site at the start of the route, the waypoints, and Basalt outcrop.
- An on-map legend pairs solid and dashed line samples with completed and planned route segments.
- Mapping overlays use Density Canvas, compass, and scale components.
- The sol, local time, and UHF link status sit at the upper right and stay together as the header wraps on narrower screens.
- The footer keeps its status groups on one row and scrolls horizontally when the row exceeds the available width.
- All content is illustrative; there is no live data, simulation, machine control, or backend.
- The header shows the locally bundled [NASA insignia](https://www.nasa.gov/nasa-brand-center/brand-guidelines/) alongside the rover name.
- The three archive previews use Density Camera Preview, with the camera name, a short image caption, and an illustrative options button.
- The views are distinct archived stills with their original colors retained: [navigation-camera tracks and crater-rim climb, PIA26379](https://www.jpl.nasa.gov/images/pia26379-tracks-tell-tale-of-perseverances-crater-rim-climb/), NASA/JPL-Caltech; [hazard-camera first drive, PIA24482](https://science.nasa.gov/photojournal/perseverance-hazcam-first-drive/), NASA/JPL-Caltech; and [WATSON rock abrasion detail, PIA26576](https://science.nasa.gov/photojournal/zooming-in-on-perseverance-rovers-kenmore-abrasion-patch/), NASA/JPL-Caltech/MSSS.
- They illustrate different instruments and dates, not simultaneous feeds.

<!-- cspell:ignore Cheyava MSSS Jezero -->

- Offline images: [Perseverance’s selfie with Cheyava Falls, PIA26344](https://www.jpl.nasa.gov/images/pia26344-perseverances-selfie-with-cheyava-falls/), NASA/JPL-Caltech/MSSS; [Jezero Crater, Mars 2020’s landing site, PIA23239](https://www.jpl.nasa.gov/images/pia23239-jezero-crater-mars-2020s-landing-site/), NASA/JPL-Caltech/MSSS/JHU-APL.
- Reused with credit under the [JPL image use policy](https://www.jpl.nasa.gov/jpl-image-use-policy/).

## TODO

### Later

Retained one-off styles (replace when Density supports the same presentation without changing the examples):

- **Mars rover**: Console columns and bounded panels, dividers between camera previews, terrain and route geometry, overlay positions, bounded route and science scrolling regions, and drive and arm control layouts.
