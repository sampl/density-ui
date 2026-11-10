import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import DataVisualizationExample from "./DataVisualizationExample";

test("the data visualization demo stacks an area chart and a regular heatmap", () => {
  const html = renderToStaticMarkup(<DataVisualizationExample />);

  expect(html).toContain('data-dn-orientation="vertical"');
  expect(html).toMatch(
    /aria-label="Complex data series".*?aria-label="Study activity over fourteen weeks"/,
  );
  expect(html).not.toContain("<table");
  expect(html).not.toContain("data-dn-chart-spark");
  expect(html.match(/data-dn-chart-color="chart-2"/g)).toHaveLength(2);
  expect(html).toMatch(
    /aria-label="Study activity over fourteen weeks"[^>]+data-dn-size="sm"/,
  );
});
