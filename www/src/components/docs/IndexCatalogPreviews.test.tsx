import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { indexPreviewOverrides } from "./IndexCatalogPreviews";

describe("component index previews", () => {
  it("shows two collapsed accordion items with trailing chevrons", () => {
    const Example = indexPreviewOverrides.accordion;
    const html = renderToStaticMarkup(<Example />);

    expect(html).toContain("Overview");
    expect(html).toContain("Activity");
    expect(html.match(/aria-expanded="false"/g)).toHaveLength(2);
    expect(html.match(/dn-base-ui-accordion-chevron-icon--end/g)).toHaveLength(
      2,
    );
  });

  it("shows the alert copy with a close button", () => {
    const Example = indexPreviewOverrides.alert;
    const html = renderToStaticMarkup(<Example />);

    expect(html).toContain("Changes saved");
    expect(html).toContain("Your workspace is up to date.");
    expect(html).toContain('aria-label="Close"');
  });

  it("renders the camera still with a title only", () => {
    const Example = indexPreviewOverrides["camera-preview"];
    const html = renderToStaticMarkup(<Example />);

    expect(html).toContain('alt="Mountains beside a lake"');
    expect(html).toContain("Trail camera");
    expect(html).not.toContain("Archive still");
  });

  it.each([
    ["checkbox-cards", "checkbox"],
    ["radio-cards", "radio"],
  ] as const)("shows two stacked options with indicators in %s", (id, role) => {
    const Example = indexPreviewOverrides[id];
    const html = renderToStaticMarkup(<Example />);

    expect(html).toContain("grid-template-columns:repeat(1,");
    expect(html.match(new RegExp(`role="${role}"`, "g"))).toHaveLength(2);
    expect(html.match(/data-dn-show-indicator=""/g)).toHaveLength(2);
    expect(html).not.toContain('aria-disabled="true"');
  });

  it("shows all four checkbox group options enabled", () => {
    const Example = indexPreviewOverrides["checkbox-group"];
    const html = renderToStaticMarkup(<Example />);

    expect(html.match(/role="checkbox"/g)).toHaveLength(4);
    expect(html).toContain("Launch");
    expect(html).not.toMatch(/\s(?:disabled|data-disabled|aria-disabled)=/);
  });

  it("places the canvas layer select in the upper-left overlay", () => {
    const Example = indexPreviewOverrides["canvas-overlay"];
    const html = renderToStaticMarkup(<Example />);

    expect(html).toMatch(
      /class="dn-base-ui-canvas-overlay"[^>]*data-position="top-left"[^>]*><button[^>]*aria-label="Canvas layer"/,
    );
    expect(html).toContain("Base layer");
    expect(html).toContain("<circle");
  });

  it("uses a plain third-level heading for the Content preview", () => {
    const Example = indexPreviewOverrides.content;
    const html = renderToStaticMarkup(<Example />);

    expect(html).toContain("<h3>Heading</h3>");
  });

  it("shows only employee and app data alongside the selection controls", () => {
    const Example = indexPreviewOverrides["data-table"];
    const html = renderToStaticMarkup(<Example />);

    expect(html).toContain("Employee");
    expect(html).toContain("Apps");
    expect(html).toContain('aria-label="Select all rows"');
    expect(html).toContain('aria-label="Select row maya"');
    expect(html).not.toContain("0 selected");
    expect(html).not.toMatch(/Status|Active|Pending/);
  });

  it("shows document icons before the two List labels without edit subtitles", () => {
    const Example = indexPreviewOverrides.list;
    const html = renderToStaticMarkup(<Example />);
    const items = html.match(/<li\b[\s\S]*?<\/li>/g) ?? [];
    expect(items).toHaveLength(2);
    for (const [index, label] of [
      "Release notes",
      "Project roadmap",
    ].entries()) {
      expect(items[index]).toContain(label);
      expect(items[index].indexOf("<svg")).toBeGreaterThan(-1);
      expect(items[index].indexOf("<svg")).toBeLessThan(
        items[index].indexOf(label),
      );
    }
    expect(html).not.toContain("Edited");
  });

  it("omits punctuation from the Field hint", () => {
    const Example = indexPreviewOverrides.field;
    const html = renderToStaticMarkup(<Example />);

    expect(html).toContain(">Use a short code<");
  });
});
