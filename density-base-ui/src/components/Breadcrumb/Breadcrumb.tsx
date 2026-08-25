import { ChevronRight } from "../../shared/icons/ChevronRight";
import "./Breadcrumb.css";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="dn-base-ui-breadcrumb">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li
              className="dn-base-ui-breadcrumb__item"
              key={`${item.label}-${index}`}
            >
              {index > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className="dn-base-ui-breadcrumb__separator"
                  data-dn-emphasis="secondary"
                />
              )}
              {item.href && !isCurrent ? (
                <a className="dn-base-ui-breadcrumb-label" href={item.href}>
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isCurrent ? "page" : undefined}
                  className="dn-base-ui-breadcrumb-label"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
