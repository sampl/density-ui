import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  AlertDialogCatalogPreview,
  AlertDialogIndexCatalogPreview,
  DialogCatalogPreview,
  DropdownMenuCatalogPreview,
  DropdownMenuIndexCatalogPreview,
  ToastIndexCatalogPreview,
} from "./OverlayCatalogPreviews";

describe("index overlay previews", () => {
  it("gives the alert dialog the same skeleton lines as the dialog", () => {
    const indexPreview = renderToStaticMarkup(
      <AlertDialogIndexCatalogPreview />,
    );
    const dialog = renderToStaticMarkup(<DialogCatalogPreview />);
    const relatedPreview = renderToStaticMarkup(<AlertDialogCatalogPreview />);

    expect(indexPreview.match(/catalog-overlay-skeleton/g)).toHaveLength(2);
    expect(dialog.match(/catalog-overlay-skeleton/g)).toHaveLength(2);
    expect(relatedPreview).not.toContain("catalog-overlay-skeleton");
  });

  it("places the index dropdown below its trigger", () => {
    const indexPreview = renderToStaticMarkup(
      <DropdownMenuIndexCatalogPreview />,
    );
    const relatedPreview = renderToStaticMarkup(<DropdownMenuCatalogPreview />);

    expect(indexPreview).toMatch(
      /data-placement="menu-below".*Actions.*Duplicate/,
    );
    expect(relatedPreview).toMatch(
      /data-placement="popover".*Duplicate.*Actions/,
    );
  });

  it("shows Share as a regular item on the index", () => {
    const indexPreview = renderToStaticMarkup(
      <DropdownMenuIndexCatalogPreview />,
    );
    const relatedPreview = renderToStaticMarkup(<DropdownMenuCatalogPreview />);

    expect(indexPreview).toContain("Share");
    expect(indexPreview).not.toContain("›");
    expect(relatedPreview).toContain("›");
  });

  it("renders a bounded toast with its text and close button", () => {
    const html = renderToStaticMarkup(<ToastIndexCatalogPreview />);

    expect(html).toContain('style="width:min(14rem, 100%)"');
    expect(html).toContain("File uploaded");
    expect(html).toContain("Ready to share");
    expect(html).toContain('aria-label="Close"');
  });
});
