import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { Pagination, setDensityDebugMode } from "../../index";

describe("Pagination", () => {
  it("colors the page status and ellipses in debug mode without an explicit size", () => {
    const style = document.createElement("style");
    style.textContent = readFileSync(
      "src/react/components/Pagination/Pagination.css",
      "utf8",
    );
    document.head.append(style);

    try {
      render(
        <>
          <Pagination onPageChange={vi.fn()} page={2} totalPages={5} />
          <Pagination
            onPageChange={vi.fn()}
            page={5}
            showNumbers
            totalPages={10}
          />
        </>,
      );
      const status = screen.getByText("Page 2 of 5");
      const ellipses = screen.getAllByText("…");
      expect(ellipses).toHaveLength(2);
      const elements = [status, ...ellipses];
      const colors = () =>
        elements.map((element) => getComputedStyle(element).color);
      const normal = colors();
      expect(normal).not.toContain("var(--dn-color-debug)");

      setDensityDebugMode(true);
      expect(colors()).toEqual(elements.map(() => "var(--dn-color-debug)"));

      setDensityDebugMode(false);
      expect(colors()).toEqual(normal);
    } finally {
      setDensityDebugMode(false);
      style.remove();
    }
  });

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

  it("applies the standalone chevron treatment only to navigation icons", () => {
    const { container } = render(
      <Pagination
        onPageChange={vi.fn()}
        page={1}
        showFirstLast
        showNumbers
        totalPages={3}
      />,
    );

    expect(
      container.querySelectorAll(".dn-base-ui-standalone-chevron"),
    ).toHaveLength(4);
    for (const name of [
      "First page",
      "Previous page",
      "Next page",
      "Last page",
    ]) {
      expect(
        screen
          .getByRole("button", { name })
          .querySelector("svg.dn-base-ui-standalone-chevron")
          ?.getAttribute("aria-hidden"),
      ).toBe("true");
    }

    const styles = readFileSync(
      "./src/react/shared/icons/standalone-chevron.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-standalone-chevron\s*\{[^}]*color:\s*var\(--dn-color-text-step-down\);/s,
    );
    expect(styles).toMatch(
      /:is\(:disabled, \[data-disabled\]\) > \.dn-base-ui-standalone-chevron\s*\{[^}]*color:\s*currentColor;/s,
    );
  });

  it.each([
    "primary",
    "secondary",
    "outline",
    "ghost-primary",
    "ghost-secondary",
    "ghost-tertiary",
  ] as const)(
    "applies explicit %s emphasis to every pagination button",
    (emphasis) => {
      const { rerender } = render(
        <Pagination
          emphasis={emphasis}
          onPageChange={vi.fn()}
          page={2}
          showFirstLast
          size="lg"
          totalPages={3}
        />,
      );

      for (const button of screen.getAllByRole("button")) {
        expect(button.getAttribute("data-dn-emphasis")).toBe(emphasis);
        expect(button.getAttribute("data-dn-size")).toBe("lg");
      }

      rerender(
        <Pagination
          emphasis={emphasis}
          onPageChange={vi.fn()}
          page={2}
          showFirstLast
          showNumbers
          totalPages={3}
        />,
      );

      for (const button of screen.getAllByRole("button")) {
        expect(button.getAttribute("data-dn-emphasis")).toBe(emphasis);
      }
      const currentPage = screen.getByRole("button", { name: "2" });
      expect(currentPage.getAttribute("aria-current")).toBe("page");
      expect(currentPage.hasAttribute("data-selected")).toBe(true);
      expect(currentPage.hasAttribute("disabled")).toBe(true);
    },
  );

  it("preserves subdued defaults when emphasis is omitted", () => {
    render(
      <Pagination
        onPageChange={vi.fn()}
        page={2}
        showFirstLast
        showNumbers
        totalPages={3}
      />,
    );

    for (const button of screen.getAllByRole("button")) {
      expect(button.getAttribute("data-dn-emphasis")).toBe(
        button.getAttribute("aria-current") === "page"
          ? "ghost-primary"
          : "ghost-secondary",
      );
    }
  });

  it.each([1, 3])("keeps boundary controls disabled on page %s", (page) => {
    const onPageChange = vi.fn();
    render(
      <Pagination
        emphasis="primary"
        onPageChange={onPageChange}
        page={page}
        showFirstLast
        totalPages={3}
      />,
    );
    const disabledNames =
      page === 1 ? ["First page", "Previous page"] : ["Next page", "Last page"];

    for (const name of disabledNames) {
      const button = screen.getByRole("button", { name });
      expect(button.hasAttribute("disabled")).toBe(true);
      fireEvent.click(button);
    }
    expect(onPageChange).not.toHaveBeenCalled();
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
