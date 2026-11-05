import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  MeterLinearCatalogPreview,
  MeterRadialCatalogPreview,
} from "./MeterCatalogPreviews";

describe("meter catalog previews", () => {
  it.each([
    [MeterLinearCatalogPreview, "Linear storage usage", 160],
    [MeterRadialCatalogPreview, "Radial storage usage", 80],
  ] as const)(
    "renders a bounded multicolor preview for %s",
    (Example, label, width) => {
      const html = renderToStaticMarkup(<Example />);

      expect(html).toContain("meter-catalog-preview");
      expect(html).toContain(`width:${width}px`);
      expect(html).toContain(`aria-label="${label}"`);
      expect(html).toContain('aria-valuenow="70"');
      expect(html).toContain(
        'aria-valuetext="70% used: apps 35%, photos 25%, documents 10%"',
      );
      for (const series of [1, 2, 3]) {
        expect(html).toContain(`var(--dn-color-chart-series-${series})`);
      }
      expect(html.match(/data-dn-meter-fill=""/g)).toHaveLength(3);
    },
  );
});
