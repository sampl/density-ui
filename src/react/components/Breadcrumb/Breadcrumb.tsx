import type { DensitySize } from "../../../core/index";
import type { ReactNode } from "react";
import { ChevronRight } from "../../shared/icons/ChevronRight";
import type { TextEmphasis } from "../Text/Text";
import "./Breadcrumb.css";

export type BreadcrumbItem = {
  label: string;
  href?: string;
  childrenStart?: ReactNode;
};

export type BreadcrumbProps = {
  items: BreadcrumbItem[];
  size?: DensitySize;
  emphasis?: TextEmphasis;
};

export function Breadcrumb({
  items,
  size,
  emphasis = "primary",
}: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="dn-base-ui-breadcrumb-nav"
      data-dn-size={size}
    >
      <ol className="dn-base-ui-breadcrumb" data-dn-emphasis={emphasis}>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          const label = (
            <>
              {item.childrenStart != null && (
                <span
                  className="dn-base-ui-breadcrumb-start"
                  aria-hidden="true"
                >
                  {item.childrenStart}
                </span>
              )}
              {item.label}
            </>
          );
          return (
            <li
              className="dn-base-ui-breadcrumb__item"
              key={`${item.label}-${index}`}
            >
              {index > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className="dn-base-ui-breadcrumb__separator"
                />
              )}
              {item.href && !isCurrent ? (
                <a className="dn-base-ui-breadcrumb-label" href={item.href}>
                  {label}
                </a>
              ) : (
                <span
                  aria-current={isCurrent ? "page" : undefined}
                  className="dn-base-ui-breadcrumb-label"
                >
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
