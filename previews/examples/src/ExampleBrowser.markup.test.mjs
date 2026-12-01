import assert from "node:assert/strict";
import { createElement } from "react";
import { JSDOM } from "jsdom";
import { renderToStaticMarkup } from "react-dom/server";
import { test } from "vitest";
import * as examplesModule from "density-examples";
import ExampleBrowser from "./ExampleBrowser";

test("preview browser exposes Density appearance and example controls above the selected example", () => {
  const dom = new JSDOM(renderToStaticMarkup(createElement(ExampleBrowser)));
  const { document } = dom.window;
  const toolbar = document.querySelector(
    '[role="toolbar"][aria-label="Example controls"]',
  );
  const preview = document.querySelector(".example-preview");
  assert.ok(toolbar, "preview has a named top control bar");
  assert.ok(preview, "preview renders");
  assert.ok(
    toolbar.compareDocumentPosition(preview) &
      dom.window.Node.DOCUMENT_POSITION_FOLLOWING,
  );
  assert.equal(toolbar.querySelector("h1").textContent, "Example preview");
  const pickers = [...toolbar.querySelectorAll('button[role="combobox"]')];
  assert.deepEqual(
    pickers.map((picker) => picker.getAttribute("aria-label")),
    ["Example", "Theme"],
  );
  assert.equal(pickers[0].textContent, "Code editor (IDE)");
  assert.equal(pickers[1].textContent, "Density Modern dark");
  const example = preview.querySelector('[aria-label="IDE command example"]');
  assert.ok(example);
  assert.equal(
    example.closest("[data-dn-theme]").getAttribute("data-dn-theme"),
    "density-modern-dark",
  );
  assert.equal(document.querySelector(".example-list"), null);
  dom.window.close();
});

test("preview sidebar includes every example and marks the selected example", () => {
  const markup = renderToStaticMarkup(createElement(ExampleBrowser));
  const sidebarLabel = markup.indexOf('aria-label="Examples"');
  const sidebarStart = markup.lastIndexOf("<aside", sidebarLabel);
  const sidebar = markup.slice(
    sidebarStart,
    markup.indexOf("</aside>", sidebarStart),
  );

  assert.ok(sidebarStart >= 0, "preview has named example sidebar");
  assert.equal(sidebar.match(/<nav /g)?.length, 2);
  assert.match(sidebar, /<h2[^>]*>Public<\/h2>/);
  assert.match(sidebar, /<h2[^>]*>Secret<\/h2>/);
  assert.equal(
    sidebar.match(/<button /g)?.length,
    examplesModule.allExamples.length,
  );
  assert.equal(sidebar.match(/aria-current="page"/g)?.length, 1);
  assert.match(sidebar, /aria-current="page"[^>]*>.*?Code editor \(IDE\)/);
  for (const example of examplesModule.allExamples) {
    assert.ok(
      sidebar.includes(example.title),
      `sidebar includes ${example.title}`,
    );
  }
});
