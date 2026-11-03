import type { DensityEmphasis, DensitySize } from "../../../core/index";
import { Button } from "../Button/Button";
import { ChevronLeft } from "../../shared/icons/ChevronLeft";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import { ChevronsLeft } from "../../shared/icons/ChevronsLeft";
import { ChevronsRight } from "../../shared/icons/ChevronsRight";
import "../../shared/icons/standalone-chevron.css";
import "./Pagination.css";

export type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showNumbers?: boolean;
  showFirstLast?: boolean;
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
  showNumbers = false,
  showFirstLast = false,
  size,
  emphasis,
}: PaginationProps) {
  const canGoPrevious = page > 1;
  const canGoNext = page < totalPages;
  const numberedPages = getNumberedPages(page, totalPages);
  const navigationButtonProps = {
    emphasis: emphasis ?? "ghost-secondary",
    size,
  };

  const pageButton = (targetPage: number) => (
    <Button
      aria-current={targetPage === page ? "page" : undefined}
      disabled={targetPage === page}
      emphasis={
        emphasis ?? (targetPage === page ? "ghost-primary" : "ghost-secondary")
      }
      onClick={() => onPageChange(targetPage)}
      selected={targetPage === page}
      size={size}
    >
      {targetPage}
    </Button>
  );

  return (
    <nav
      aria-label="Pagination"
      className="dn-base-ui-pagination"
      data-dn-size={size}
    >
      {showFirstLast && (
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
      {showNumbers ? (
        numberedPages.map((numberedPage, index) => (
          <span className="dn-base-ui-pagination__page" key={numberedPage}>
            {index > 0 && numberedPage - numberedPages[index - 1] > 1 && (
              <span aria-hidden="true">…</span>
            )}
            {pageButton(numberedPage)}
          </span>
        ))
      ) : (
        <span className="dn-base-ui-pagination__status">
          Page {page} of {totalPages}
        </span>
      )}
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
      {showFirstLast && (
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
