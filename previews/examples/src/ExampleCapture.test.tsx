import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { allExamples } from "density-examples";
import { ExampleCapture } from "./ExampleCapture";

test("capture uses the selected example's default palette without preview controls", () => {
  const example = allExamples.find(({ id }) => id === "company-wiki")!;
  const markup = renderToStaticMarkup(
    createElement(ExampleCapture, { id: example.id }),
  );
  expect(markup).toContain(`data-example-capture="${example.id}"`);
  expect(markup).toContain(`data-dn-theme="${example.defaultTheme}"`);
  expect(markup).not.toContain('aria-label="Example controls"');
  const catalog = JSON.parse(markup.match(/<script[^>]*>(.*?)<\/script>/s)![1]);
  expect(catalog).toEqual(
    allExamples.map(({ id, secret }) => ({ id, secret: Boolean(secret) })),
  );
});

test("capture rejects an unknown example instead of capturing a fallback", () => {
  const markup = renderToStaticMarkup(
    createElement(ExampleCapture, { id: "missing" }),
  );
  expect(markup).toContain("Unknown example: missing");
  expect(markup).not.toContain("data-example-capture");
});
