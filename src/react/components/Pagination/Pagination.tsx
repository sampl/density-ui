import type { DensityEmphasis, DensitySize } from "../../../core/index";
import { Button } from "../Button/Button";
import { ChevronLeft } from "../../shared/icons/ChevronLeft";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import { ChevronsLeft } from "../../shared/icons/ChevronsLeft";
import { ChevronsRight } from "../../shared/icons/ChevronsRight";
import "../../shared/icons/standalone-chevron.css";
import "./Pagination.css";

export type PaginationStyle = "textLabel" | "numberList" | "dots";

export type PaginationArrowStyle = "prevNext" | "prevNextFirstLast" | "none";

export type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  paginationStyle?: PaginationStyle;
  arrowStyle?: PaginationArrowStyle;
  size?: DensitySize;
  emphasis?: DensityEmphasis;
};

function getNumberedPages(page: number, totalPages: number) {
  const nearbyPages = [1, page - 1, page, page + 1, totalPages].filter(
    (candidate) => candidate >= 1 && candidate <= totalPages,
  );
  return [...new Set(nearbyPages)].sort((first, second) => first - second);
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  paginationStyle = "textLabel",
  arrowStyle = "prevNext",
  size,
  emphasis,
}: PaginationProps) {
  const canGoPrevious = page > 1;
  const canGoNext = page < totalPages;
  const numberedPages = getNumberedPages(page, totalPages);
  const firstDotPage = Math.max(1, Math.min(page - 4, totalPages - 9));
  const dotPages = Array.from(
    { length: Math.min(10, totalPages) },
    (_, index) => firstDotPage + index,
  );
  const navigationButtonProps = {
    emphasis: emphasis ?? "ghost-secondary",
    size,
  };

  const pageButton = (targetPage: number, dot = false) => (
    <Button
      aria-current={targetPage === page ? "page" : undefined}
      aria-label={dot ? `Page ${targetPage}` : undefined}
      className={dot ? "dn-base-ui-pagination__dot-button" : undefined}
      disabled={targetPage === page}
      emphasis={
        emphasis ?? (targetPage === page ? "ghost-primary" : "ghost-secondary")
      }
      onClick={() => onPageChange(targetPage)}
      selected={targetPage === page}
      size={size}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="dn-base-ui-pagination__dot"
          data-dn-radius="full"
          data-overflow={
            (targetPage === firstDotPage && firstDotPage > 1) ||
            (targetPage === dotPages[dotPages.length - 1] &&
              targetPage < totalPages)
              ? ""
              : undefined
          }
        />
      ) : (
        targetPage
      )}
    </Button>
  );

  return (
    <nav
      aria-label="Pagination"
      className="dn-base-ui-pagination"
      data-dn-size={size}
      data-dn-pagination-style={paginationStyle}
    >
      {arrowStyle === "prevNextFirstLast" && (
        <Button
          aria-label="First page"
          disabled={!canGoPrevious}
          onClick={() => onPageChange(1)}
          square
          {...navigationButtonProps}
        >
          <ChevronsLeft
            aria-hidden="true"
            className="dn-base-ui-standalone-chevron"
          />
        </Button>
      )}
      {arrowStyle !== "none" && (
        <Button
          aria-label="Previous page"
          disabled={!canGoPrevious}
          onClick={() => onPageChange(page - 1)}
          square
          {...navigationButtonProps}
        >
          <ChevronLeft
            aria-hidden="true"
            className="dn-base-ui-standalone-chevron"
          />
        </Button>
      )}
      {paginationStyle === "numberList" ? (
        numberedPages.map((numberedPage, index) => (
          <span className="dn-base-ui-pagination__page" key={numberedPage}>
            {index > 0 && numberedPage - numberedPages[index - 1] > 1 && (
              <span aria-hidden="true">…</span>
            )}
            {pageButton(numberedPage)}
          </span>
        ))
      ) : paginationStyle === "dots" ? (
        <span className="dn-base-ui-pagination__dots">
          {dotPages.map((dotPage) => (
            <span className="dn-base-ui-pagination__page" key={dotPage}>
              {pageButton(dotPage, true)}
            </span>
          ))}
        </span>
      ) : (
        <span className="dn-base-ui-pagination__status">
          Page {page} of {totalPages}
        </span>
      )}
      {arrowStyle !== "none" && (
        <Button
          aria-label="Next page"
          disabled={!canGoNext}
          onClick={() => onPageChange(page + 1)}
          square
          {...navigationButtonProps}
        >
          <ChevronRight
            aria-hidden="true"
            className="dn-base-ui-standalone-chevron"
          />
        </Button>
      )}
      {arrowStyle === "prevNextFirstLast" && (
        <Button
          aria-label="Last page"
          disabled={!canGoNext}
          onClick={() => onPageChange(totalPages)}
          square
          {...navigationButtonProps}
        >
          <ChevronsRight
            aria-hidden="true"
            className="dn-base-ui-standalone-chevron"
          />
        </Button>
      )}
    </nav>
  );
}
