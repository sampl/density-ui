import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { Pagination } from "../../index";

describe("Pagination", () => {
  it("uses full-width compact pagination without first and last controls by default", () => {
    const onPageChange = vi.fn();
    const { container } = render(
      <Pagination onPageChange={onPageChange} page={2} totalPages={3} />,
    );

    expect(
      (container.firstChild as HTMLElement | null)?.getAttribute("class"),
    ).toContain("dn-base-ui-pagination");
    expect(screen.getByText("Page 2 of 3")).not.toBeNull();
    expect(screen.queryByRole("button", { name: "First page" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("shows numbered pages, ellipses, and double-chevron first and last controls when requested", () => {
    render(
      <Pagination
        onPageChange={vi.fn()}
        page={5}
        showFirstLast
        showNumbers
        totalPages={10}
      />,
    );

    expect(screen.getByRole("button", { name: "First page" })).not.toBeNull();
    expect(screen.getByRole("button", { name: "Last page" })).not.toBeNull();
    expect(screen.getAllByText("…")).toHaveLength(2);
    expect(
      screen.getByRole("button", { name: "5" }).getAttribute("aria-current"),
    ).toBe("page");
  });

  it("applies selected emphasis to the current page and subdued emphasis to other controls", () => {
    render(
      <Pagination
        emphasis="primary"
        onPageChange={vi.fn()}
        page={2}
        showNumbers
        size="lg"
        totalPages={3}
      />,
    );

    expect(
      screen
        .getByRole("button", { name: "2" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("primary");
    expect(
      screen
        .getByRole("button", { name: "1" })
        .getAttribute("data-dn-emphasis"),
    ).toBe("ghost-secondary");
    expect(
      screen.getByRole("button", { name: "2" }).getAttribute("data-dn-size"),
    ).toBe("lg");
  });

  it("consumes an inherited size scope for pagination status typography", () => {
    const paginationStyles = readFileSync(
      "./src/react/components/Pagination/Pagination.css",
      "utf8",
    );
    render(
      <div data-dn-size="lg">
        <Pagination onPageChange={vi.fn()} page={2} totalPages={3} />
      </div>,
    );

    const pagination = screen.getByRole("navigation", { name: "Pagination" });

    expect(pagination.hasAttribute("data-dn-size")).toBe(false);
    expect(paginationStyles).toMatch(
      /\.dn-base-ui-pagination\s*\{[^}]*font-family: var\(--dn-font-family\);[^}]*font-size: var\(--dn-size-current-font\);[^}]*line-height: var\(--dn-size-current-line\);/s,
    );
  });

  it("allows an explicit pagination size to override its parent size scope", () => {
    render(
      <div data-dn-size="xs">
        <Pagination onPageChange={vi.fn()} page={2} size="lg" totalPages={3} />
      </div>,
    );

    expect(
      screen
        .getByRole("navigation", { name: "Pagination" })
        .getAttribute("data-dn-size"),
    ).toBe("lg");
  });
});
