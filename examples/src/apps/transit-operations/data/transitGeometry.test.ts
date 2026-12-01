// cspell:ignore irgq gthc hcne
import assert from "node:assert/strict";
import { test } from "vitest";

import {
  projectTransit,
  transitBounds,
  transitLandPaths,
  transitRoutes,
  transitSources,
  transitStations,
} from "./transitGeometry";

function routeDistance(routeId: string, x: number, y: number) {
  const route = transitRoutes.find(({ id }) => id === routeId);
  assert.ok(route);
  let previous: [number, number] | undefined;
  let nearest = Infinity;
  for (const match of route.path.matchAll(/([ML])([\d.-]+),([\d.-]+)/g)) {
    const point: [number, number] = [Number(match[2]), Number(match[3])];
    if (match[1] === "L" && previous) {
      const dx = point[0] - previous[0];
      const dy = point[1] - previous[1];
      const denominator = dx * dx + dy * dy;
      const along = denominator
        ? Math.max(
            0,
            Math.min(
              1,
              ((x - previous[0]) * dx + (y - previous[1]) * dy) / denominator,
            ),
          )
        : 0;
      nearest = Math.min(
        nearest,
        Math.hypot(x - previous[0] - along * dx, y - previous[1] - along * dy),
      );
    }
    previous = point;
  }
  return nearest;
}

test("station fixtures and map layers share the geographic projection", () => {
  assert.deepEqual(
    projectTransit(transitBounds.west, transitBounds.north),
    [0, 0],
  );
  assert.deepEqual(
    projectTransit(transitBounds.east, transitBounds.south),
    [1000, 900],
  );

  const southFerry = transitStations.find(({ id }) => id === "142");
  assert.ok(southFerry);
  const [x, y] = projectTransit(-74.013664, 40.702068);
  assert.ok(Math.abs(southFerry.x - x) < 0.1);
  assert.ok(Math.abs(southFerry.y - y) < 0.1);
});

test("authentic Lower Manhattan routes retain their Brooklyn tunnel connections", () => {
  for (const [route, stop] of [
    ["1", "142"],
    ["A", "A40"],
    ["2", "231"],
  ]) {
    const station = transitStations.find(({ id }) => id === stop);
    assert.ok(station);
    assert.ok(routeDistance(route, station.x, station.y) < 5);
  }
  assert.ok(transitRoutes.some(({ id }) => id === "J"));
  assert.ok(transitRoutes.some(({ id }) => id === "R"));
});

test("offline vector snapshot retains source and modification provenance", () => {
  assert.equal(
    new Set(transitRoutes.map(({ id }) => id)).size,
    transitRoutes.length,
  );
  assert.equal(transitSources.subway.dataset, "s692-irgq");
  assert.equal(transitSources.subway.version, "2025-12-08");
  assert.equal(transitSources.land.dataset, "gthc-hcne");
  assert.match(transitSources.modifications, /simplified/);
  for (const { path } of transitRoutes) {
    const coordinates = [...path.matchAll(/[ML]([\d.-]+),([\d.-]+)/g)];
    assert.ok(coordinates.length > 1);
    for (const [, x, y] of coordinates) {
      assert.ok(Number.isFinite(Number(x)));
      assert.ok(Number.isFinite(Number(y)));
    }
  }
});

function containsLand(longitude: number, latitude: number) {
  const [x, y] = projectTransit(longitude, latitude);
  return transitLandPaths.some((path) => {
    let inside = false;
    for (const ring of path.matchAll(/M([^M]+)/g)) {
      const points = [...ring[1].matchAll(/([\d.-]+),([\d.-]+)/g)].map(
        ([, pointX, pointY]) => [Number(pointX), Number(pointY)],
      );
      let previous = points.at(-1);
      for (const point of points) {
        assert.ok(previous);
        if (
          point[1] > y !== previous[1] > y &&
          x <
            ((previous[0] - point[0]) * (y - point[1])) /
              (previous[1] - point[1]) +
              point[0]
        ) {
          inside = !inside;
        }
        previous = point;
      }
    }
    return inside;
  });
}

test("real land and route geometry continue beyond the initial map edges", () => {
  // Known land beyond the north, east, south, and west focus edges prevents crop seams.
  for (const [longitude, latitude] of [
    [-73.99, 40.752],
    [-73.93, 40.69],
    [-73.99, 40.67],
    [-74.08, 40.64],
  ]) {
    assert.ok(containsLand(longitude, latitude));
  }
  assert.equal(containsLand(-73.991, 40.705), false);
  const uptownRoute = transitRoutes.find(({ id }) => id === "1");
  assert.ok(uptownRoute);
  assert.ok(
    [...uptownRoute.path.matchAll(/[ML]([\d.-]+),([\d.-]+)/g)].some(
      ([, , y]) => Number(y) < 0,
    ),
  );
});

test("wide map extensions include New Jersey while preserving the Hudson channel", () => {
  assert.ok(containsLand(-74.045, 40.72));
  assert.ok(containsLand(-74.08, 40.73));
  for (const [longitude, latitude] of [
    [-74.025, 40.725],
    [-74.025, 40.71],
    [-74.015, 40.737],
  ]) {
    assert.equal(containsLand(longitude, latitude), false);
  }
  assert.equal(transitSources.surroundingLand.publisher, "U.S. Census Bureau");
});
