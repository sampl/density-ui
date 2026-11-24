import { expect, test } from "vitest";

import { getPrimaryNavCurrent } from "./primaryNavigation";

test.each([
  ["/docs", "/docs/"],
  ["/docs/", "/docs/"],
  ["/themes", "/themes/"],
  ["/themes/", "/themes/"],
])("marks %s as the current page for %s", (pathname, href) => {
  expect(getPrimaryNavCurrent(pathname, href)).toBe("page");
});

test.each([
  ["/docs/components/button/", "/docs/"],
  ["/examples/stock-trading-tool/inspect/", "/examples/"],
  ["/themes/density-acid-dark/", "/themes/"],
  ["/blog/example-post/", "/blog/"],
])("marks %s as part of %s", (pathname, href) => {
  expect(getPrimaryNavCurrent(pathname, href)).toBe("location");
});

test.each([
  "/",
  "/pricing/",
  "/components/",
  "/docs-preview/",
  "/docs-tools/start/",
])("omits the Docs highlight for %s", (pathname) => {
  expect(getPrimaryNavCurrent(pathname, "/docs/")).toBeUndefined();
});

test("marks pricing itself as current on the pricing page", () => {
  expect(getPrimaryNavCurrent("/pricing/", "/pricing/")).toBe("page");
});

test("a root link matches only the homepage", () => {
  expect(getPrimaryNavCurrent("/", "/")).toBe("page");
  expect(getPrimaryNavCurrent("/docs/", "/")).toBeUndefined();
});
