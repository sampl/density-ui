import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "../index";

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
});
