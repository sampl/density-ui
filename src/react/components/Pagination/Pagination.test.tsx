import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
            paginationStyle="numberList"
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

  it("renders clickable dots with an accessible current page and retained arrows", () => {
    const onPageChange = vi.fn();
    const { container } = render(
      <Pagination
        onPageChange={onPageChange}
        page={2}
        totalPages={5}
        paginationStyle="dots"
        arrowStyle="prevNextFirstLast"
      />,
    );
    expect(screen.queryByText("Page 2 of 5")).toBeNull();
    expect(
      container.querySelectorAll(".dn-base-ui-pagination__dot"),
    ).toHaveLength(5);
    const current = screen.getByRole("button", { name: "Page 2" });
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(current.hasAttribute("disabled")).toBe(true);
    expect(current.hasAttribute("data-selected")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Page 4" }));
    expect(onPageChange).toHaveBeenCalledWith(4);
    for (const name of [
      "First page",
      "Previous page",
      "Next page",
      "Last page",
    ]) {
      expect(screen.getByRole("button", { name })).not.toBeNull();
    }
  });

  it("groups dots with sixteen-pixel spacing while preserving arrow gaps", () => {
    const { container } = render(
      <Pagination
        onPageChange={vi.fn()}
        page={2}
        totalPages={5}
        paginationStyle="dots"
      />,
    );
    const dots = container.querySelector(".dn-base-ui-pagination__dots");
    expect(dots?.querySelectorAll("button")).toHaveLength(5);
    expect(dots?.parentElement).toBe(screen.getByRole("navigation"));
    const styles = readFileSync(
      "src/react/components/Pagination/Pagination.css",
      "utf8",
    );
    expect(styles).toMatch(/\.dn-base-ui-pagination__dots\s*\{[^}]*gap:\s*0;/s);
    expect(styles).toMatch(
      /\.dn-base-ui-pagination \.dn-base-ui-pagination__dot-button\s*\{[^}]*min-width:\s*16px;[^}]*padding-inline:\s*0;[^}]*width:\s*16px;/s,
    );
    for (const button of dots?.querySelectorAll("button") ?? []) {
      expect(button.style.width).toBe("");
    }
  });

  it("keeps the selected dot contrast instead of disabled foreground", () => {
    const styles = readFileSync(
      "src/react/components/Pagination/Pagination.css",
      "utf8",
    );
    expect(styles).toMatch(
      /\.dn-base-ui-pagination__dot-button\[aria-current="page"\]\s*\{[^}]*color:\s*var\(--dn-clickable-selected-foreground, var\(--dn-color-text\)\);/s,
    );
    expect(styles).toMatch(
      /\.dn-base-ui-pagination__dot-button\[aria-current="page"\]\s+\.dn-base-ui-pagination__dot\s*\{[^}]*opacity:\s*1;/s,
    );
  });

  it("activates dots by keyboard and keeps a single page selected", async () => {
    const onPageChange = vi.fn();
    const user = userEvent.setup();
    const { rerender } = render(
      <Pagination
        onPageChange={onPageChange}
        page={1}
        totalPages={3}
        paginationStyle="dots"
      />,
    );
    screen.getByRole("button", { name: "Page 3" }).focus();
    await user.keyboard("{Enter}");
    expect(onPageChange).toHaveBeenCalledWith(3);
    rerender(
      <Pagination
        onPageChange={onPageChange}
        page={1}
        totalPages={1}
        paginationStyle="dots"
      />,
    );
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(
      screen
        .getAllByRole("button")
        .every((button) => button.hasAttribute("disabled")),
    ).toBe(true);
  });

  it.each(["primary", "secondary"] as const)(
    "uses the %s control foreground or stepped foreground for navigation chevrons",
    (emphasis) => {
      render(
        <>
          <style>
            {readFileSync(
              "src/react/shared/icons/standalone-chevron.css",
              "utf8",
            )}
          </style>
          <Pagination
            emphasis={emphasis}
            onPageChange={vi.fn()}
            page={1}
            totalPages={3}
            arrowStyle="prevNextFirstLast"
          />
        </>,
      );

      for (const name of [
        "First page",
        "Previous page",
        "Next page",
        "Last page",
      ]) {
        const button = screen.getByRole("button", { name });
        expect(getComputedStyle(button.querySelector("svg")!).color).toBe(
          emphasis === "primary" || button.hasAttribute("disabled")
            ? getComputedStyle(button).color
            : "var(--dn-color-text-step-down)",
        );
      }
    },
  );

  it.each([
    [1, 1, 10, false, true],
    [10, 6, 15, true, true],
    [20, 11, 20, true, false],
  ] as const)(
    "windows dots around page %s",
    (page, first, last, hiddenBefore, hiddenAfter) => {
      const { container } = render(
        <Pagination
          onPageChange={vi.fn()}
          page={page}
          totalPages={20}
          paginationStyle="dots"
        />,
      );
      const dots = container.querySelectorAll(".dn-base-ui-pagination__dot");
      expect(dots).toHaveLength(10);
      expect(
        screen.getByRole("button", { name: `Page ${first}` }),
      ).not.toBeNull();
      expect(
        screen.getByRole("button", { name: `Page ${last}` }),
      ).not.toBeNull();
      expect(dots[0].hasAttribute("data-overflow")).toBe(hiddenBefore);
      expect(dots[9].hasAttribute("data-overflow")).toBe(hiddenAfter);
      expect(screen.queryByText("…")).toBeNull();
    },
  );

  it.each(["textLabel", "numberList", "dots"] as const)(
    "hides every arrow for %s while keeping page content",
    (paginationStyle) => {
      const { container } = render(
        <Pagination
          onPageChange={vi.fn()}
          page={2}
          totalPages={5}
          paginationStyle={paginationStyle}
          arrowStyle="none"
        />,
      );
      for (const name of [
        "First page",
        "Previous page",
        "Next page",
        "Last page",
      ]) {
        expect(screen.queryByRole("button", { name })).toBeNull();
      }
      if (paginationStyle === "textLabel")
        expect(screen.getByText("Page 2 of 5")).not.toBeNull();
      else
        expect(container.querySelector('[aria-current="page"]')).not.toBeNull();
    },
  );

  it("shows only previous and next arrows when explicitly requested", () => {
    render(
      <Pagination
        onPageChange={vi.fn()}
        page={2}
        totalPages={5}
        arrowStyle="prevNext"
      />,
    );
    expect(
      screen.getByRole("button", { name: "Previous page" }),
    ).not.toBeNull();
    expect(screen.getByRole("button", { name: "Next page" })).not.toBeNull();
    expect(screen.queryByRole("button", { name: "First page" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Last page" })).toBeNull();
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
        arrowStyle="prevNextFirstLast"
        paginationStyle="numberList"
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
        arrowStyle="prevNextFirstLast"
        paginationStyle="numberList"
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
      /:is\(\[data-dn-emphasis="primary"\], :disabled, \[data-disabled\]\)\s*>\s*\.dn-base-ui-standalone-chevron\s*\{[^}]*color:\s*currentColor;/s,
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
          arrowStyle="prevNextFirstLast"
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
          arrowStyle="prevNextFirstLast"
          paginationStyle="numberList"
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
        arrowStyle="prevNextFirstLast"
        paginationStyle="numberList"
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
        arrowStyle="prevNextFirstLast"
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
