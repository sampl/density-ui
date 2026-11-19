import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { indexLayoutPreviewOverrides } from "./IndexCatalogLayoutPreviews";

describe("component index layout previews", () => {
  it("renders three vertical navigation items", () => {
    const Navigation = indexLayoutPreviewOverrides.navigation;
    const html = renderToStaticMarkup(<Navigation />);

    expect(html).toContain('data-dn-orientation="vertical"');
    expect(html.match(/<li\b/g)).toHaveLength(3);
    expect(html).toContain(">Alerts<");
  });

  it("renders a blank window at depth 2 with three Mac controls", () => {
    const Window = indexLayoutPreviewOverrides.window;
    const html = renderToStaticMarkup(<Window />);

    expect(html).toContain('data-dn-window-os-controls="mac"');
    expect(html).toContain('data-dn-depth="2"');
    expect(html.match(/data-dn-mac-traffic-light="/g)).toHaveLength(3);
    expect(html).not.toContain("dn-base-ui-skeleton");
  });

  it("caps the Progress width and keeps its determinate value", () => {
    const Progress = indexLayoutPreviewOverrides.progress;
    const html = renderToStaticMarkup(<Progress />);

    expect(html).toContain("max-width:8rem");
    expect(html).toContain('aria-valuenow="64"');
  });

  it("renders ScrollArea edge fades and requests an always-visible scrollbar", () => {
    const ScrollArea = indexLayoutPreviewOverrides["scroll-area"];
    const html = renderToStaticMarkup(<ScrollArea />);

    expect(html).toContain("dn-base-ui-scroll-area-scrollbar-always");
    expect(html).toContain('data-dn-fade-direction="fade-out-top"');
    expect(html).toContain('data-dn-fade-direction="fade-out-bottom"');
  });

  it("capitalizes the example table headers and cells", () => {
    const Table = indexLayoutPreviewOverrides.table;
    const html = renderToStaticMarkup(<Table />);

    expect(html).toContain(">Foo</th>");
    expect(html).toContain(">Bar</th>");
    expect(html).toContain(">Baz</td>");
    expect(html).not.toMatch(/>(foo|bar|baz)</);
  });

  it("shows the deploy event as the third Timeline item", () => {
    const Timeline = indexLayoutPreviewOverrides.timeline;
    const html = renderToStaticMarkup(<Timeline />);

    expect(html.match(/<li\b/g)).toHaveLength(3);
    expect(html).toContain(">Build deployed<");
  });

  it("renders only the two filled secondary zoom buttons", () => {
    const Zoom = indexLayoutPreviewOverrides.zoom;
    const html = renderToStaticMarkup(<Zoom />);

    expect(html.match(/<button\b/g)).toHaveLength(2);
    expect(html.match(/data-dn-appearance="filled"/g)).toHaveLength(2);
    expect(html.match(/data-dn-emphasis="secondary"/g)).toHaveLength(2);
    expect(html).not.toContain("50%");
  });
});
