import { describe, expect, it } from "vitest";
import { assertNativeCatalogBoundary } from "../catalogBoundary";

const root = "/repo/previews/core";
const entry = `${root}/src/catalog/catalog.ts`;

function check(dependency: string, dynamic = false) {
  const helper = `${root}/src/catalog/helper.ts`;
  const graph = new Map([
    [entry, { importedIds: [helper], dynamicallyImportedIds: [] }],
    [
      helper,
      {
        importedIds: dynamic ? [] : [dependency],
        dynamicallyImportedIds: dynamic ? [dependency] : [],
      },
    ],
  ]);
  return () =>
    assertNativeCatalogBoundary(
      graph.keys(),
      (id) => graph.get(id) ?? null,
      root,
    );
}

describe("native catalog build boundary", () => {
  it("allows compiled Core imports and unrelated React chrome", () => {
    const core = "/repo/dist/core/index.js";
    expect(check(core)).not.toThrow();
    expect(() =>
      assertNativeCatalogBoundary(
        [entry, "/repo/dist/react/index.js"],
        () => null,
        root,
      ),
    ).not.toThrow();
  });

  it.each([
    "react",
    "react/jsx-runtime",
    "react-dom/client",
    "@base-ui/react",
    "density-ui/react",
    "density-ui/react/component-api",
    "density-ui/react.css",
    "/repo/dist/react/index.js",
    "/repo/dist/react.css?direct",
    "/repo/node_modules/.pnpm/react@19/node_modules/react/index.js",
    "/repo/node_modules/@base-ui/react/index.js",
    "/repo/src/core/index.ts",
    "/repo/src/theme/index.mjs",
    "/repo/previews/components/src/Preview.tsx",
    "/repo/previews/theme/src/specimen.ts",
    "/repo/examples/src/example.ts",
  ])("rejects transitive dependency %s", (dependency) => {
    expect(check(dependency)).toThrow("non-Core dependency");
    expect(check(dependency, true)).toThrow("non-Core dependency");
  });

  it("requires the catalog entry and tolerates import cycles", () => {
    expect(() => assertNativeCatalogBoundary([], () => null, root)).toThrow(
      "missing",
    );
    expect(() =>
      assertNativeCatalogBoundary(
        [entry],
        () => ({ importedIds: [entry], dynamicallyImportedIds: [] }),
        root,
      ),
    ).not.toThrow();
  });
});
