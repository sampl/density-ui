import geometry from "./transitGeometryData";

export const transitBounds = {
  west: -74.035,
  east: -73.935,
  south: 40.676,
  north: 40.744,
} as const;

// A centered crop enlarges the initial map without changing the shared projection.
export const transitViewBox = "120 108 760 684";
export const transitRoutes = geometry.routes;
export const transitStations = geometry.stations;
export const transitLandPaths = geometry.landPaths;
export const transitSources = geometry.sources;

// Use the same local projection as the bundled geometry so fixtures stay on the map.
export function projectTransit(
  longitude: number,
  latitude: number,
): [number, number] {
  return [
    ((longitude - transitBounds.west) /
      (transitBounds.east - transitBounds.west)) *
      1000,
    ((transitBounds.north - latitude) /
      (transitBounds.north - transitBounds.south)) *
      900,
  ];
}
