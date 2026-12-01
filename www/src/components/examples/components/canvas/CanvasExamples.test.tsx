import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import CanvasExample from "./CanvasExample";
import CanvasLayersExample from "./CanvasLayersExample";

describe("Canvas documentation examples", () => {
  it("anchors the layer selector and zoom controls at opposite corners", () => {
    const html = renderToStaticMarkup(<CanvasExample />);

    expect(html).toMatch(
      /data-position="top-left".*?role="combobox".*?Base layer/,
    );
    const zoomOverlay = html.match(
      /<div[^>]*data-position="bottom-right"[^>]*>.*?<\/div>/,
    )?.[0];

    expect(zoomOverlay).toContain("dn-base-ui-zoom");
    expect(zoomOverlay).toMatch(
      /aria-label="Zoom controls".*?data-dn-orientation="vertical".*?aria-label="Zoom in".*?aria-label="Zoom out"/,
    );
    expect(html).not.toContain("dn-base-ui-map-compass");
  });

  it("shows a button at each overlay anchor with local padding", () => {
    const html = renderToStaticMarkup(<CanvasLayersExample />);

    const buttons = [
      ["top-left", "Upper left"],
      ["top", "Upper center"],
      ["top-right", "Upper right"],
      ["left", "Left"],
      ["center", "Center"],
      ["right", "Right"],
      ["bottom-left", "Lower left"],
      ["bottom", "Lower center"],
      ["bottom-right", "Lower right"],
    ];

    for (const [position, label] of buttons) {
      const overlay = html.match(
        new RegExp(`<div[^>]*data-position="${position}"[^>]*>.*?</div>`),
      )?.[0];

      expect(overlay).toContain('data-dn-padding="md"');
      expect(overlay).toMatch(new RegExp(`<button[^>]*>${label}</button>`));
    }
  });
});
