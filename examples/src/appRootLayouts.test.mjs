import assert from "node:assert/strict";
import { createElement } from "react";
import { JSDOM } from "jsdom";
import { renderToStaticMarkup } from "react-dom/server";
import { test } from "vitest";
import { getExampleById } from "./examples";

test.each([
  ["digital-audio-workstation", "grid"],
  ["content-dashboard-cms", "grid"],
  ["database-administration", "grid"],
  ["ai-chat-app", "grid"],
  ["metrics-dashboard", "grid"],
  ["home-automation", "grid"],
  ["company-wiki", "flex"],
  ["kanban-board", "flex"],
  ["settings-page", "grid"],
])("%s fills its host from one View root", (id, layout) => {
  const { component: Example } = getExampleById(id);
  const dom = new JSDOM(renderToStaticMarkup(createElement(Example)));
  const { document } = dom.window;
  const root = document.body.firstElementChild;
  assert.equal(document.body.children.length, 1);
  assert.ok(root.classList.contains("example-app-root"));
  assert.equal(root.dataset.dnDepth, "0");
  assert.equal(root.getAttribute("data-dn-layout"), layout);
  assert.equal(root.style.aspectRatio, "");
  assert.equal(root.style.height, "");
  assert.equal(root.style.minHeight, "");
  dom.window.close();
});
